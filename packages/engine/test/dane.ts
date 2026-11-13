import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Silnik, type DaneSilnika, type WpisWyjatku } from '../src/index.js';

const sciezka = (plik: string) => fileURLToPath(new URL(`../../../data/${plik}`, import.meta.url));
export const czytajJson = <T>(plik: string): T => JSON.parse(readFileSync(sciezka(plik), 'utf8')) as T;

export function daneZRepo(): DaneSilnika {
  const naglosy = czytajJson<{ dozwolone: Record<string, string> }>('naglosy.json');
  const wyjatki = czytajJson<{ wpisy: WpisWyjatku[] }>('wyjatki.json');
  const skroty = czytajJson<{ skroty: string[] }>('skroty.json');
  return { konwencja: 'szkolna', naglosy: Object.keys(naglosy.dozwolone), wyjatki: wyjatki.wpisy, skroty: skroty.skroty };
}

export const silnikZRepo = () => new Silnik(daneZRepo());
export const podzial = (s: Silnik, slowo: string) => s.podzielSlowo(slowo).sylaby.join('-');
