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

const ZWARTE = new Set(['p', 'b', 't', 'd', 'k', 'g']);
const PLYNNE = new Set(['r', 'rz', 'l', 'ł']);
const PRZED_J = new Set(['c', 's', 'z']);

/** Pary nierozdzielne (spec §2.5 pkt 4): zwarta + r/rz/l/ł oraz c/s/z + j. */
function paraNierozdzielna(a: Jednostka | undefined, b: Jednostka | undefined): boolean {
  if (!a || !b || a.miekka) return false;
  if (ZWARTE.has(a.tekst) && PLYNNE.has(b.baza)) return true;
  return PRZED_J.has(a.tekst) && b.tekst === 'j';
}

/**
 * Konwencja szkolna (spec §2.5): w zbitce C₁…Cₙ granica wypada po Cₖ
 * dla najmniejszego k, przy którym C₍ₖ₊₁₎…Cₙ jest dozwolonym nagłosem.
 * Zwraca liczbę spółgłosek zostających w poprzedniej sylabie.
 */
function granicaZbitki(zbitka: Jednostka[], naglosy: ReadonlySet<string>): number {
  const n = zbitka.length;
  if (n <= 1) return 0;
  // Granica po Cₖ rozdzieliłaby parę nierozdzielną: niedozwolona.
  const rozdziela = (k: number) => paraNierozdzielna(zbitka[k - 1], zbitka[k]);
  for (let k = 1; k < n - 1; k++) {
    if (rozdziela(k)) continue;
    const ogon = zbitka.slice(k).map(zapisNaglosu).join('');
    if (naglosy.has(ogon)) return k;
  }
  // Pojedyncza spółgłoska zawsze jest dozwolonym nagłosem; przy parze na końcu granica przesuwa się przed nią.
  return rozdziela(n - 1) ? n - 2 : n - 1;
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
