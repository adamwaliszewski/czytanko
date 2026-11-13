/** Ikony z projektu C1 (obrys, viewBox 24×24). */
import type { JSX } from 'preact';

const sciezki = {
  dom: <path d="M4 10.8 12 4.5l8 6.3V19a1 1 0 0 1-1 1h-4.2v-5.2H9.2V20H5a1 1 0 0 1-1-1z" />,
  ustawienia: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2.3M12 18.2v2.3M3.5 12h2.3M18.2 12h2.3M6 6l1.6 1.6M16.4 16.4 18 18M6 18l1.6-1.6M16.4 7.6 18 6" />
    </>
  ),
  dalej: (
    <>
      <path d="M5 12h13" />
      <path d="M12.5 6l6 6-6 6" />
    </>
  ),
  wstecz: (
    <>
      <path d="M19 12H6" />
      <path d="M11.5 6 5.5 12l6 6" />
    </>
  ),
  minus: <path d="M6 12h12" />,
  plus: <path d="M6 12h12M12 6v12" />,
  schowek: (
    <>
      <rect x="6" y="4.5" width="12" height="16" rx="2" />
      <path d="M9.5 4.5h5v2.5h-5z" />
      <path d="M9 11h6M9 14.5h6" />
    </>
  ),
  ksiazka: (
    <>
      <path d="M4 5.5c3-1 5.5-.6 8 1 2.5-1.6 5-2 8-1V19c-3-1-5.5-.6-8 1-2.5-1.6-5-2-8-1z" />
      <path d="M12 6.5V20" />
    </>
  ),
  olowek: (
    <>
      <path d="M4 20h4L19 9l-4-4L4 16z" />
      <path d="M13.5 6.5l4 4" />
    </>
  ),
  kosz: (
    <>
      <path d="M4.5 7h15" />
      <path d="M9.5 7V4.8h5V7" />
      <path d="M6.5 7l1 12.2a1 1 0 0 0 1 .8h7a1 1 0 0 0 1-.8l1-12.2" />
    </>
  ),
} satisfies Record<string, JSX.Element>;

export type NazwaIkony = keyof typeof sciezki;

export function Ikona({ nazwa, kolor = 'currentColor', rozmiar = 22, grubosc = 2.2 }: {
  nazwa: NazwaIkony;
  kolor?: string;
  rozmiar?: number;
  grubosc?: number;
}) {
  return (
    <svg
      width={rozmiar}
      height={rozmiar}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke={kolor}
      stroke-width={grubosc}
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      {sciezki[nazwa]}
    </svg>
  );
}

/** Same ścieżki, do osadzenia w większym SVG (krążek przycisku). */
export const sciezkaIkony = (nazwa: NazwaIkony) => sciezki[nazwa];
