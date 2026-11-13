/** Ustawienia typografii i wyświetlania (PRD §4, tabela zakresów – Q-12). */

export interface Ustawienia {
  rozmiar: number; // sp (px w WebView)
  linie: number; // mnożnik
  wyrazy: number; // em ponad spację
  litery: number; // em
  wielkie: boolean;
  kolory: boolean; // true: sylaby w kolorach, false: zwykły tekst
}

export type LiczboweUstawienie = 'rozmiar' | 'linie' | 'wyrazy' | 'litery';

export interface Zakres {
  min: number;
  max: number;
  krok: number;
  nazwa: string;
  /** Zapis wartości w interfejsie. */
  format: (v: number) => string;
  zakresOpis: string;
}

const pl = (v: number, miejsca: number) => v.toFixed(miejsca).replace('.', ',');

export const ZAKRESY: Record<LiczboweUstawienie, Zakres> = {
  rozmiar: { min: 20, max: 64, krok: 2, nazwa: 'Rozmiar liter', format: (v) => `${v} sp`, zakresOpis: '20–64' },
  linie: { min: 1.2, max: 2.5, krok: 0.1, nazwa: 'Odstęp między liniami', format: (v) => `${pl(v, 1)}×`, zakresOpis: '1,2–2,5' },
  wyrazy: { min: 0, max: 1.5, krok: 0.1, nazwa: 'Odstęp między wyrazami', format: (v) => `+${pl(v, 1)} em`, zakresOpis: '0–1,5' },
  litery: { min: 0, max: 0.3, krok: 0.02, nazwa: 'Odstęp między literami', format: (v) => `+${pl(v, 2)} em`, zakresOpis: '0–0,3' },
};

export const DOMYSLNE: Ustawienia = { rozmiar: 36, linie: 1.8, wyrazy: 0.5, litery: 0.05, wielkie: false, kolory: true };

/**
 * Zmienia wartość o jeden krok w granicach zakresu. Bez dociągania do siatki:
 * domyślne +0,05 em przy kroku 0,02 (PRD §4) daje 0,07, 0,09…
 */
export function krok(klucz: LiczboweUstawienie, wartosc: number, kierunek: 1 | -1): number {
  const z = ZAKRESY[klucz];
  const nowa = Number((wartosc + kierunek * z.krok).toFixed(4));
  return Math.min(z.max, Math.max(z.min, nowa));
}

/** Uzupełnia i przycina wczytane ustawienia (np. ze starszej wersji aplikacji). */
export function popraw(surowe: Partial<Ustawienia> | null | undefined): Ustawienia {
  const u = { ...DOMYSLNE, ...(surowe ?? {}) };
  for (const klucz of Object.keys(ZAKRESY) as LiczboweUstawienie[]) {
    const z = ZAKRESY[klucz];
    const v = Number(u[klucz]);
    u[klucz] = Number.isFinite(v) ? Math.min(z.max, Math.max(z.min, v)) : DOMYSLNE[klucz];
  }
  u.wielkie = Boolean(u.wielkie);
  u.kolory = Boolean(u.kolory);
  return u;
}

/** Zmienne CSS dla `.tekst`. */
export function zmienneCss(u: Ustawienia, rozmiar = u.rozmiar): Record<string, string> {
  return {
    '--fs': `${rozmiar}px`,
    '--lh': String(u.linie),
    '--ws': `${u.wyrazy}em`,
    '--ls': `${u.litery}em`,
  };
}
