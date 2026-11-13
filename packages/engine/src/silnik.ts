/**
 * Ścieżka przetwarzania słowa (spec §1): normalizacja → wyjątki → silnik reguł
 * → ocena pewności → wynik w oryginalnej wielkości liter.
 */
import { podzielRegulami } from './reguly.js';
import { BazaWyjatkow, type Wyjatek } from './wyjatki.js';
import type { DaneSilnika, KodPowodu, KonfiguracjaPewnosci, PodzialSlowa } from './typy.js';

/** Wartości startowe ze spec §4. */
export const DOMYSLNA_PEWNOSC: KonfiguracjaPewnosci = {
  wagi: {
    I_PO_SPOLGLOSCE: 0.5,
    PRZEDROSTEK_DZ_RZ: 0.5,
    ZBITKA_3: 0.6,
    AU_EU: 0.6,
    RZADKIE_SLOWO: 0.7,
    WIELKA_LITERA: 0.7,
  },
  prog: 0.8,
  wyjatki: { uzytkownik: 1, ai: 0.9 },
};

/** Możliwa granica przedrostka przy dz, dż albo rz (spec §4). */
const PRZEDROSTEK_DZ = /^(od|pod|nad|przed)[zżź]/;
const RZ_PRZED_SPOLGLOSKA = /rz[bcćdfghjklłmnńprsśtwzźż]/;

export class Silnik {
  readonly naglosy: ReadonlySet<string>;
  readonly wyjatki: BazaWyjatkow;
  readonly pewnosc: KonfiguracjaPewnosci;

  constructor(readonly dane: DaneSilnika) {
    this.naglosy = new Set(dane.naglosy);
    this.wyjatki = new BazaWyjatkow(dane.wyjatki);
    this.pewnosc = dane.pewnosc ?? DOMYSLNA_PEWNOSC;
  }

  /** Pewność słowa: minimum z decyzji (spec §4). */
  ocen(powody: readonly KodPowodu[], wyjatek?: Wyjatek): number {
    let p = wyjatek ? this.pewnosc.wyjatki[wyjatek.zrodlo] : 1;
    for (const kod of powody) p = Math.min(p, this.pewnosc.wagi[kod]);
    return p;
  }

  /** Dzieli jedno słowo (sam ciąg liter). Dodatkowe powody (np. z kontekstu zdania) wlicza w pewność. */
  podzielSlowo(slowo: string, dodatkowePowody: readonly KodPowodu[] = []): PodzialSlowa {
    const male = slowo.toLocaleLowerCase('pl');
    const powody = new Set<KodPowodu>(dodatkowePowody);
    const wyjatek = this.wyjatki.znajdz(male);

    let sylabyMale: string[];
    if (wyjatek && !wyjatek.prefiksowy) {
      sylabyMale = tnij(male, wyjatek.granice);
    } else {
      const fragmenty = tnij(male, wyjatek?.granice ?? []);
      sylabyMale = [];
      for (const fragment of fragmenty) {
        const wynik = podzielRegulami(fragment, this.naglosy);
        wynik.powody.forEach((k) => powody.add(k));
        if (wynik.jadra === 0 && sylabyMale.length > 0) {
          // Fragment bez samogłoski po granicy wymuszonej: dołącz do poprzedniej sylaby.
          sylabyMale[sylabyMale.length - 1] += fragment;
        } else {
          sylabyMale.push(...wynik.sylaby);
        }
      }
      if (!wyjatek && (PRZEDROSTEK_DZ.test(male) || RZ_PRZED_SPOLGLOSKA.test(male))) {
        powody.add('PRZEDROSTEK_DZ_RZ');
      }
    }

    if (this.dane.czesteSlowa && !this.dane.czesteSlowa.has(male)) powody.add('RZADKIE_SLOWO');

    const lista = [...powody];
    return {
      slowo,
      sylaby: odtworzWielkosc(slowo, sylabyMale),
      pewnosc: this.ocen(lista, wyjatek),
      powody: lista,
      zrodlo: wyjatek ? 'wyjatek' : 'silnik',
      ...(wyjatek ? { wyjatek: wyjatek.wzorzec } : {}),
    };
  }
}

/** Tnie słowo na fragmenty w podanych pozycjach (liczonych w znakach). */
function tnij(slowo: string, granice: readonly number[]): string[] {
  const znaki = [...slowo];
  const wynik: string[] = [];
  let od = 0;
  for (const g of [...granice, znaki.length]) {
    wynik.push(znaki.slice(od, g).join(''));
    od = g;
  }
  return wynik.filter((f) => f.length > 0);
}

/** Przenosi podział z wersji małymi literami na oryginalną pisownię (spec §1, normalizacja). */
function odtworzWielkosc(oryginal: string, sylabyMale: readonly string[]): string[] {
  const znaki = [...oryginal];
  const wynik: string[] = [];
  let od = 0;
  for (const s of sylabyMale) {
    const dlugosc = [...s].length;
    wynik.push(znaki.slice(od, od + dlugosc).join(''));
    od += dlugosc;
  }
  return wynik;
}
