/** Paczka danych z builda (ADR-0003) i silnik sylabizacji. */
import { Silnik } from '@czytanko/engine';
import baza from './generated/baza.json';

export interface Czytanka {
  tytul: string;
  kolejnosc: number;
  poziom: number;
  przyklad: boolean;
  tekst: string;
}

export const silnik = new Silnik({
  konwencja: 'szkolna',
  naglosy: baza.naglosy,
  wyjatki: baza.wyjatki as { wzorzec: string; zrodlo: 'uzytkownik' | 'ai' }[],
  skroty: baza.skroty,
});

export const czytanki: Czytanka[] = baza.czytanki;
export const wersjaDanych: string = baza.wersjaDanych;
export const wersjaSilnika: string = baza.wersjaSilnika;
