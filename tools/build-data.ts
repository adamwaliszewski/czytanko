/**
 * Build danych (ADR-0003): walidacja `data/` i paczka dla aplikacji.
 * Przerywa się przy niezgodności z zestawem wzorcowym albo słowach czytanek
 * spoza zestawu.
 */
import { execSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Silnik } from '../packages/engine/src/index.js';
import { waliduj, wczytajDane, zlozPaczke } from './lib/dane.js';

const korzen = join(dirname(fileURLToPath(import.meta.url)), '..');
const cel = join(korzen, 'apps/reader/src/generated/baza.json');

function wersjaDanych(): string {
  const data = new Date().toISOString().slice(0, 10).replaceAll('-', '.');
  try {
    const commit = execSync('git rev-parse --short HEAD', { cwd: korzen }).toString().trim();
    const zmiany = execSync('git status --porcelain -- data', { cwd: korzen }).toString().trim();
    return `${data}-${commit}${zmiany ? '+zmiany' : ''}`;
  } catch {
    return `${data}-lokalnie`;
  }
}

const { dane, wzorcowe, czytanki } = wczytajDane(join(korzen, 'data'));
const silnik = new Silnik(dane);
const { bledy, zgodnosc } = waliduj(silnik, wzorcowe, czytanki);

console.log(`Zestaw wzorcowy: ${zgodnosc.zgodne}/${zgodnosc.wszystkie} zgodnych`);
console.log(`Czytanki: ${czytanki.filter((c) => !c.wkrotce).length} gotowych, ${czytanki.filter((c) => c.wkrotce).length} „wkrótce”`);
if (bledy.length) {
  console.error(`\nBuild danych przerwany (${bledy.length}):`);
  for (const b of bledy) console.error(`  ✗ ${b}`);
  process.exit(1);
}

const paczka = zlozPaczke(dane, czytanki, wersjaDanych());
mkdirSync(dirname(cel), { recursive: true });
writeFileSync(cel, `${JSON.stringify(paczka)}\n`);
console.log(`Paczka: ${paczka.wersjaDanych} (silnik ${paczka.wersjaSilnika}) → apps/reader/src/generated/baza.json`);
