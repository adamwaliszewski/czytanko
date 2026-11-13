/**
 * Słowa z czytanek spoza zestawu wzorcowego: propozycja podziału silnika,
 * pewność i powody (spec §4). Wynik do przeglądu przed dopisaniem do
 * `data/wzorcowe.json` (spec §8, ADR-0003).
 *
 *   npx tsx tools/przeglad-czytanek.ts [--json]
 */
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { podzielTekst, Silnik } from '../packages/engine/src/index.js';
import { wczytajDane } from './lib/dane.js';

const korzen = join(dirname(fileURLToPath(import.meta.url)), '..');
const { dane, wzorcowe, czytanki } = wczytajDane(join(korzen, 'data'));
const silnik = new Silnik(dane);

const slowa = new Map<string, { czytanka: number; liczba: number }>();
for (const c of czytanki.filter((x) => !x.wkrotce)) {
  for (const a of podzielTekst(silnik, `${c.tytul}\n${c.tekst}`).akapity) {
    for (const t of a.tokeny) {
      if (t.typ !== 'slowo') continue;
      const s = t.tekst.toLocaleLowerCase('pl');
      if (s in wzorcowe) continue;
      const w = slowa.get(s) ?? { czytanka: c.kolejnosc, liczba: 0 };
      w.liczba += 1;
      slowa.set(s, w);
    }
  }
}

const wyniki = [...slowa].map(([slowo, { czytanka, liczba }]) => {
  const p = silnik.podzielSlowo(slowo);
  return { slowo, podzial: p.sylaby.join('-'), sylab: p.sylaby.length, pewnosc: p.pewnosc, powody: p.powody, czytanka, liczba };
});
wyniki.sort((a, b) => a.pewnosc - b.pewnosc || a.slowo.localeCompare(b.slowo, 'pl'));

if (process.argv.includes('--json')) {
  console.log(JSON.stringify(wyniki, null, 2));
} else {
  for (const w of wyniki) {
    console.log(`${w.pewnosc.toFixed(1)}  ${w.podzial.padEnd(20)} ${w.powody.join(',')}`);
  }
  console.error(`\n${wyniki.length} słów spoza zestawu wzorcowego`);
}
