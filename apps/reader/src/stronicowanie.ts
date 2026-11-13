/** Stronicowanie tekstu (PRD §4, Q-14). Czyste funkcje: pomiary dostarcza ekran czytania. */
import type { PodzialTekstu, Token } from '@czytanko/engine';

/** Grupa: słowa i znaki bez odstępu między nimi (np. „kota.”, „biało-czerwony”); nie dzieli się między liniami. */
export interface Grupa {
  akapit: number;
  tokeny: Token[];
}

export function grupuj(podzial: PodzialTekstu): Grupa[] {
  const grupy: Grupa[] = [];
  podzial.akapity.forEach((akapit, a) => {
    let biezaca: Token[] = [];
    for (const t of akapit.tokeny) {
      if (t.typ === 'odstep') {
        if (biezaca.length) grupy.push({ akapit: a, tokeny: biezaca });
        biezaca = [];
      } else {
        biezaca.push(t);
      }
    }
    if (biezaca.length) grupy.push({ akapit: a, tokeny: biezaca });
  });
  return grupy;
}

export interface Miara {
  gora: number;
  dol: number;
}

/** Strona: grupy o indeksach [od, do). */
export interface Strona {
  od: number;
  do: number;
}

/**
 * Dzieli grupy na strony o danej wysokości. Strona zaczyna się zawsze od
 * początku linii, więc na każdej stronie tekst łamie się tak samo jak w pomiarze.
 * Grupa wyższa niż cała strona dostaje stronę dla siebie.
 */
export function podzielNaStrony(miary: readonly Miara[], wysokosc: number): Strona[] {
  if (miary.length === 0) return [{ od: 0, do: 0 }];
  const strony: Strona[] = [];
  let od = 0;
  let gora = miary[0]?.gora ?? 0;
  for (let i = 1; i < miary.length; i++) {
    const m = miary[i];
    if (!m) continue;
    if (m.dol - gora > wysokosc + 0.5) {
      strony.push({ od, do: i });
      od = i;
      gora = m.gora;
    }
  }
  strony.push({ od, do: miary.length });
  return strony;
}

/** Strona zawierająca daną grupę – zachowanie pozycji po przeliczeniu (Q-14). */
export function stronaZGrupa(strony: readonly Strona[], grupa: number): number {
  const i = strony.findIndex((s) => grupa >= s.od && grupa < s.do);
  return i === -1 ? Math.max(0, strony.length - 1) : i;
}

/** Liczba krawędzi stron wystających spod kartki: przeczytane z lewej, pozostałe z prawej (projekt C1). */
export function krawedzie(strona: number, wszystkie: number, maks = 4): { lewe: number; prawe: number } {
  return { lewe: Math.min(maks, strona), prawe: Math.min(maks, Math.max(0, wszystkie - 1 - strona)) };
}
