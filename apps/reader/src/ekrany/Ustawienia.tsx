/**
 * Ustawienia – strefa rodzica (PRD §4, Q-12, Q-16; projekt C1).
 * Po wejściu (przytrzymanie 2 s) wszystko działa zwykłym dotknięciem.
 */
import { podzielTekst } from '@czytanko/engine';
import { useMemo, useState } from 'preact/hooks';
import { silnik, wersjaDanych, wersjaSilnika } from '../dane.js';
import { Ikona } from '../komponenty/Ikony.js';
import { Akapity } from '../komponenty/Tekst.js';
import { grupuj } from '../stronicowanie.js';
import type { ZapisanyTekst } from '../teksty.js';
import { DOMYSLNE, krok, ZAKRESY, zmienneCss, type LiczboweUstawienie, type Ustawienia as U } from '../ustawienia.js';

const PODGLAD = 'Ala ma kota. Kot pije mleko z miski. Potem kotek idzie na dywan i zasypia.';

interface Props {
  ustawienia: U;
  teksty: readonly ZapisanyTekst[];
  onZmiana: (u: U) => void;
  onWroc: () => void;
  onWklej: () => void;
  onZmienTytul: (t: ZapisanyTekst, tytul: string) => void;
  onUsun: (t: ZapisanyTekst) => void;
}

function Segmenty<T>({ wartosc, opcje, onZmiana }: { wartosc: T; opcje: [T, string][]; onZmiana: (v: T) => void }) {
  return (
    <div class="segmenty" role="group">
      {opcje.map(([v, etykieta]) => (
        <button key={etykieta} type="button" aria-pressed={v === wartosc} onClick={() => onZmiana(v)}>
          {etykieta}
        </button>
      ))}
    </div>
  );
}

