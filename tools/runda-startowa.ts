/**
 * Runda startowa (spec §7): silnik reguł na liście ~50 tys. częstych słów,
 * porównanie z wzorcami dzielenia z LibreOffice (tylko sygnał ostrzegawczy),
 * kolejka do przeglądu i próba kontrolna (spec §8 pkt 4).
 *
 *   npx tsx tools/runda-startowa.ts
 *
 * Wyniki: .cache/runda-startowa.json (pełny), docs/raporty/runda-startowa.md,
 * data/przeglad/proba-kontrolna.json.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Silnik, type KodPowodu } from '../packages/engine/src/index.js';
import { wczytajDane } from './lib/dane.js';
import { WzorceLianga } from './lib/liang.js';

const korzen = join(dirname(fileURLToPath(import.meta.url)), '..');
const cache = join(korzen, '.cache');

// Źródła przypięte do commitów (data/ZRODLA.md).
const LISTA_URL =
  'https://raw.githubusercontent.com/hermitdave/FrequencyWords/525f9b560de45753a5ea01069454e72e9aa541c6/content/2018/pl/pl_50k.txt';
const WZORCE_URL =
  'https://raw.githubusercontent.com/LibreOffice/dictionaries/7e39825881960213866314e892a5208b98d60a9f/pl_PL/hyph_pl_PL.dic';

async function pobierz(url: string, plik: string): Promise<Buffer> {
  const sciezka = join(cache, plik);
  if (!existsSync(sciezka)) {
    mkdirSync(cache, { recursive: true });
    const odp = await fetch(url);
    if (!odp.ok) throw new Error(`Nie udało się pobrać ${url}: ${odp.status}`);
    writeFileSync(sciezka, Buffer.from(await odp.arrayBuffer()));
  }
  return readFileSync(sciezka);
}

const POLSKIE = /^[a-ząćęłńóśźż]+$/;

/** Deterministyczne losowanie (mulberry32), żeby próbę dało się odtworzyć. */
function losowy(ziarno: number) {
  return () => {
    ziarno = (ziarno + 0x6d2b79f5) | 0;
    let t = Math.imul(ziarno ^ (ziarno >>> 15), 1 | ziarno);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const granice = (sylaby: string[]) => {
  const g: number[] = [];
  let p = 0;
  for (const s of sylaby.slice(0, -1)) g.push((p += [...s].length));
  return g;
};

async function main() {
  const lista = (await pobierz(LISTA_URL, 'pl_50k.txt')).toString('utf8');
  const wzorce = new WzorceLianga(new TextDecoder('iso-8859-2').decode(await pobierz(WZORCE_URL, 'hyph_pl_PL.dic')));
  const { dane, wzorcowe } = wczytajDane(join(korzen, 'data'));

  const wpisy = lista
    .split('\n')
    .map((l) => l.trim().split(' '))
    .filter((x): x is [string, string] => x.length === 2)
    .map(([slowo, n]) => ({ slowo, wystapienia: Number(n) }));
  const polskie = wpisy.filter((w) => POLSKIE.test(w.slowo));
  const silnik = new Silnik({ ...dane, czesteSlowa: new Set(polskie.slice(0, 50000).map((w) => w.slowo)) });

  const wyniki = polskie.map(({ slowo, wystapienia }) => {
    const p = silnik.podzielSlowo(slowo);
    const naszeGranice = new Set(granice(p.sylaby));
    // Liczą się tylko granice wewnątrz słowa, które wzorce wskazują, a silnik nie (spec §7).
    const rozbiezne = wzorce.podzial(slowo).filter((g) => !naszeGranice.has(g));
    return {
      slowo,
      wystapienia,
      podzial: p.sylaby.join('-'),
      pewnosc: p.pewnosc,
      powody: p.powody,
      libreoffice: rozbiezne.length ? wstaw(slowo, wzorce.podzial(slowo)) : null,
    };
  });

  const prog = silnik.pewnosc.prog;
  const kolejka = wyniki.filter((w) => w.pewnosc < prog || w.libreoffice);
  writeFileSync(join(cache, 'runda-startowa.json'), JSON.stringify({ wyniki, kolejka: kolejka.map((k) => k.slowo) }));

  // Próba kontrolna: 200 słów spoza zestawu wzorcowego (spec §8 pkt 4). Kolejność losowana
  // z całej listy, więc rozszerzenie zestawu wzorcowego nie zmienia pozostałych słów próby.
  const los = losowy(20261113);
  const kolejnosc = [...wyniki];
  for (let i = kolejnosc.length - 1; i > 0; i--) {
    const j = Math.floor(los() * (i + 1));
    [kolejnosc[i], kolejnosc[j]] = [kolejnosc[j] as (typeof wyniki)[number], kolejnosc[i] as (typeof wyniki)[number]];
  }
  const proba = kolejnosc.filter((w) => !(w.slowo in wzorcowe)).slice(0, 200);
  mkdirSync(join(korzen, 'data/przeglad'), { recursive: true });
  writeFileSync(
    join(korzen, 'data/przeglad/proba-kontrolna.json'),
    `${JSON.stringify(
      {
        opis: 'Próba kontrolna (spec §8 pkt 4): 200 słów z pl_50k spoza zestawu wzorcowego, ziarno 20261113. Pole „poprawny” wypełnia osoba sprawdzająca.',
        slowa: proba.map((w) => ({ slowo: w.slowo, podzial: w.podzial, poprawny: null as boolean | null })),
      },
      null,
      2,
    )}\n`,
  );

  // Raport
  const liczPowody = new Map<KodPowodu, number>();
  for (const w of wyniki) for (const k of w.powody) liczPowody.set(k, (liczPowody.get(k) ?? 0) + 1);
  const zLO = wyniki.filter((w) => w.libreoffice);
  const czeste = (lista: typeof wyniki, n: number) =>
    [...lista].sort((a, b) => b.wystapienia - a.wystapienia).slice(0, n);
  const procent = (a: number, b: number) => `${((100 * a) / b).toFixed(1).replace('.', ',')}%`;

  const raport = `---
title: Runda startowa – raport
updated: ${new Date().toISOString().slice(0, 10)}
---

# Runda startowa (spec §7)

Wygenerowane przez \`tools/runda-startowa.ts\`. Silnik ${'1.0.0'}, tabela nagłosów i wyjątki z \`data/\` w chwili uruchomienia.

## Liczby

| | słowa | udział |
|---|---|---|
| lista \`pl_50k\` | ${wpisy.length} | – |
| słowa tylko z polskich liter | ${polskie.length} | ${procent(polskie.length, wpisy.length)} |
| pewność ≥ ${String(prog).replace('.', ',')} | ${wyniki.filter((w) => w.pewnosc >= prog).length} | ${procent(wyniki.filter((w) => w.pewnosc >= prog).length, polskie.length)} |
| rozbieżność z wzorcami LibreOffice | ${zLO.length} | ${procent(zLO.length, polskie.length)} |
| **kolejka do przeglądu** (niska pewność lub rozbieżność) | **${kolejka.length}** | ${procent(kolejka.length, polskie.length)} |

## Powody niskiej pewności

| kod | słowa |
|---|---|
${[...liczPowody].sort((a, b) => b[1] - a[1]).map(([k, n]) => `| \`${k}\` | ${n} |`).join('\n')}

## 40 najczęstszych rozbieżności z LibreOffice

LibreOffice ma inną konwencję (np. pozwala „sio-stra”), więc rozbieżność to sygnał, nie błąd.

| słowo | silnik | LibreOffice | wystąpienia |
|---|---|---|---|
${czeste(zLO, 40).map((w) => `| ${w.slowo} | ${w.podzial} | ${w.libreoffice} | ${w.wystapienia} |`).join('\n')}

## Następne kroki

1. Przegląd kolejki partiami (od najczęstszych) w narzędziu do kuracji (spec §5).
2. Próba kontrolna: \`data/przeglad/proba-kontrolna.json\` – 200 słów do sprawdzenia ręcznie, kryterium ≥ 97% (spec §8).
`;
  mkdirSync(join(korzen, 'docs/raporty'), { recursive: true });
  writeFileSync(join(korzen, 'docs/raporty/runda-startowa.md'), raport);
  console.log(`Słowa: ${polskie.length}, kolejka: ${kolejka.length}, rozbieżności LO: ${zLO.length}, próba: ${proba.length}`);
}

function wstaw(slowo: string, pozycje: number[]): string {
  const z = [...slowo];
  return z.map((c, i) => (pozycje.includes(i) ? `-${c}` : c)).join('');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
