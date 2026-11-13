/**
 * Wyświetlanie tekstu w sylabach (PRD §4): kolory sylab, interpunkcja, liczby
 * i skróty w kolorze tekstu; tryb zwykłego tekstu; tryb WIELKICH liter.
 */
import type { Token } from '@czytanko/engine';
import { Fragment, type ComponentChildren } from 'preact';
import type { Grupa } from '../stronicowanie.js';

export interface Wyglad {
  kolory: boolean;
  wielkie: boolean;
}

const zapis = (t: string, w: Wyglad) => (w.wielkie ? t.toLocaleUpperCase('pl') : t);

function TokenWidok({ token, wyglad }: { token: Token; wyglad: Wyglad }) {
  if (token.typ !== 'slowo') return <>{zapis(token.tekst, wyglad)}</>;
  if (!wyglad.kolory) return <>{zapis(token.tekst, wyglad)}</>;
  const czesci: ComponentChildren[] = [];
  token.sylaby.forEach((s, i) => {
    if (i > 0) czesci.push(<wbr key={`w${i}`} />);
    czesci.push(
      <span key={i} class={s.kolor === 0 ? 's0' : 's1'}>
        {zapis(s.tekst, wyglad)}
      </span>,
    );
  });
  return <>{czesci}</>;
}

export function GrupaWidok({ grupa, wyglad, indeks }: { grupa: Grupa; wyglad: Wyglad; indeks?: number }) {
  return (
    <span class="grupa" data-grupa={indeks}>
      {grupa.tokeny.map((t, i) => (
        <TokenWidok key={i} token={t} wyglad={wyglad} />
      ))}
    </span>
  );
}

/** Grupy ułożone w akapity; `od` to indeks pierwszej grupy (do pomiaru). */
export function Akapity({ grupy, wyglad, od = 0 }: { grupy: readonly Grupa[]; wyglad: Wyglad; od?: number }) {
  const akapity: { akapit: number; elementy: { grupa: Grupa; indeks: number }[] }[] = [];
  grupy.forEach((grupa, i) => {
    const ostatni = akapity[akapity.length - 1];
    if (ostatni && ostatni.akapit === grupa.akapit) ostatni.elementy.push({ grupa, indeks: od + i });
    else akapity.push({ akapit: grupa.akapit, elementy: [{ grupa, indeks: od + i }] });
  });
  return (
    <>
      {akapity.map((a) => (
        <p key={`${a.akapit}-${a.elementy[0]?.indeks}`}>
          {a.elementy.map(({ grupa, indeks }, i) => (
            <Fragment key={indeks}>
              {i > 0 && ' '}
              <GrupaWidok grupa={grupa} wyglad={wyglad} indeks={indeks} />
            </Fragment>
          ))}
        </p>
      ))}
    </>
  );
}
