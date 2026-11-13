import { describe, expect, it } from 'vitest';
import { grafemy, Silnik } from '../src/index.js';
import { czytajJson, daneZRepo, podzial, silnikZRepo } from './dane.js';

const silnik = silnikZRepo();

describe('spec §2.1 – grafemy', () => {
  it('łączy dwuznaki w jedną jednostkę', () => {
    expect(grafemy('chrząszcz')).toEqual(['ch', 'rz', 'ą', 'sz', 'cz']);
    expect(grafemy('dżdżownica')).toEqual(['dż', 'dż', 'o', 'w', 'n', 'i', 'c', 'a']);
    expect(grafemy('dźwig')).toEqual(['dź', 'w', 'i', 'g']);
  });
});

describe('spec §2.3 – „i” przed samogłoską', () => {
  it.each([
    ['siano', 'sia-no'],
    ['ciasto', 'cias-to'],
    ['dziadek', 'dzia-dek'],
    ['niebo', 'nie-bo'],
  ])('po s, c, z, n, dz tylko zmiękcza, pewnie: %s', (slowo, oczekiwany) => {
    const w = silnik.podzielSlowo(slowo);
    expect(w.sylaby.join('-')).toBe(oczekiwany);
    expect(w.powody).not.toContain('I_PO_SPOLGLOSCE');
  });

  it('po innych spółgłoskach zmiękcza z niską pewnością', () => {
    const w = silnik.podzielSlowo('biały');
    expect(w.sylaby.join('-')).toBe('bia-ły');
    expect(w.powody).toContain('I_PO_SPOLGLOSCE');
    expect(w.pewnosc).toBe(0.5);
  });

  it('„i” przed spółgłoską jest jądrem', () => {
    expect(podzial(silnik, 'piłka')).toBe('pił-ka');
  });
});

describe('spec §2.4–2.5 – zbitki, konwencja szkolna', () => {
  it('jedna spółgłoska idzie do następnej sylaby', () => {
    expect(podzial(silnik, 'oko')).toBe('o-ko');
  });
  it('dwie spółgłoski: granica w środku, niezależnie od tabeli', () => {
    const bezTabeli = new Silnik({ ...daneZRepo(), naglosy: [] });
    expect(podzial(bezTabeli, 'matka')).toBe('mat-ka');
  });
  it('trzy i więcej: pierwsza w lewo, reszta jeśli jest nagłosem', () => {
    const w = silnik.podzielSlowo('siostra');
    expect(w.sylaby.join('-')).toBe('sios-tra');
    expect(w.powody).toContain('ZBITKA_3');
  });
  it('granica przesuwa się w prawo, gdy reszta nie jest nagłosem', () => {
    expect(podzial(silnik, 'zmarszczka')).toBe('zmarszcz-ka');
  });
  it('miękkość w tabeli nagłosów zapisuje się jako ś, ć, ź, ń, dź', () => {
    const tylkoGn = new Silnik({ ...daneZRepo(), naglosy: ['gń'] });
    // zbitka z, g, ni (3 spółgłoski): ogon „gń” jest w tabeli → roz-gnia
    expect(podzial(tylkoGn, 'rozgniata')).toBe('roz-gnia-ta');
  });
});

describe('spec §2.6 – au, eu', () => {
  it('au i eu tworzą jedno jądro z niską pewnością', () => {
    const w = silnik.podzielSlowo('auto');
    expect(w.sylaby).toEqual(['au', 'to']);
    expect(w.powody).toContain('AU_EU');
  });
  it('końcówka -eum daje dwa jądra', () => {
    expect(podzial(silnik, 'muzeum')).toBe('mu-ze-um');
  });
});

describe('spec §2.7 – słowa bez samogłoski', () => {
  it.each(['w', 'z', 'pst'])('%s to jedna sylaba', (slowo) => {
    expect(silnik.podzielSlowo(slowo).sylaby).toEqual([slowo]);
  });
});

describe('spec §3 – wyjątki', () => {
  it('wzorzec prefiksowy wymusza granice, resztę dzieli silnik', () => {
    const w = silnik.podzielSlowo('podziemny');
    expect(w.sylaby.join('-')).toBe('pod-ziem-ny');
    expect(w.zrodlo).toBe('wyjatek');
    expect(w.wyjatek).toBe('pod|ziem*');
  });
  it('znak | rozbija dwuznak', () => {
    expect(podzial(silnik, 'marznąć')).toBe('mar-znąć');
  });
  it('bez wyjątku silnik oznacza możliwą granicę przedrostka', () => {
    const w = silnik.podzielSlowo('podziału');
    expect(w.sylaby.join('-')).toBe('po-dzia-łu');
    expect(w.powody).toContain('PRZEDROSTEK_DZ_RZ');
  });
  it('pierwszeństwo: pełne słowo użytkownika > AI > najdłuższy wzorzec', () => {
    const s = new Silnik({
      ...daneZRepo(),
      wyjatki: [
        { wzorzec: 'ab|cd*', zrodlo: 'uzytkownik' },
        { wzorzec: 'a|bcd*', zrodlo: 'ai' },
        { wzorzec: 'abc|de', zrodlo: 'ai' },
      ],
    });
    expect(s.podzielSlowo('abcde').sylaby).toEqual(['abc', 'de']);
    expect(s.podzielSlowo('abcde').pewnosc).toBe(0.9);
    const s2 = new Silnik({
      ...daneZRepo(),
      wyjatki: [
        { wzorzec: 'a|bcde', zrodlo: 'ai' },
        { wzorzec: 'abcd|e', zrodlo: 'uzytkownik' },
      ],
    });
    expect(s2.podzielSlowo('abcde').sylaby).toEqual(['abcd', 'e']);
    const s3 = new Silnik({
      ...daneZRepo(),
      wyjatki: [
        { wzorzec: 'na|u*', zrodlo: 'ai' },
        { wzorzec: 'na|uk*', zrodlo: 'ai' },
        { wzorzec: 'n|auk*', zrodlo: 'uzytkownik' },
      ],
    });
    expect(s3.podzielSlowo('nauka').wyjatek).toBe('n|auk*');
  });
  it('odrzuca nieprawidłowe wzorce', () => {
    expect(() => new Silnik({ ...daneZRepo(), wyjatki: [{ wzorzec: 'ab||c', zrodlo: 'ai' }] })).toThrow();
  });
});

describe('spec §1 – wielkość liter', () => {
  it('odtwarza oryginalną wielkość liter', () => {
    expect(silnik.podzielSlowo('Europa').sylaby).toEqual(['Eu', 'ro', 'pa']);
    expect(silnik.podzielSlowo('JEDZIEMY').sylaby).toEqual(['JE', 'DZIE', 'MY']);
  });
});

describe('spec §8 – zestaw wzorcowy', () => {
  const { slowa } = czytajJson<{ slowa: Record<string, { podzial: string }> }>('wzorcowe.json');
  it.each(Object.entries(slowa))('%s', (slowo, { podzial: oczekiwany }) => {
    expect(podzial(silnik, slowo)).toBe(oczekiwany);
  });
});
