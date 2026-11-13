/**
 * Wczytanie i walidacja danych z `data/` oraz złożenie paczki dla aplikacji (ADR-0003).
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  podzielTekst,
  Silnik,
  WERSJA_SILNIKA,
  type DaneSilnika,
  type KonfiguracjaPewnosci,
  type WpisWyjatku,
} from '../../packages/engine/src/index.js';

export interface Czytanka {
  plik: string;
  tytul: string;
  kolejnosc: number;
  poziom: number;
  /** Miejsce na czytankę, która jeszcze nie jest gotowa (karta „Wkrótce”). */
  wkrotce: boolean;
  tekst: string;
}

export interface PaczkaDanych {
  wersjaDanych: string;
  wersjaSilnika: string;
  konwencja: 'szkolna';
  naglosy: string[];
  wyjatki: WpisWyjatku[];
  skroty: string[];
  czytanki: Omit<Czytanka, 'plik'>[];
}

export interface WynikWalidacji {
  bledy: string[];
  zgodnosc: { zgodne: number; wszystkie: number };
}

const czytaj = <T>(katalog: string, plik: string): T => JSON.parse(readFileSync(join(katalog, plik), 'utf8')) as T;

export function wczytajDane(katalog: string) {
  const naglosy = czytaj<{ dozwolone: Record<string, string> }>(katalog, 'naglosy.json');
  const wyjatki = czytaj<{ konwencja: string; wpisy: WpisWyjatku[] }>(katalog, 'wyjatki.json');
  const skroty = czytaj<{ skroty: string[] }>(katalog, 'skroty.json');
  const pewnosc = czytaj<KonfiguracjaPewnosci>(katalog, 'pewnosc.json');
  const wzorcowe = czytaj<{ slowa: Record<string, { podzial: string }> }>(katalog, 'wzorcowe.json');
  const czytanki = wczytajCzytanki(join(katalog, 'czytanki'));
  if (wyjatki.konwencja !== 'szkolna') throw new Error(`Nieznana konwencja: ${wyjatki.konwencja}`);
  const dane: DaneSilnika = {
    konwencja: 'szkolna',
    naglosy: Object.keys(naglosy.dozwolone),
    wyjatki: wyjatki.wpisy,
    skroty: skroty.skroty,
    pewnosc,
  };
  return { dane, wzorcowe: wzorcowe.slowa, czytanki };
}

/** Czytanka: nagłówek `klucz: wartość` między liniami `---`, potem tekst (ADR-0003). */
export function parsujCzytanke(plik: string, zrodlo: string): Czytanka {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(zrodlo);
  if (!m) throw new Error(`${plik}: brak nagłówka --- … ---`);
  const naglowek = Object.fromEntries(
    (m[1] ?? '')
      .split(/\r?\n/)
      .filter((l) => l.trim())
      .map((l) => {
        const i = l.indexOf(':');
        return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
      }),
  );
  const tytul = naglowek.tytul;
  const kolejnosc = Number(naglowek.kolejnosc);
  const poziom = Number(naglowek.poziom);
  if (!tytul) throw new Error(`${plik}: brak tytułu`);
  if (!Number.isInteger(kolejnosc)) throw new Error(`${plik}: kolejnosc musi być liczbą całkowitą`);
  if (![1, 2, 3].includes(poziom)) throw new Error(`${plik}: poziom musi być 1, 2 albo 3`);
  const status = naglowek.status ?? 'gotowa';
  if (status !== 'gotowa' && status !== 'wkrotce') throw new Error(`${plik}: status musi być „gotowa” albo „wkrotce”`);
  const tekst = (m[2] ?? '').trim();
  if (status === 'gotowa' && !tekst) throw new Error(`${plik}: brak tekstu`);
  return { plik, tytul, kolejnosc, poziom, wkrotce: status === 'wkrotce', tekst };
}

export function wczytajCzytanki(katalog: string): Czytanka[] {
  return readdirSync(katalog)
    .filter((p) => p.endsWith('.md'))
    .map((p) => parsujCzytanke(p, readFileSync(join(katalog, p), 'utf8')))
    .sort((a, b) => a.kolejnosc - b.kolejnosc);
}

/** Warunki z ADR-0003 i spec §8: 100% zestawu wzorcowego, słowa czytanek w zestawie. */
export function waliduj(
  silnik: Silnik,
  wzorcowe: Record<string, { podzial: string }>,
  czytanki: Czytanka[],
): WynikWalidacji {
  const bledy: string[] = [];
  let zgodne = 0;
  for (const [slowo, { podzial }] of Object.entries(wzorcowe)) {
    const wynik = silnik.podzielSlowo(slowo).sylaby.join('-');
    if (wynik === podzial) zgodne++;
    else bledy.push(`Zestaw wzorcowy: „${slowo}” → ${wynik}, oczekiwano ${podzial}`);
  }
  const kolejnosci = new Set<number>();
  for (const c of czytanki) {
    if (c.wkrotce) {
      kolejnosci.add(c.kolejnosc);
      continue;
    }
    if (kolejnosci.has(c.kolejnosc)) bledy.push(`${c.plik}: powtórzona kolejność ${c.kolejnosc}`);
    kolejnosci.add(c.kolejnosc);
    const brakujace = new Set<string>();
    for (const akapit of podzielTekst(silnik, `${c.tytul}\n${c.tekst}`).akapity) {
      for (const t of akapit.tokeny) {
        if (t.typ === 'slowo' && !(t.tekst.toLocaleLowerCase('pl') in wzorcowe)) brakujace.add(t.tekst.toLocaleLowerCase('pl'));
      }
    }
    if (brakujace.size) bledy.push(`${c.plik}: słowa spoza zestawu wzorcowego: ${[...brakujace].join(', ')}`);
  }
  return { bledy, zgodnosc: { zgodne, wszystkie: Object.keys(wzorcowe).length } };
}

export function zlozPaczke(dane: DaneSilnika, czytanki: Czytanka[], wersjaDanych: string): PaczkaDanych {
  return {
    wersjaDanych,
    wersjaSilnika: WERSJA_SILNIKA,
    konwencja: dane.konwencja,
    naglosy: [...dane.naglosy],
    wyjatki: [...dane.wyjatki],
    skroty: [...dane.skroty],
    czytanki: czytanki.map(({ plik: _plik, ...reszta }) => reszta),
  };
}
