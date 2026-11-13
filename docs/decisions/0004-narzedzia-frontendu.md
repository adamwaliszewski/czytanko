# ADR-0004: Narzędzia: npm workspaces, Vite, Preact, Vitest

- **Status:** zaakceptowana
- **Data:** 2026-11-13
- **Uzupełnia:** [ADR-0002](0002-stos-technologiczny.md)

## Kontekst

ADR-0002 wybrał TypeScript i Capacitor, ale zostawił konkretne narzędzia do
planu implementacji. Aplikacja ma kilka prostych ekranów, działa offline
i musi mieć mało zależności, bo jest utrzymywana przez jedną osobę.

## Decyzja

| obszar | wybór | powód |
|---|---|---|
| monorepo | npm workspaces | wbudowane w npm, bez dodatkowych narzędzi |
| język | TypeScript w trybie `strict` | silnik i aplikacja z jednym systemem typów |
| testy | Vitest | szybki, natywny dla TS i Vite |
| bundler | Vite | prosty build statycznej aplikacji do WebView |
| UI | Preact | 4 kB, komponenty JSX bez ciężaru Reacta |
| czcionka | `@fontsource/lexend` | Lexend (SIL OFL) dołączony lokalnie, w tym `latin-ext` z polskimi znakami |
| pamięć | `localStorage` | ustawienia i teksty to kilka kB; WebView Capacitora zachowuje je między uruchomieniami |
| Android | Capacitor 6 | opakowanie aplikacji webowej w APK (ADR-0002) |

Skrypty w `tools/` są pisane w TypeScript i uruchamiane przez `tsx`, więc
korzystają bezpośrednio ze źródeł silnika, bez osobnej kompilacji.

## Konsekwencje

- Jeden `npm install` w katalogu głównym instaluje wszystko.
- Silnik (`packages/engine`) nie zależy od żadnej biblioteki.
- Budowanie APK wymaga Android SDK; do tego czasu aplikację można uruchomić
  w przeglądarce (`npm run dev`).
