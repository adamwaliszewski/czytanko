import { describe, expect, it } from 'vitest';
import { Silnik } from '../../packages/engine/src/index.js';
import { parsujCzytanke, waliduj } from '../lib/dane.js';

const silnik = new Silnik({ konwencja: 'szkolna', naglosy: ['tr'], wyjatki: [], skroty: [] });

describe('ADR-0003 – czytanki', () => {
  it('parsuje nagłówek i tekst', () => {
    const c = parsujCzytanke('01-a.md', '---\ntytul: Kot\nkolejnosc: 1\npoziom: 2\n---\nAla ma kota.\n');
    expect(c).toMatchObject({ tytul: 'Kot', kolejnosc: 1, poziom: 2, wkrotce: false, tekst: 'Ala ma kota.' });
  });
  it('czytanka „wkrótce” nie ma tekstu i nie jest sprawdzana', () => {
    const c = parsujCzytanke('07.md', '---\ntytul: Wkrótce\nkolejnosc: 7\npoziom: 1\nstatus: wkrotce\n---\n');
    expect(c.wkrotce).toBe(true);
    expect(waliduj(silnik, {}, [c]).bledy).toEqual([]);
  });
  it('gotowa czytanka musi mieć tekst', () => {
    expect(() => parsujCzytanke('x.md', '---\ntytul: K\nkolejnosc: 1\npoziom: 1\n---\n')).toThrow(/brak tekstu/);
  });
  it('odrzuca zły poziom', () => {
    expect(() => parsujCzytanke('x.md', '---\ntytul: K\nkolejnosc: 1\npoziom: 7\n---\nA')).toThrow(/poziom/);
  });
});

describe('ADR-0003 / spec §8 – warunki builda', () => {
  const czytanka = parsujCzytanke('01.md', '---\ntytul: Kot\nkolejnosc: 1\npoziom: 1\n---\nAla ma kota.');
  it('przechodzi, gdy zestaw jest zgodny i obejmuje słowa czytanek', () => {
    const wzorcowe = { kot: { podzial: 'kot' }, ala: { podzial: 'a-la' }, ma: { podzial: 'ma' }, kota: { podzial: 'ko-ta' } };
    expect(waliduj(silnik, wzorcowe, [czytanka]).bledy).toEqual([]);
  });
  it('zgłasza niezgodność z zestawem wzorcowym', () => {
    const { bledy } = waliduj(silnik, { siostra: { podzial: 'sio-stra' } }, []);
    expect(bledy[0]).toMatch(/siostra.*sios-tra/);
  });
  it('zgłasza słowa czytanek spoza zestawu', () => {
    const { bledy } = waliduj(silnik, { kot: { podzial: 'kot' } }, [czytanka]);
    expect(bledy[0]).toMatch(/ala, ma, kota/);
  });
});
