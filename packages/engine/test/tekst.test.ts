import { describe, expect, it } from 'vitest';
import { podzielTekst, type PodzialTekstu, type Token } from '../src/index.js';
import { silnikZRepo } from './dane.js';

const silnik = silnikZRepo();

/** Zapis tokenów jak w tabeli spec §1: [bia-ło] [-] [czer-wo-ny]. */
function zapis(p: PodzialTekstu): string {
  return p.akapity
    .map((a) =>
      a.tokeny
        .filter((t) => t.typ !== 'odstep')
        .map((t: Token) => (t.typ === 'slowo' ? `[${t.sylaby.map((s) => s.tekst).join('-')}]` : `[${t.tekst}]`))
        .join(' '),
    )
    .join(' / ');
}

describe('spec §1 – tokenizacja (tabela przykładów Q-08)', () => {
  it.each([
    ['biało-czerwony', '[bia-ło] [-] [czer-wo-ny]'],
    ['5-latek', '[5] [-] [la-tek]'],
    ['Jedziemy PKP.', '[Je-dzie-my] [PKP] [.]'],
    ['np. kot', '[np.] [kot]'],
    ['JEDZIEMY PKP.', '[JE-DZIE-MY] [PKP] [.]'],
  ])('%s', (tekst, oczekiwany) => {
    expect(zapis(podzielTekst(silnik, tekst))).toBe(oczekiwany);
  });

  it('typy tokenów', () => {
    const p = podzielTekst(silnik, 'Jedziemy PKP, np. o 5.');
    const typy = p.akapity[0]?.tokeny.filter((t) => t.typ !== 'odstep').map((t) => t.typ);
    expect(typy).toEqual(['slowo', 'skrot', 'interpunkcja', 'skrot', 'slowo', 'liczba', 'interpunkcja']);
  });

  it('w tekście pisanym wielkimi literami „PKP” jest słowem bez samogłoski', () => {
    const t = podzielTekst(silnik, 'JEDZIEMY PKP.').akapity[0]?.tokeny.find((x) => x.tekst === 'PKP');
    expect(t?.typ).toBe('slowo');
  });

  it('każdy podział wiersza zaczyna akapit, puste wiersze są pomijane', () => {
    const p = podzielTekst(silnik, 'Ala ma kota.\n\n\nKot pije.\nPotem śpi.');
    expect(p.akapity).toHaveLength(3);
  });

  it('wielka litera w środku zdania obniża pewność, na początku zdania nie', () => {
    const tokeny = podzielTekst(silnik, 'Tu mieszka Ola. Ola ma kota.').akapity[0]?.tokeny ?? [];
    const ole = tokeny.filter((t) => t.tekst === 'Ola');
    expect(ole[0]?.typ === 'slowo' && ole[0].powody).toContain('WIELKA_LITERA');
    expect(ole[1]?.typ === 'slowo' && ole[1].powody).not.toContain('WIELKA_LITERA');
  });
});

describe('PRD §4 – ciągłe kolorowanie', () => {
  it('kolory zmieniają się sylaba po sylabie przez cały tekst', () => {
    const p = podzielTekst(silnik, 'Kotek pije mleko.\nKot śpi.');
    const kolory = p.akapity.flatMap((a) => a.tokeny.flatMap((t) => (t.typ === 'slowo' ? t.sylaby.map((s) => s.kolor) : [])));
    expect(kolory).toEqual([0, 1, 0, 1, 0, 1, 0, 1]);
  });

  it('interpunkcja, liczby i skróty nie liczą się; słowo bez samogłoski się liczy', () => {
    // A-la ma ko-ta. Kot pi-je mle-ko z mis-ki. (handoff §5)
    const p = podzielTekst(silnik, 'Ala ma kota. Kot pije mleko z miski. Po 5 np. PKP kot.');
    const slowa = p.akapity[0]?.tokeny.flatMap((t) => (t.typ === 'slowo' ? t.sylaby.map((s) => `${s.tekst}:${s.kolor}`) : [])) ?? [];
    expect(slowa).toEqual([
      'A:0', 'la:1', 'ma:0', 'ko:1', 'ta:0', 'Kot:1', 'pi:0', 'je:1', 'mle:0', 'ko:1', 'z:0', 'mis:1', 'ki:0', 'Po:1', 'kot:0',
    ]);
  });
});
