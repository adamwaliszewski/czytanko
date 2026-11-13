# Czytanko

Darmowa aplikacja na Androida, która pomaga dzieciom przejść do płynnego
czytania. Dzieli tekst na sylaby (opcjonalnie kolorując je naprzemiennie)
i wyświetla go stronami w spokojnym, pozbawionym rozpraszaczy interfejsie.
Działa w pełni offline.

> *A free, offline Android reading app for Polish children: it splits text
> into syllables and presents it page by page in a distraction-free layout.*

## Stan projektu

Faza specyfikacji — kodu jeszcze nie ma. Projekt jest prowadzony według
zasady „najpierw specyfikacja, potem kod”
([ADR-0001](docs/decisions/0001-proces-spec-driven.md)).

## Dokumentacja

- [PRD](docs/product/prd.md) — cel, grupa docelowa, funkcje, wykluczenia
- [Mechanizm sylabizacji](docs/specs/mechanizm-sylabizacji.md) — silnik reguł,
  wyjątki jako drzewo prefiksów, runda uczenia z AI
- [Otwarte pytania](docs/open-questions.md) — co trzeba rozstrzygnąć przed
  implementacją
- [Indeks dokumentacji](docs/README.md)
