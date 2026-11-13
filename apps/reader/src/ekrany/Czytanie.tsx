/**
 * Ekran czytania (PRD §4, projekt C1): kartka ze stronami, krawędzie stron
 * jako postęp, przyciski z przytrzymaniem, zachowanie pozycji po przeliczeniu.
 */
import type { PodzialTekstu } from '@czytanko/engine';
import { useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Akapity, type Wyglad } from '../komponenty/Tekst.js';
import { CZAS_RODZICA, CZAS_STRONY, Przytrzymaj } from '../komponenty/Przytrzymaj.js';
import { grupuj, krawedzie, podzielNaStrony, stronaZGrupa, type Strona } from '../stronicowanie.js';
import { zmienneCss, type Ustawienia } from '../ustawienia.js';

interface Props {
  podzial: PodzialTekstu;
  ustawienia: Ustawienia;
  onDom: () => void;
  onUstawienia: () => void;
  /** Pierwsza grupa bieżącej strony. Trzymana poza ekranem, żeby przetrwała wejście do ustawień (Q-14). */
  pozycja: number;
  onPozycja: (grupa: number) => void;
}

export function Czytanie({ podzial, ustawienia, onDom, onUstawienia, pozycja, onPozycja }: Props) {
  const grupy = useMemo(() => grupuj(podzial), [podzial]);
  const wyglad: Wyglad = { kolory: ustawienia.kolory, wielkie: ustawienia.wielkie };
  const tresc = useRef<HTMLDivElement>(null);
  const pomiar = useRef<HTMLDivElement>(null);
  const [strony, ustawStrony] = useState<Strona[]>([{ od: 0, do: grupy.length }]);
  const [wersjaUkladu, ustawWersjeUkladu] = useState(0);

  useLayoutEffect(() => {
    const el = tresc.current;
    if (!el) return;
    const obserwator = new ResizeObserver(() => ustawWersjeUkladu((v) => v + 1));
    obserwator.observe(el);
    document.fonts?.ready.then(() => ustawWersjeUkladu((v) => v + 1));
    return () => obserwator.disconnect();
  }, []);

  useLayoutEffect(() => {
    const el = tresc.current;
    const m = pomiar.current;
    if (!el || !m) return;
    const miary = [...m.querySelectorAll<HTMLElement>('[data-grupa]')].map((g) => ({
      gora: g.offsetTop,
      dol: g.offsetTop + g.offsetHeight,
    }));
    ustawStrony(podzielNaStrony(miary, el.clientHeight));
  }, [grupy, ustawienia, wersjaUkladu]);

  const strona = stronaZGrupa(strony, pozycja);
  const biezaca = strony[strona] ?? { od: 0, do: 0 };
  const { lewe, prawe } = krawedzie(strona, strony.length);
  const idzDo = (s: number) => onPozycja(strony[s]?.od ?? 0);

  return (
    <div class="czytanie" style={zmienneCss(ustawienia)}>
      <Przytrzymaj class="czytanie__dom" ikona="dom" etykieta="Lista tekstów" czas={CZAS_RODZICA} rodzic onWykonaj={onDom} />
      <Przytrzymaj class="czytanie__ust" ikona="ustawienia" etykieta="Ustawienia" czas={CZAS_RODZICA} rodzic onWykonaj={onUstawienia} />

      <div class="kartka">
        {Array.from({ length: lewe }, (_, i) => (
          <div key={`l${i}`} class="kartka__krawedz" style={{ transform: `translateX(${-3 * (lewe - i)}px) scaleY(${1 - 0.005 * (lewe - i)})` }} aria-hidden="true" />
        ))}
        {Array.from({ length: prawe }, (_, i) => (
          <div key={`p${i}`} class="kartka__krawedz" style={{ transform: `translateX(${3 * (prawe - i)}px) scaleY(${1 - 0.005 * (prawe - i)})` }} aria-hidden="true" />
        ))}
        <div class="kartka__strona">
          <div class="kartka__tresc tekst" ref={tresc} aria-live="polite">
            <div class="pomiar" ref={pomiar} aria-hidden="true">
              <Akapity grupy={grupy} wyglad={wyglad} />
            </div>
            <Akapity grupy={grupy.slice(biezaca.od, biezaca.do)} wyglad={wyglad} od={biezaca.od} />
          </div>
        </div>
      </div>

      {strona > 0 ? (
        <Przytrzymaj class="czytanie__wstecz" ikona="wstecz" etykieta="Poprzednia strona" czas={CZAS_STRONY} onWykonaj={() => idzDo(strona - 1)} />
      ) : (
        <div class="kropka czytanie__wstecz" aria-hidden="true" />
      )}
      {strona < strony.length - 1 ? (
        <Przytrzymaj class="czytanie__dalej" ikona="dalej" etykieta="Następna strona" czas={CZAS_STRONY} onWykonaj={() => idzDo(strona + 1)} />
      ) : (
        <div class="kropka czytanie__dalej" aria-hidden="true" />
      )}
    </div>
  );
}
