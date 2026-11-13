/** Kody powodów niskiej pewności (spec §4). */
export type KodPowodu =
  | 'I_PO_SPOLGLOSCE'
  | 'PRZEDROSTEK_DZ_RZ'
  | 'ZBITKA_3'
  | 'AU_EU'
  | 'RZADKIE_SLOWO'
  | 'WIELKA_LITERA';

export type ZrodloWyjatku = 'uzytkownik' | 'ai';

/** Wpis bazy wyjątków (spec §3): pełne słowo (`kli|ent`) albo wzorzec prefiksowy (`po|dziel*`). */
export interface WpisWyjatku {
  wzorzec: string;
  zrodlo: ZrodloWyjatku;
}

/** Wagi i próg pewności (spec §4). */
export interface KonfiguracjaPewnosci {
  wagi: Record<KodPowodu, number>;
  prog: number;
  /** Pewność granic wymuszonych przez wyjątek, zależnie od źródła wpisu. */
  wyjatki: Record<ZrodloWyjatku, number>;
}

/** Dane, z którymi pracuje silnik (ADR-0003). */
export interface DaneSilnika {
  konwencja: 'szkolna';
  /** Dozwolone nagłosy w zapisie z spec §2.5 (np. „tr”, „gń”, „szcz”). */
  naglosy: readonly string[];
  wyjatki: readonly WpisWyjatku[];
  /** Znane skróty z kropką, bez kropki, małymi literami (np. „np”). */
  skroty: readonly string[];
  pewnosc?: KonfiguracjaPewnosci;
  /** Lista częstych słów; jeśli podana, słowa spoza niej dostają `RZADKIE_SLOWO`. */
  czesteSlowa?: ReadonlySet<string>;
}

export type ZrodloPodzialu = 'silnik' | 'wyjatek';

/** Wynik podziału jednego słowa. */
export interface PodzialSlowa {
  /** Słowo w oryginalnej pisowni. */
  slowo: string;
  /** Sylaby w oryginalnej wielkości liter; po złączeniu dają `slowo`. */
  sylaby: string[];
  /** 0–1, minimum z decyzji (spec §4). */
  pewnosc: number;
  powody: KodPowodu[];
  zrodlo: ZrodloPodzialu;
  /** Wzorzec wyjątku, jeśli został użyty. */
  wyjatek?: string;
}

export type TypTokenu = 'slowo' | 'liczba' | 'interpunkcja' | 'skrot' | 'odstep';

export interface Sylaba {
  tekst: string;
  /** Kolor w naprzemienności: 0 = czerwony, 1 = niebieski (PRD §4). */
  kolor: 0 | 1;
}

export interface TokenSlowo {
  typ: 'slowo';
  tekst: string;
  sylaby: Sylaba[];
  pewnosc: number;
  powody: KodPowodu[];
}

export interface TokenInny {
  typ: Exclude<TypTokenu, 'slowo'>;
  tekst: string;
}

export type Token = TokenSlowo | TokenInny;

export interface Akapit {
  tokeny: Token[];
}

export interface PodzialTekstu {
  akapity: Akapit[];
  /** Cały tekst w oryginale pisany wielkimi literami (spec §1, akronimy). */
  wielkimiLiterami: boolean;
}
