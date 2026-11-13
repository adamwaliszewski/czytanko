/** Pamięć lokalna urządzenia (ADR-0004). Każdy odczyt i zapis jest odporny na brak dostępu. */
import { popraw, type Ustawienia } from './ustawienia.js';
import type { ZapisanyTekst } from './teksty.js';

const KLUCZ_USTAWIENIA = 'czytanko.ustawienia.v1';
const KLUCZ_TEKSTY = 'czytanko.teksty.v1';

function czytaj<T>(klucz: string): T | null {
  try {
    const s = localStorage.getItem(klucz);
    return s ? (JSON.parse(s) as T) : null;
  } catch {
    return null;
  }
}

function zapisz(klucz: string, wartosc: unknown): void {
  try {
    localStorage.setItem(klucz, JSON.stringify(wartosc));
  } catch {
    /* brak miejsca albo dostępu: aplikacja działa dalej, zmiana nie przetrwa restartu */
  }
}

export const wczytajUstawienia = (): Ustawienia => popraw(czytaj<Partial<Ustawienia>>(KLUCZ_USTAWIENIA));
export const zapiszUstawienia = (u: Ustawienia) => zapisz(KLUCZ_USTAWIENIA, u);

export function wczytajTeksty(): ZapisanyTekst[] {
  const t = czytaj<ZapisanyTekst[]>(KLUCZ_TEKSTY);
  return Array.isArray(t) ? t.filter((x) => typeof x?.tekst === 'string' && typeof x.tytul === 'string') : [];
}
export const zapiszTeksty = (t: ZapisanyTekst[]) => zapisz(KLUCZ_TEKSTY, t);
