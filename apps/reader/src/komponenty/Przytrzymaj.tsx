/**
 * Przycisk aktywowany przytrzymaniem (PRD §4, Q-11): pierścień postępu 92 px
 * widoczny spod palca, anulowanie po puszczeniu albo zsunięciu palca.
 */
import { useEffect, useRef, useState } from 'preact/hooks';
import { sciezkaIkony, type NazwaIkony } from './Ikony.js';

export const CZAS_STRONY = 500;
export const CZAS_RODZICA = 2000;

const ROZMIAR = 92;
const R = (ROZMIAR - 5) / 2;
const OBWOD = 2 * Math.PI * R;

interface Props {
  ikona: NazwaIkony;
  etykieta: string;
  czas: number;
  onWykonaj: () => void;
  /** Przyciski rodzica (dom, ustawienia) mają jaśniejszą ikonę. */
  rodzic?: boolean;
  class?: string;
}

export function Przytrzymaj({ ikona, etykieta, czas, onWykonaj, rodzic = false, class: klasa = '' }: Props) {
  const [postep, ustawPostep] = useState(0);
  const [cofanie, ustawCofanie] = useState(false);
  const start = useRef<number | null>(null);
  const ramka = useRef<number | null>(null);
  const wykonaj = useRef(onWykonaj);
  wykonaj.current = onWykonaj;

  const zatrzymaj = () => {
    if (ramka.current !== null) cancelAnimationFrame(ramka.current);
    ramka.current = null;
    start.current = null;
  };

  const krok = (teraz: number) => {
    if (start.current === null) return;
    const p = Math.min(1, (teraz - start.current) / czas);
    ustawPostep(p);
    if (p >= 1) {
      zatrzymaj();
      ustawPostep(0);
      wykonaj.current();
      return;
    }
    ramka.current = requestAnimationFrame(krok);
  };

  const rozpocznij = () => {
    if (start.current !== null) return;
    ustawCofanie(false);
    start.current = performance.now();
    ramka.current = requestAnimationFrame(krok);
  };

  const anuluj = () => {
    if (start.current === null) return;
    zatrzymaj();
    ustawCofanie(true);
    ustawPostep(0);
  };

  useEffect(() => zatrzymaj, []);

  return (
    <button
      type="button"
      class={`przytrzymaj ${cofanie ? 'przytrzymaj--cofanie' : ''} ${klasa}`}
      aria-label={`${etykieta} (przytrzymaj ${String(czas / 1000).replace('.', ',')} s)`}
      onPointerDown={(e) => {
        // Bez przechwycenia wskaźnika: zsunięcie palca z przycisku wywoła pointerleave i anuluje akcję.
        const el = e.currentTarget as HTMLElement;
        if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
        rozpocznij();
      }}
      onPointerUp={anuluj}
      onPointerLeave={anuluj}
      onPointerCancel={anuluj}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
          e.preventDefault();
          rozpocznij();
        }
      }}
      onKeyUp={anuluj}
      onBlur={anuluj}
      onClick={(e) => e.preventDefault()}
      onContextMenu={(e) => e.preventDefault()}
    >
      <span class="przytrzymaj__krazek" />
      <svg width={ROZMIAR} height={ROZMIAR} viewBox={`0 0 ${ROZMIAR} ${ROZMIAR}`} aria-hidden="true">
        <circle
          class="przytrzymaj__pierscien"
          cx={ROZMIAR / 2}
          cy={ROZMIAR / 2}
          r={R}
          stroke-dasharray={OBWOD}
          stroke-dashoffset={OBWOD * (1 - postep)}
          transform={`rotate(-90 ${ROZMIAR / 2} ${ROZMIAR / 2})`}
          style={{ opacity: postep > 0 || cofanie ? 1 : 0 }}
        />
        <g
          class="przytrzymaj__ikona"
          transform="translate(31 31) scale(1.25)"
          stroke={rodzic ? 'var(--cz-icon-parent)' : 'var(--cz-icon)'}
        >
          {sciezkaIkony(ikona)}
        </g>
      </svg>
    </button>
  );
}
