/** Nawigacja między ekranami i stan aplikacji. */
import { podzielTekst } from '@czytanko/engine';
import { useMemo, useState } from 'preact/hooks';
import { czytanki, silnik } from './dane.js';
import { Czytanie } from './ekrany/Czytanie.js';
import { Start } from './ekrany/Start.js';
import { Ustawienia } from './ekrany/Ustawienia.js';
import { Wklej } from './ekrany/Wklej.js';
import { wczytajTeksty, wczytajUstawienia, zapiszTeksty, zapiszUstawienia } from './magazyn.js';
import { nowyTekst, odNajnowszego, type ZapisanyTekst } from './teksty.js';
import type { Ustawienia as U } from './ustawienia.js';

interface Otwarty {
  klucz: string;
  tekst: string;
}

type Ekran =
  | { typ: 'start' }
  | { typ: 'czytanie' }
  | { typ: 'ustawienia'; zCzytania: boolean }
  | { typ: 'wklej' };

export function App() {
  const [ekran, ustawEkran] = useState<Ekran>({ typ: 'start' });
  const [ustawienia, ustawUstawienia] = useState<U>(wczytajUstawienia);
  const [teksty, ustawTeksty] = useState<ZapisanyTekst[]>(wczytajTeksty);
  const [otwarty, ustawOtwarty] = useState<Otwarty | null>(null);
  const [pozycja, ustawPozycje] = useState(0);

  const podzial = useMemo(() => (otwarty ? podzielTekst(silnik, otwarty.tekst) : null), [otwarty]);
  const lista = useMemo(() => odNajnowszego(teksty), [teksty]);

  const zmienUstawienia = (u: U) => {
    ustawUstawienia(u);
    zapiszUstawienia(u);
  };
  const zmienTeksty = (t: ZapisanyTekst[]) => {
    ustawTeksty(t);
    zapiszTeksty(t);
  };
  // Tekst zawsze otwiera się od pierwszej strony (PRD §3).
  const otworz = (klucz: string, tekst: string) => {
    ustawOtwarty({ klucz, tekst });
    ustawPozycje(0);
    ustawEkran({ typ: 'czytanie' });
  };

  switch (ekran.typ) {
    case 'czytanie':
      if (!podzial) return null;
      return (
        <Czytanie
          key={otwarty?.klucz}
          podzial={podzial}
          ustawienia={ustawienia}
          pozycja={pozycja}
          onPozycja={ustawPozycje}
          onDom={() => ustawEkran({ typ: 'start' })}
          onUstawienia={() => ustawEkran({ typ: 'ustawienia', zCzytania: true })}
        />
      );
    case 'ustawienia':
      return (
        <Ustawienia
          ustawienia={ustawienia}
          teksty={lista}
          onZmiana={zmienUstawienia}
          onWroc={() => ustawEkran(ekran.zCzytania && podzial ? { typ: 'czytanie' } : { typ: 'start' })}
          onWklej={() => ustawEkran({ typ: 'wklej' })}
          onZmienTytul={(t, tytul) => zmienTeksty(teksty.map((x) => (x.id === t.id ? { ...x, tytul } : x)))}
          onUsun={(t) => {
            zmienTeksty(teksty.filter((x) => x.id !== t.id));
            if (otwarty?.klucz === `tekst:${t.id}`) ustawOtwarty(null);
          }}
        />
      );
    case 'wklej':
      return (
        <Wklej
          ustawienia={ustawienia}
          onAnuluj={() => ustawEkran({ typ: 'ustawienia', zCzytania: false })}
          onZapisz={(tekst, tytul) => {
            zmienTeksty([...teksty, nowyTekst(tekst, tytul)]);
            ustawEkran({ typ: 'ustawienia', zCzytania: false });
          }}
        />
      );
    default:
      return (
        <Start
          czytanki={czytanki}
          teksty={lista}
          onCzytanka={(c) => otworz(`czytanka:${c.kolejnosc}`, c.tekst)}
          onTekst={(t) => otworz(`tekst:${t.id}`, t.tekst)}
          onUstawienia={() => ustawEkran({ typ: 'ustawienia', zCzytania: false })}
        />
      );
  }
}
