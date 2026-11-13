/**
 * Tokenizacja tekstu (spec §1) i ciągłe kolorowanie sylab (PRD §4).
 */
import type { Silnik } from './silnik.js';
import type { Akapit, KodPowodu, PodzialTekstu, Token, TokenSlowo } from './typy.js';

const KAWALKI = /(\p{L}+)|(\p{N}+)|(\s+)|([^\p{L}\p{N}\s])/gu;
const KONIEC_ZDANIA = new Set(['.', '!', '?', '…']);

export function czyWszystkoWielkimi(tekst: string): boolean {
  const litery = tekst.match(/\p{L}/gu);
  return !!litery && litery.every((l) => l === l.toLocaleUpperCase('pl') && l !== l.toLocaleLowerCase('pl'));
}

function czyAkronim(slowo: string): boolean {
  return [...slowo].length >= 2 && czyWszystkoWielkimi(slowo);
}

/**
 * Dzieli tekst na akapity i tokeny. Każdy podział wiersza zaczyna nowy
 * akapit; puste wiersze są pomijane (spec §1).
 */
export function podzielTekst(silnik: Silnik, tekst: string): PodzialTekstu {
  const wielkimiLiterami = czyWszystkoWielkimi(tekst);
  const skroty = new Set(silnik.dane.skroty);
  const akapity: Akapit[] = [];

  for (const wiersz of tekst.split(/\r?\n/)) {
    if (!wiersz.trim()) continue;
    const surowe = [...wiersz.trim().matchAll(KAWALKI)];
    const tokeny: Token[] = [];
    let poczatekZdania = true;

    for (let i = 0; i < surowe.length; i++) {
      const m = surowe[i];
      if (!m) continue;
      const [calosc, litery, cyfry, odstep] = m;

      if (odstep) {
        tokeny.push({ typ: 'odstep', tekst: ' ' });
        continue;
      }
      if (cyfry) {
        tokeny.push({ typ: 'liczba', tekst: cyfry });
        poczatekZdania = false;
        continue;
      }
      if (!litery) {
        tokeny.push({ typ: 'interpunkcja', tekst: calosc });
        if (KONIEC_ZDANIA.has(calosc)) poczatekZdania = true;
        continue;
      }

      // Skrót z kropką z listy znanych skrótów: kropka należy do skrótu.
      if (skroty.has(litery.toLocaleLowerCase('pl')) && surowe[i + 1]?.[0] === '.') {
        tokeny.push({ typ: 'skrot', tekst: `${litery}.` });
        i += 1;
        poczatekZdania = false;
        continue;
      }
      // Akronim, chyba że cały tekst jest pisany wielkimi literami.
      if (!wielkimiLiterami && czyAkronim(litery)) {
        tokeny.push({ typ: 'skrot', tekst: litery });
        poczatekZdania = false;
        continue;
      }

      const dodatkowe: KodPowodu[] = [];
      const pierwsza = litery[0] ?? '';
      if (!wielkimiLiterami && !poczatekZdania && pierwsza !== pierwsza.toLocaleLowerCase('pl')) {
        dodatkowe.push('WIELKA_LITERA');
      }
      const podzial = silnik.podzielSlowo(litery, dodatkowe);
      const token: TokenSlowo = {
        typ: 'slowo',
        tekst: litery,
        sylaby: podzial.sylaby.map((s) => ({ tekst: s, kolor: 0 })),
        pewnosc: podzial.pewnosc,
        powody: podzial.powody,
      };
      tokeny.push(token);
      poczatekZdania = false;
    }
    akapity.push({ tokeny });
  }

  kolorujCiagle(akapity);
  return { akapity, wielkimiLiterami };
}

/**
 * Naprzemienność liczona od początku tekstu, sylaba po sylabie, bez
 * zaczynania od nowa w słowie; liczą się tylko sylaby słów (PRD §4).
 */
export function kolorujCiagle(akapity: Akapit[]): void {
  let licznik = 0;
  for (const akapit of akapity) {
    for (const token of akapit.tokeny) {
      if (token.typ !== 'slowo') continue;
      for (const sylaba of token.sylaby) {
        sylaba.kolor = (licznik % 2) as 0 | 1;
        licznik += 1;
      }
    }
  }
}
