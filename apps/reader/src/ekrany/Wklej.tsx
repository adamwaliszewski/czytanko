/**
 * Wklejanie tekstu (PRD §3, Q-16; projekt C1): tytuł z pierwszych słów,
 * podgląd od razu w sylabach, Anuluj / Zapisz na dole.
 */
import { podzielTekst } from '@czytanko/engine';
import { useEffect, useMemo, useState } from 'preact/hooks';
import { silnik } from '../dane.js';
import { Ikona } from '../komponenty/Ikony.js';
import { Akapity } from '../komponenty/Tekst.js';
import { czytajSchowek } from '../schowek.js';
import { grupuj } from '../stronicowanie.js';
import { domyslnyTytul } from '../teksty.js';
import { zmienneCss, type Ustawienia } from '../ustawienia.js';

interface Props {
  ustawienia: Ustawienia;
  onAnuluj: () => void;
  onZapisz: (tekst: string, tytul: string) => void;
}

export function Wklej({ ustawienia, onAnuluj, onZapisz }: Props) {
  const [tekst, ustawTekst] = useState('');
  const [tytul, ustawTytul] = useState('');
  const [tytulZmieniony, ustawTytulZmieniony] = useState(false);
  const [wczytano, ustawWczytano] = useState(false);

  const przyjmij = (t: string) => {
    ustawTekst(t);
    if (!tytulZmieniony) ustawTytul(domyslnyTytul(t));
  };

  useEffect(() => {
    czytajSchowek().then((t) => {
      if (t?.trim()) przyjmij(t);
      ustawWczytano(true);
    });
  }, []);

  const podglad = useMemo(() => grupuj(podzielTekst(silnik, tekst)), [tekst]);
  const moznaZapisac = tekst.trim().length > 0;

  return (
    <main class="ekran">
      <div class="ustawienia">
        <header class="ekran__naglowek">
          <button type="button" class="wstecz" aria-label="Wróć" onClick={onAnuluj}>
            <Ikona nazwa="wstecz" rozmiar={26} />
          </button>
          <h1 class="ekran__tytul">Nowy tekst</h1>
        </header>

        <label class="etykieta" for="tytul" style={{ display: 'block' }}>
          Tytuł
        </label>
        <input
          id="tytul"
          class="pole"
          value={tytul}
          onInput={(e) => {
            ustawTytul(e.currentTarget.value);
            ustawTytulZmieniony(true);
          }}
        />
        <p class="podpowiedz">Domyślnie pierwsze słowa tekstu. Możesz go zmienić.</p>

        {wczytano && !tekst.trim() && (
          <>
            <label class="etykieta" for="tekst" style={{ display: 'block' }}>
              Tekst
            </label>
            <textarea
              id="tekst"
              class="pole pole--obszar"
              placeholder="Schowek jest pusty albo niedostępny. Wklej tekst tutaj."
              onInput={(e) => przyjmij(e.currentTarget.value)}
            />
          </>
        )}

        {moznaZapisac && (
          <>
            <h2 class="etykieta">Podgląd</h2>
            <div class="karta podglad" style={{ position: 'static', maxHeight: 'none' }}>
              <div class="tekst" style={zmienneCss(ustawienia, Math.min(ustawienia.rozmiar, 28))}>
                <Akapity grupy={podglad} wyglad={{ kolory: true, wielkie: ustawienia.wielkie }} />
              </div>
            </div>
          </>
        )}

        <div class="akcje">
          <button type="button" class="przycisk przycisk--drugi" onClick={onAnuluj}>
            Anuluj
          </button>
          <button type="button" class="przycisk" disabled={!moznaZapisac} onClick={() => onZapisz(tekst, tytul)}>
            Zapisz
          </button>
        </div>
      </div>
    </main>
  );
}
