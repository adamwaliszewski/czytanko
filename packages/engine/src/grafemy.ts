/**
 * Grafemy, jądra i zmiękczające „i” (spec §2.1–2.3, §2.6).
 * Działa na słowie zapisanym małymi literami.
 */
import type { KodPowodu } from './typy.js';

export const SAMOGLOSKI = new Set(['a', 'ą', 'e', 'ę', 'i', 'o', 'ó', 'u', 'y']);
export const DWUZNAKI = new Set(['ch', 'cz', 'dz', 'dź', 'dż', 'rz', 'sz']);

/** Spółgłoski, po których „i” przed samogłoską zawsze tylko zmiękcza (spec §2.3). */
const MIEKKIE_PEWNE: Record<string, string> = { s: 'ś', c: 'ć', z: 'ź', n: 'ń', dz: 'dź' };

export interface Jednostka {
  /** Litery jednostki w słowie (np. „dzi”, „sz”, „au”). */
  tekst: string;
  typ: 'samogloska' | 'spolgloska';
  /** Spółgłoska ze zmiękczającym „i”. */
  miekka: boolean;
  /** Spółgłoska bez zmiękczającego „i” (np. „dz” dla „dzi”). */
  baza: string;
}

export interface Analiza {
  jednostki: Jednostka[];
  powody: KodPowodu[];
}

export function czySamogloska(znak: string | undefined): boolean {
  return znak !== undefined && SAMOGLOSKI.has(znak);
}

/** Dzieli słowo na grafemy, łącząc dwuznaki w jedną jednostkę (spec §2.1). */
export function grafemy(slowo: string): string[] {
  const wynik: string[] = [];
  const litery = [...slowo];
  for (let i = 0; i < litery.length; ) {
    const para = (litery[i] ?? '') + (litery[i + 1] ?? '');
    if (DWUZNAKI.has(para)) {
      wynik.push(para);
      i += 2;
    } else {
      wynik.push(litery[i] ?? '');
      i += 1;
    }
  }
  return wynik;
}

/**
 * Buduje jednostki: samogłoski (jądra) i spółgłoski, z „i” zmiękczającym
 * dołączonym do poprzedniej spółgłoski (spec §2.3) i połączeniami „au”/„eu”
 * jako jednym jądrem (spec §2.6).
 */
export function analizuj(slowo: string): Analiza {
  const g = grafemy(slowo);
  const jednostki: Jednostka[] = [];
  const powody = new Set<KodPowodu>();

  for (let i = 0; i < g.length; i++) {
    const znak = g[i] ?? '';
    const poprzednia = jednostki[jednostki.length - 1];
    if (
      znak === 'i' &&
      poprzednia?.typ === 'spolgloska' &&
      !poprzednia.miekka &&
      czySamogloska(g[i + 1])
    ) {
      poprzednia.tekst += 'i';
      poprzednia.miekka = true;
      if (!(poprzednia.baza in MIEKKIE_PEWNE)) powody.add('I_PO_SPOLGLOSCE');
      continue;
    }
    const typ = czySamogloska(znak) ? 'samogloska' : 'spolgloska';
    jednostki.push({ tekst: znak, typ, miekka: false, baza: znak });
  }

  // „au” i „eu” jako jedno jądro; końcówka „-eum” daje dwa jądra (spec §2.6).
  const konczySieNaEum = slowo.endsWith('eum');
  for (let i = 0; i < jednostki.length - 1; i++) {
    const a = jednostki[i];
    const b = jednostki[i + 1];
    if (a?.typ !== 'samogloska' || b?.typ !== 'samogloska') continue;
    if ((a.tekst !== 'a' && a.tekst !== 'e') || b.tekst !== 'u') continue;
    powody.add('AU_EU');
    const toKoncoweEum = konczySieNaEum && a.tekst === 'e' && i + 2 === jednostki.length - 1;
    if (toKoncoweEum) continue;
    a.tekst += b.tekst;
    a.baza = a.tekst;
    jednostki.splice(i + 1, 1);
  }

  return { jednostki, powody: [...powody] };
}

/** Zapis jednostki w tabeli nagłosów (spec §2.5): ś, ć, ź, ń, dź; inne „i” pomijane. */
export function zapisNaglosu(j: Jednostka): string {
  if (!j.miekka) return j.tekst;
  return MIEKKIE_PEWNE[j.baza] ?? j.baza;
}
