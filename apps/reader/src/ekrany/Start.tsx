/** Ekran startowy (PRD §3, projekt C1): „Czytanki” i „Moje teksty”, wybór zwykłym dotknięciem. */
import type { Czytanka } from '../dane.js';
import { Ikona } from '../komponenty/Ikony.js';
import { CZAS_RODZICA, Przytrzymaj } from '../komponenty/Przytrzymaj.js';
import type { ZapisanyTekst } from '../teksty.js';

interface Props {
  czytanki: readonly Czytanka[];
  teksty: readonly ZapisanyTekst[];
  onCzytanka: (c: Czytanka) => void;
  onTekst: (t: ZapisanyTekst) => void;
  onUstawienia: () => void;
}

export function Start({ czytanki, teksty, onCzytanka, onTekst, onUstawienia }: Props) {
  return (
    <main class="ekran">
      <header class="start__naglowek">
        <h1 class="start__tytul">Czytanko</h1>
        <Przytrzymaj ikona="ustawienia" etykieta="Ustawienia" czas={CZAS_RODZICA} rodzic onWykonaj={onUstawienia} />
      </header>

      <h2 class="etykieta">Czytanki</h2>
      <div class="ksiazki">
        {czytanki.map((c) => (
          <button
            key={c.kolejnosc}
            type="button"
            class={`ksiazka ${c.wkrotce ? 'ksiazka--wkrotce' : ''}`}
            disabled={c.wkrotce}
            aria-label={c.wkrotce ? `Czytanka ${c.kolejnosc}: wkrótce` : undefined}
            onClick={() => onCzytanka(c)}
          >
            {[9, 6, 3].map((p) => (
              <span key={p} class="ksiazka__krawedz" style={{ right: `${-p}px`, top: `${p * 0.66}px`, bottom: `${p * 0.66}px` }} aria-hidden="true" />
            ))}
            <span class="ksiazka__okladka">
              <span class="ksiazka__numer">{c.kolejnosc}</span>
              <span class="ksiazka__tytul">{c.wkrotce ? 'Wkrótce' : c.tytul}</span>
            </span>
          </button>
        ))}
      </div>

      <h2 class="etykieta">Moje teksty</h2>
      {teksty.length ? (
        <div class="lista">
          {teksty.map((t) => (
            <button key={t.id} type="button" class="wiersz" onClick={() => onTekst(t)}>
              <Ikona nazwa="ksiazka" kolor="var(--cz-muted)" grubosc={2} />
              <span class="wiersz__tytul">{t.tytul}</span>
            </button>
          ))}
        </div>
      ) : (
        <div class="karta pusto">
          <strong>Nie ma jeszcze własnych tekstów</strong>
          Wklej tekst w ustawieniach: przytrzymaj przycisk ustawień przez 2 sekundy i wybierz „Wklej tekst ze schowka”.
        </div>
      )}
    </main>
  );
}
