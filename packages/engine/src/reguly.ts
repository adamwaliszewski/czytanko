/**
 * Silnik reguł: podział fragmentu słowa na sylaby (spec §2).
 * Wejście: litery małe, bez granic wymuszonych przez wyjątki.
 */
import { analizuj, zapisNaglosu, type Jednostka } from './grafemy.js';
import type { KodPowodu } from './typy.js';

export interface WynikRegul {
  /** Sylaby jako fragmenty wejścia (małe litery). */
  sylaby: string[];
  powody: KodPowodu[];
  /** Liczba jąder; 0 oznacza słowo bez samogłoski (spec §2.7). */
  jadra: number;
}

/**
 * Konwencja szkolna (spec §2.5): w zbitce C₁…Cₙ granica wypada po Cₖ
 * dla najmniejszego k, przy którym C₍ₖ₊₁₎…Cₙ jest dozwolonym nagłosem.
 * Zwraca liczbę spółgłosek zostających w poprzedniej sylabie.
 */
function granicaZbitki(zbitka: Jednostka[], naglosy: ReadonlySet<string>): number {
  const n = zbitka.length;
  if (n <= 1) return 0;
  for (let k = 1; k < n - 1; k++) {
    const ogon = zbitka.slice(k).map(zapisNaglosu).join('');
    if (naglosy.has(ogon)) return k;
  }
  return n - 1; // pojedyncza spółgłoska zawsze jest dozwolonym nagłosem
}

export function podzielRegulami(fragment: string, naglosy: ReadonlySet<string>): WynikRegul {
  const { jednostki, powody: powodyAnalizy } = analizuj(fragment);
  const powody = new Set<KodPowodu>(powodyAnalizy);

  const indeksyJader = jednostki.flatMap((j, i) => (j.typ === 'samogloska' ? [i] : []));
  if (indeksyJader.length <= 1) {
    return { sylaby: [fragment], powody: [...powody], jadra: indeksyJader.length };
  }

  // Indeksy jednostek, od których zaczyna się kolejna sylaba.
  const poczatki: number[] = [];
  for (let s = 0; s < indeksyJader.length - 1; s++) {
    const jadro = indeksyJader[s] ?? 0;
    const nastepne = indeksyJader[s + 1] ?? 0;
    const zbitka = jednostki.slice(jadro + 1, nastepne);
    if (zbitka.length >= 3) powody.add('ZBITKA_3');
    poczatki.push(jadro + 1 + granicaZbitki(zbitka, naglosy));
  }

  const sylaby: string[] = [];
  let od = 0;
  for (const p of [...poczatki, jednostki.length]) {
    sylaby.push(
      jednostki
        .slice(od, p)
        .map((j) => j.tekst)
        .join(''),
    );
    od = p;
  }
  return { sylaby, powody: [...powody], jadra: indeksyJader.length };
}
