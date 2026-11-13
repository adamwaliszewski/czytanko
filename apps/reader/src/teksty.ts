/** Zapisane teksty rodzica (PRD §3, Q-16). */

export interface ZapisanyTekst {
  id: string;
  tytul: string;
  tekst: string;
  utworzono: number;
}

/** Tytuł domyślny: pierwsze ok. 5 słów tekstu (PRD §3). */
export function domyslnyTytul(tekst: string, slow = 5): string {
  const slowa = tekst.trim().split(/\s+/).filter(Boolean);
  if (slowa.length === 0) return '';
  const poczatek = slowa.slice(0, slow).join(' ');
  return slowa.length > slow ? `${poczatek.replace(/[.,;:!?…]+$/, '')}…` : poczatek;
}

/** Lista „Moje teksty”: od najnowszego (PRD §3). */
export function odNajnowszego(teksty: readonly ZapisanyTekst[]): ZapisanyTekst[] {
  return [...teksty].sort((a, b) => b.utworzono - a.utworzono);
}

export function nowyTekst(tekst: string, tytul: string, teraz = Date.now()): ZapisanyTekst {
  const id = `${teraz.toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  return { id, tytul: tytul.trim() || domyslnyTytul(tekst), tekst: tekst.trim(), utworzono: teraz };
}
