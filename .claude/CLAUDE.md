# CLAUDE.md

Wskazówki dla Claude Code pracującego w tym repozytorium.

## Projekt

Czytanko — offline'owa aplikacja na Androida do nauki czytania sylabowego.
Źródła prawdy: `docs/product/prd.md` (co i po co) oraz
`docs/specs/mechanizm-sylabizacji.md` (jak działa podział na sylaby).
Indeks: `docs/README.md`.

## Zasady pracy (ADR-0001)

- **Najpierw specyfikacja, potem kod.** Nie implementuj zachowania, którego
  nie opisuje dokument w `docs/`. Jeśli czegoś brakuje — zaproponuj zmianę
  dokumentu, zanim napiszesz kod.
- **Nie zgaduj przy niejasnościach.** Dopisz pytanie do
  `docs/open-questions.md` (kolejny numer `Q-NN`) i zapytaj użytkownika.
- **Testy z przykładów.** Każdy przykład podziału ze specyfikacji jest
  przypadkiem testowym. Zestaw wzorcowy jest źródłem prawdy o poprawnym
  podziale; zmiana silnika nie może psuć zweryfikowanych słów.
- **Decyzje techniczne** zapisuj jako ADR w `docs/decisions/`
  (`NNNN-krotki-tytul.md`, format jak w ADR-0001).
- W commitach i kodzie odwołuj się do sekcji specyfikacji lub `Q-NN`,
  których dotyczy zmiana.

## Konwencje

- **PRD po angielsku:** `docs/product/prd.md` jest źródłem prawdy (EN),
  `docs/product/prd-pl.md` to jego tłumaczenie. Zmiany najpierw w EN,
  tłumaczenie PL aktualizuj w tym samym commicie.
- Pozostała dokumentacja i komunikaty dla użytkownika: po polsku.
- **Tytuły commitów i pull requestów: po angielsku** (repo jest publiczne,
  historia jest widoczna na profilu). Commity z adresem
  `adamwaliszewski@users.noreply.github.com`, nigdy z prywatnego e-maila. Nazwy plików:
  małe litery, ASCII, z myślnikami.
- Pliki tekstowe w UTF-8 z końcami linii LF.