export function Ustawienia({ ustawienia: u, teksty, onZmiana, onWroc, onWklej, onZmienTytul, onUsun }: Props) {
  const podglad = useMemo(() => grupuj(podzielTekst(silnik, PODGLAD)), []);
  const [doUsuniecia, ustawDoUsuniecia] = useState<ZapisanyTekst | null>(null);
  const [doZmiany, ustawDoZmiany] = useState<{ tekst: ZapisanyTekst; tytul: string } | null>(null);
  const zmien = (zmiana: Partial<U>) => onZmiana({ ...u, ...zmiana });

  return (
    <main class="ekran">
      <div class="ustawienia">
        <header class="ekran__naglowek">
          <button type="button" class="wstecz" aria-label="Wróć" onClick={onWroc}>
            <Ikona nazwa="wstecz" rozmiar={26} />
          </button>
          <h1 class="ekran__tytul">Ustawienia</h1>
        </header>

        <div class="naglowek-sekcji">
          <h2 class="etykieta">Podgląd</h2>
          <button type="button" class="link" onClick={() => onZmiana(DOMYSLNE)}>
            Przywróć domyślne
          </button>
        </div>
        <div class="karta podglad">
          <div class="tekst" style={zmienneCss(u, Math.min(u.rozmiar, 30))}>
            <Akapity grupy={podglad} wyglad={{ kolory: u.kolory, wielkie: u.wielkie }} />
          </div>
        </div>

        <h2 class="etykieta">Tekst</h2>
        <div class="karta opcje">
          {(Object.keys(ZAKRESY) as LiczboweUstawienie[]).map((klucz) => {
            const z = ZAKRESY[klucz];
            return (
              <div key={klucz} class="opcja">
                <div class="opcja__nazwa">
                  {z.nazwa}
                  <div class="opcja__zakres">{z.zakresOpis}</div>
                </div>
                <button type="button" class="okragly" aria-label={`${z.nazwa}: zmniejsz`} disabled={u[klucz] <= z.min} onClick={() => zmien({ [klucz]: krok(klucz, u[klucz], -1) })}>
                  <Ikona nazwa="minus" kolor="var(--cz-icon)" />
                </button>
                <div class="opcja__wartosc" aria-live="polite">
                  {z.format(u[klucz])}
                </div>
                <button type="button" class="okragly" aria-label={`${z.nazwa}: zwiększ`} disabled={u[klucz] >= z.max} onClick={() => zmien({ [klucz]: krok(klucz, u[klucz], 1) })}>
                  <Ikona nazwa="plus" kolor="var(--cz-icon)" />
                </button>
              </div>
            );
          })}
          <div class="opcja opcja--pion">
            <div class="opcja__nazwa">Wielkość liter</div>
            <Segmenty wartosc={u.wielkie} opcje={[[false, 'Zwykłe'], [true, 'WIELKIE']]} onZmiana={(wielkie) => zmien({ wielkie })} />
          </div>
          <div class="opcja opcja--pion">
            <div class="opcja__nazwa">Wyświetlanie</div>
            <Segmenty wartosc={u.kolory} opcje={[[true, 'Sylaby w kolorach'], [false, 'Zwykły tekst']]} onZmiana={(kolory) => zmien({ kolory })} />
          </div>
        </div>

        <h2 class="etykieta">Moje teksty</h2>
        <button type="button" class="przycisk" onClick={onWklej}>
          <Ikona nazwa="schowek" grubosc={2} />
          Wklej tekst ze schowka
        </button>
        <div class="lista" style={{ marginTop: '14px' }}>
          {teksty.map((t) => (
            <div key={t.id} class="wiersz">
              <Ikona nazwa="ksiazka" kolor="var(--cz-muted)" grubosc={2} />
              <span class="wiersz__tytul">{t.tytul}</span>
              <button type="button" class="okragly okragly--przezroczysty" aria-label={`Zmień tytuł: ${t.tytul}`} onClick={() => ustawDoZmiany({ tekst: t, tytul: t.tytul })}>
                <Ikona nazwa="olowek" kolor="var(--cz-icon)" grubosc={2} />
              </button>
              <button type="button" class="okragly okragly--przezroczysty" aria-label={`Usuń tekst: ${t.tytul}`} onClick={() => ustawDoUsuniecia(t)}>
                <Ikona nazwa="kosz" kolor="var(--cz-danger)" grubosc={2} />
              </button>
            </div>
          ))}
        </div>

        <p class="stopka">
          Wersja danych {wersjaDanych} · silnik {wersjaSilnika}
          <br />
          Czcionka Lexend (SIL Open Font License).
        </p>
      </div>

      {doZmiany && (
        <div class="zaslona" onClick={() => ustawDoZmiany(null)}>
          <div class="karta dialog" role="dialog" aria-modal="true" aria-labelledby="tytul-tytul" onClick={(e) => e.stopPropagation()}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (doZmiany.tytul.trim()) onZmienTytul(doZmiany.tekst, doZmiany.tytul.trim());
              ustawDoZmiany(null);
            }}
          >
            <h2 id="tytul-tytul">Zmień tytuł</h2>
            <input
              class="pole"
              aria-label="Tytuł"
              value={doZmiany.tytul}
              onInput={(e) => ustawDoZmiany({ ...doZmiany, tytul: e.currentTarget.value })}
            />
            <div class="akcje">
              <button type="button" class="przycisk przycisk--drugi" onClick={() => ustawDoZmiany(null)}>
                Anuluj
              </button>
              <button type="submit" class="przycisk" disabled={!doZmiany.tytul.trim()}>
                Zapisz
              </button>
            </div>
          </form>
          </div>
        </div>
      )}

      {doUsuniecia && (
        <div class="zaslona" onClick={() => ustawDoUsuniecia(null)}>
          <div class="karta dialog" role="alertdialog" aria-modal="true" aria-labelledby="usun-tytul" onClick={(e) => e.stopPropagation()}>
            <h2 id="usun-tytul">Usunąć tekst?</h2>
            <p>„{doUsuniecia.tytul}”</p>
            <p>Tego nie da się cofnąć.</p>
            <div class="akcje">
              <button type="button" class="przycisk przycisk--drugi" onClick={() => ustawDoUsuniecia(null)}>
                Anuluj
              </button>
              <button
                type="button"
                class="przycisk przycisk--usun"
                onClick={() => {
                  onUsun(doUsuniecia);
                  ustawDoUsuniecia(null);
                }}
              >
                Usuń
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
