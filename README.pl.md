# Czytanko

*English version (main): [README.md](README.md)*

Darmowa aplikacja na Androida, która pomaga dzieciom przejść do płynnego
czytania. Dzieli tekst na sylaby (opcjonalnie kolorując je naprzemiennie)
i wyświetla go stronami w spokojnym, pozbawionym rozpraszaczy interfejsie.
Działa w pełni offline.

> *A free, offline Android reading app for Polish children: it splits text
> into syllables and presents it page by page in a distraction-free layout.*

## Stan projektu

Specyfikacja zaakceptowana w przeglądzie, implementacja w toku
([plan](docs/plan/plan-implementacji.md)). Projekt jest prowadzony według
zasady „najpierw specyfikacja, potem kod”
([ADR-0001](docs/decisions/0001-proces-spec-driven.md)).

```
packages/engine   silnik sylabizacji (TypeScript, bez zależności)
apps/reader       aplikacja dla dziecka (Preact + Vite → Capacitor/APK)
tools/            build danych z walidacją zestawu wzorcowego
data/             tabela nagłosów, wyjątki, zestaw wzorcowy, czytanki
docs/             PRD, specyfikacja, decyzje (ADR), projekt, plan
```

## Uruchomienie

```bash
npm install
```

```bash
npm test
```

```bash
npm run dev
```

`npm run dev` buduje paczkę danych (przerywa się, jeśli silnik nie zgadza się
z zestawem wzorcowym) i uruchamia aplikację w przeglądarce. APK buduje CI
(`.github/workflows/ci.yml`).

## Dokumentacja

- [PRD](docs/product/prd.md) (EN) · [PL](docs/product/prd-pl.md) — problem, cel, grupa docelowa, funkcje, wykluczenia, miary sukcesu
- [Mechanizm sylabizacji](docs/specs/mechanizm-sylabizacji.md) — silnik reguł,
  wyjątki jako drzewo prefiksów, runda uczenia z AI
- [Otwarte pytania](docs/open-questions.md) — co trzeba rozstrzygnąć przed
  implementacją
- [Indeks dokumentacji](docs/README.md)
