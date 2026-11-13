---
title: Plan implementacji v1.0
status: in progress
updated: 2026-11-13
---

# Plan implementacji v1.0

Każdy etap kończy się działającym, przetestowanym przyrostem. Kolumna
„źródło” wskazuje dokument, z którego wynika zachowanie; kod i testy
odwołują się do tych samych sekcji.

## Etap 1 · Silnik sylabizacji (`packages/engine`) — ✅ gotowe

| # | zadanie | źródło |
|---|---|---|
| 1.1 | Grafemy i dwuznaki, jądra, zmiękczające „i” | spec §2.1–2.3 |
| 1.2 | Zbitki spółgłosek: konwencja szkolna z tabelą nagłosów | spec §2.4–2.5 |
| 1.3 | „au” / „eu”, końcówka „-eum” | spec §2.6 |
| 1.4 | Słowa bez samogłoski | spec §2.7 |
| 1.5 | Wyjątki: pełne słowa i wzorce prefiksowe, pierwszeństwo | spec §3 |
| 1.6 | Pewność: kody powodów, wagi, próg | spec §4 |
| 1.7 | Tokenizacja tekstu: słowa, liczby, interpunkcja, skróty, akronimy, łącznik; odtwarzanie wielkości liter | spec §1 |
| 1.8 | Ciągłe kolorowanie sylab | PRD §4 |

Testy: każdy przykład ze specyfikacji + zestaw wzorcowy z `data/wzorcowe.json`.

## Etap 2 · Dane i build danych (`data/`, `tools/`) — ✅ gotowe (czytanki: 1 przykładowa z 10)

| # | zadanie | źródło |
|---|---|---|
| 2.1 | `wyjatki.json`, `skroty.json`, `pewnosc.json`, `wzorcowe.json` | ADR-0003 |
| 2.2 | Czytanki w `data/czytanki/*.md` (przykład; 10 docelowych pisze autor) | ADR-0003, PRD §3 |
| 2.3 | `tools/build-data`: walidacja, 100% zestawu wzorcowego, słowa z czytanek w zestawie, paczka z wersjami | ADR-0003, spec §8 |

## Etap 3 · Aplikacja dla dziecka (`apps/reader`) — ✅ gotowe, sprawdzone w przeglądarce

| # | zadanie | źródło |
|---|---|---|
| 3.1 | Tokeny C1, Lexend lokalnie, zabezpieczenia „child-proof” | projekt C1, PRD §4 |
| 3.2 | Przycisk z przytrzymaniem i pierścieniem | PRD §4, Q-11 |
| 3.3 | Ekran czytania: stronicowanie, krawędzie stron, kropki, zachowanie pozycji, orientacje | PRD §4, Q-14 |
| 3.4 | Ekran startowy: czytanki, moje teksty, stan pusty | PRD §3, Q-16 |
| 3.5 | Ustawienia: podgląd, liczniki, przełączniki, zapis | PRD §4, Q-12 |
| 3.6 | Teksty: wklejanie, zmiana tytułu, usuwanie z potwierdzeniem | PRD §3, Q-16 |
| 3.7 | Wersje danych i silnika, źródła danych w ustawieniach | ADR-0003, `data/ZRODLA.md` |

## Etap 4 · Android i CI — ✅ APK (debug) budowany w CI; niesprawdzony jeszcze na urządzeniu

| # | zadanie | źródło |
|---|---|---|
| 4.1 | Konfiguracja Capacitor | ADR-0002 |
| 4.2 | GitHub Actions: testy, build danych, build APK | ADR-0003 |

## Etap 5 · Runda startowa i jakość — 🟡 w toku

| # | zadanie | źródło | stan |
|---|---|---|---|
| 5.1 | `tools/runda-startowa.ts`: silnik na `pl_50k`, porównanie z LibreOffice (Liang), kolejka, próba kontrolna | spec §7, §8 | ✅ [raport](../raporty/runda-startowa.md) |
| 5.2 | Słowa 6 czytanek w zestawie wzorcowym | spec §8 pkt 2 | ✅ przegląd AI, do zatwierdzenia przez autora |
| 5.3 | Reguły dla grup błędów z próby | spec §2, §3 | ✅ -cja i zwarta + l/ł; ⏳ przedrostki (decyzja autora) |
| 5.4 | 3000 najczęstszych słów zweryfikowanych | spec §8 pkt 3 | ⏳ |
| 5.5 | Próba kontrolna ≥ 97% (ręcznie) | spec §8 pkt 4 | ⏳ wstępnie ok. 94% |

## Poza v1.0 (osobny plan)

- Narzędzie do kuracji (`apps/curator`) i runda uczenia z AI (spec §5).
