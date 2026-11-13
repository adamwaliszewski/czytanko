import { describe, expect, it } from 'vitest';
import { Silnik, podzielTekst } from '@czytanko/engine';
import { grupuj, krawedzie, podzielNaStrony, stronaZGrupa } from '../src/stronicowanie.js';
import { DOMYSLNE, krok, popraw } from '../src/ustawienia.js';
import { domyslnyTytul, nowyTekst, odNajnowszego } from '../src/teksty.js';

const silnik = new Silnik({ konwencja: 'szkolna', naglosy: [], wyjatki: [], skroty: [] });

describe('PRD §4 – stronicowanie', () => {
  it('grupuje słowa z przyklejoną interpunkcją i łącznikiem', () => {
    const g = grupuj(podzielTekst(silnik, 'Ala ma biało-czerwony balon.\nKot.'));
    expect(g.map((x) => x.tokeny.map((t) => t.tekst).join(''))).toEqual(['Ala', 'ma', 'biało-czerwony', 'balon.', 'Kot.']);
    expect(g.map((x) => x.akapit)).toEqual([0, 0, 0, 0, 1]);
  });

  it('słowo jednoliterowe przechodzi do linii razem z następnym (PRD §4)', () => {
    const g = grupuj(podzielTekst(silnik, 'Mieszkał w wieży i z sową.'));
    expect(g.map((x) => x.tokeny.map((t) => t.tekst).join(''))).toEqual(['Mieszkał', 'w\u00a0wieży', 'i\u00a0z\u00a0sową.']);
  });

  it('łamie strony na początku linii, która się nie mieści', () => {
    // 3 linie po 2 grupy, wysokość linii 10, strona na 2 linie
    const miary = [0, 0, 10, 10, 20, 20].map((g) => ({ gora: g, dol: g + 10 }));
    expect(podzielNaStrony(miary, 20)).toEqual([
      { od: 0, do: 4 },
      { od: 4, do: 6 },
    ]);
  });

  it('za wysoka grupa dostaje stronę dla siebie', () => {
    const miary = [
      { gora: 0, dol: 10 },
      { gora: 10, dol: 60 },
      { gora: 60, dol: 70 },
    ];
    expect(podzielNaStrony(miary, 30)).toEqual([
      { od: 0, do: 1 },
      { od: 1, do: 2 },
      { od: 2, do: 3 },
    ]);
  });

  it('pusty tekst to jedna pusta strona', () => {
    expect(podzielNaStrony([], 100)).toEqual([{ od: 0, do: 0 }]);
  });

  it('po przeliczeniu wraca na stronę z tym samym słowem (Q-14)', () => {
    const strony = [
      { od: 0, do: 5 },
      { od: 5, do: 9 },
      { od: 9, do: 12 },
    ];
    expect(stronaZGrupa(strony, 7)).toBe(1);
    expect(stronaZGrupa(strony, 99)).toBe(2);
  });

  it('krawędzie stron: do 4 z każdej strony', () => {
    expect(krawedzie(0, 1)).toEqual({ lewe: 0, prawe: 0 });
    expect(krawedzie(0, 10)).toEqual({ lewe: 0, prawe: 4 });
    expect(krawedzie(7, 10)).toEqual({ lewe: 4, prawe: 2 });
  });
});

describe('PRD §4 – ustawienia (Q-12)', () => {
  it('kroki z tabeli i granice zakresu', () => {
    expect(krok('rozmiar', 36, 1)).toBe(38);
    expect(krok('rozmiar', 64, 1)).toBe(64);
    expect(krok('linie', 1.8, -1)).toBe(1.7);
    expect(krok('litery', 0.05, 1)).toBe(0.07);
    expect(krok('litery', 0.01, -1)).toBe(0);
    expect(krok('litery', 0, -1)).toBe(0);
    expect(krok('wyrazy', 1.5, 1)).toBe(1.5);
  });
  it('wartości domyślne z PRD', () => {
    expect(DOMYSLNE).toEqual({ rozmiar: 36, linie: 1.8, wyrazy: 0.5, litery: 0.05, wielkie: false, kolory: true });
  });
  it('naprawia uszkodzone ustawienia', () => {
    expect(popraw({ rozmiar: 500, linie: Number.NaN })).toMatchObject({ rozmiar: 64, linie: 1.8 });
    expect(popraw(null)).toEqual(DOMYSLNE);
  });
});

describe('PRD §3 – zapisane teksty (Q-16)', () => {
  it('tytuł domyślny to pierwsze 5 słów', () => {
    expect(domyslnyTytul('Ala ma kota. Kot pije mleko z miski.')).toBe('Ala ma kota. Kot pije…');
    expect(domyslnyTytul('  Krótki tekst  ')).toBe('Krótki tekst');
  });
  it('pusty tytuł zastępuje domyślnym', () => {
    expect(nowyTekst('Raz dwa trzy', '  ').tytul).toBe('Raz dwa trzy');
  });
  it('lista od najnowszego', () => {
    const a = nowyTekst('a', 'A', 1);
    const b = nowyTekst('b', 'B', 2);
    expect(odNajnowszego([a, b]).map((t) => t.tytul)).toEqual(['B', 'A']);
  });
});
