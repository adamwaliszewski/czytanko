# ADR-0001: Proces oparty na specyfikacji, dokumentacja w repozytorium

- **Status:** zaakceptowana
- **Data:** 2026-11-13

## Kontekst

Projekt zaczyna się od dwóch dokumentów: PRD i specyfikacji mechanizmu
sylabizacji. Kluczowa część produktu (poprawny podział na sylaby) ma wiele
przypadków brzegowych, a PRD wymaga, żeby poprawność każdej reguły była
dokładnie sprawdzona. Kod pisany z pomocą AI bez wiążącej specyfikacji łatwo
„dryfuje” — działa na oko, ale nikt nie wie, jakie zachowanie jest poprawne.

## Decyzja

1. **Dokumentacja jest częścią repozytorium** (`docs/`) i przechodzi przez
   ten sam przegląd i historię zmian co kod.
2. **Kolejność pracy:** PRD → specyfikacja → decyzje architektoniczne (ADR)
   → plan i zadania → implementacja. Kod powstaje dopiero dla zachowania,
   które jest opisane w zaakceptowanej specyfikacji.
3. **Niejasności nie są rozstrzygane w kodzie.** Trafiają do
   [`docs/open-questions.md`](../open-questions.md), a decyzja wraca do
   specyfikacji albo ADR.
4. **Testy wynikają ze specyfikacji.** Przykłady z dokumentów (np. „o-ko”,
   „pod-ziem-ny”, „po-dzie-lić”) stają się przypadkami testowymi; zestaw
   wzorcowy jest jedynym źródłem prawdy o poprawnym podziale.
5. **Istotne decyzje techniczne** zapisujemy jako kolejne ADR
   (`NNNN-krotki-tytul.md`). ADR się nie edytuje po akceptacji — zastępuje
   się go nowym.

## Konsekwencje

- Wolniejszy start, ale każda zmiana zachowania ma uzasadnienie w dokumencie.
- Zmiana wymagań oznacza najpierw zmianę dokumentu, potem kodu.
- Agent AI pracujący w repozytorium dostaje te same reguły w `CLAUDE.md`.
