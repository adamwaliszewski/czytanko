/**
 * Wyjątki jako drzewo prefiksów (spec §3).
 *
 * Wzorzec zapisuje wymuszone granice znakiem `|`. Z gwiazdką na końcu
 * (`po|dziel*`) dotyczy każdego słowa zaczynającego się od tych liter
 * i wymusza tylko zapisane granice; bez gwiazdki (`kli|ent`) to pełne słowo
 * z kompletnym podziałem.
 */
import type { WpisWyjatku, ZrodloWyjatku } from './typy.js';

export interface Wyjatek {
  wzorzec: string;
  zrodlo: ZrodloWyjatku;
  /** Litery wzorca bez `|` i `*`. */
  litery: string;
  /** Pozycje granic (liczone w znakach od początku słowa). */
  granice: number[];
  prefiksowy: boolean;
}

const WZORZEC = /^[a-ząćęłńóśźż]+(\|[a-ząćęłńóśźż]+)*\*?$/;

export function parsujWzorzec(wpis: WpisWyjatku): Wyjatek {
  const { wzorzec, zrodlo } = wpis;
  if (!WZORZEC.test(wzorzec)) {
    throw new Error(`Nieprawidłowy wzorzec wyjątku: „${wzorzec}”`);
  }
  const prefiksowy = wzorzec.endsWith('*');
  const czesci = (prefiksowy ? wzorzec.slice(0, -1) : wzorzec).split('|');
  const granice: number[] = [];
  let pozycja = 0;
  for (const czesc of czesci.slice(0, -1)) {
    pozycja += [...czesc].length;
    granice.push(pozycja);
  }
  return { wzorzec, zrodlo, litery: czesci.join(''), granice, prefiksowy };
}

interface Wezel {
  dzieci: Map<string, Wezel>;
  wpisy: Wyjatek[];
}

const nowyWezel = (): Wezel => ({ dzieci: new Map(), wpisy: [] });
const ranga = (z: ZrodloWyjatku): number => (z === 'uzytkownik' ? 0 : 1);

export class BazaWyjatkow {
  private readonly pelne = new Map<string, Wyjatek[]>();
  private readonly korzen = nowyWezel();

  constructor(wpisy: readonly WpisWyjatku[]) {
    for (const wpis of wpisy) {
      const w = parsujWzorzec(wpis);
      if (w.prefiksowy) {
        let wezel = this.korzen;
        for (const znak of w.litery) {
          let dziecko = wezel.dzieci.get(znak);
          if (!dziecko) {
            dziecko = nowyWezel();
            wezel.dzieci.set(znak, dziecko);
          }
          wezel = dziecko;
        }
        wezel.wpisy.push(w);
      } else {
        const lista = this.pelne.get(w.litery) ?? [];
        lista.push(w);
        this.pelne.set(w.litery, lista);
      }
    }
  }

  /**
   * Pierwszeństwo (spec §3): pełne słowo od użytkownika, pełne słowo od AI,
   * najdłuższy pasujący wzorzec (przy remisie użytkownik), w końcu brak wyjątku.
   */
  znajdz(slowo: string): Wyjatek | undefined {
    const pelne = this.pelne.get(slowo);
    if (pelne?.length) return [...pelne].sort((a, b) => ranga(a.zrodlo) - ranga(b.zrodlo))[0];

    let najlepszy: Wyjatek | undefined;
    let wezel: Wezel | undefined = this.korzen;
    for (const znak of slowo) {
      wezel = wezel.dzieci.get(znak);
      if (!wezel) break;
      for (const w of wezel.wpisy) {
        // Dłuższy wzorzec zawsze wygrywa; przy tej samej długości – użytkownik.
        if (!najlepszy || w.litery.length > najlepszy.litery.length || ranga(w.zrodlo) < ranga(najlepszy.zrodlo)) {
          najlepszy = w;
        }
      }
    }
    return najlepszy;
  }
}
