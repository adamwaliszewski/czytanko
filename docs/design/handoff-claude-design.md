---
title: Handoff dla Claude Design – interfejs aplikacji Czytanko
status: ready
version: 1.0
updated: 2026-11-13
sources: ../product/prd.md (v0.7), ../specs/mechanizm-sylabizacji.md (v0.9)
---

# Handoff: interfejs aplikacji Czytanko

## 1. Kontekst

Czytanko to darmowa aplikacja na Androida (telefony i tablety), która pomaga
dzieciom przejść od czytania prostych zdań do płynnego czytania. Dzieli tekst
na sylaby i koloruje je naprzemiennie na czerwono i niebiesko, a tekst
wyświetla stronami, jak czytnik e-booków.

- **Kto czyta:** dziecko, które zna litery i zaczyna czytać zdania. Często
  wodzi palcem po tekście.
- **Kto obsługuje:** rodzic. Wkleja teksty, zmienia ustawienia, wybiera, co
  dziecko czyta.
- **Jak działa:** w pełni offline, bez kont, bez reklam, bez analityki.

## 2. Zasady projektowe

1. **Skrajny minimalizm.** Na ekranie czytania jest tylko tekst i trzy
   przyciski. Bez ilustracji, animacji (poza pierścieniem postępu), dźwięków,
   nagród i grywalizacji.
2. **Odporność na dziecko.** Dotknięcie tekstu nie robi nic: bez podświetleń,
   zaznaczania, słowników ani menu. Każda akcja wymaga przytrzymania
   przycisku.
3. **Spokój dla oczu.** Matowe, złamane białe albo kremowe tło, bez odblasków
   i jaskrawych kolorów interfejsu.
4. **Tekst jest najważniejszy.** Interfejs nie może konkurować kolorem ani
   kontrastem z sylabami.

## 3. Ekrany do zaprojektowania

### 3.1 Ekran startowy

- Sekcja **„Czytanki”**: 10 wbudowanych tekstów, w ustalonej kolejności.
- Sekcja **„Moje teksty”**: teksty wklejone przez rodzica, od najnowszego.
  Tytuł to domyślnie pierwsze ok. 5 słów tekstu.
- Stan pusty „Moich tekstów” (rodzic jeszcze nic nie wkleił).
- Przycisk ustawień (przytrzymanie 2 s).
- Wybór tekstu: zwykłe dotknięcie (to ekran dla rodzica i dziecka; wybór
  tekstu nic nie psuje).

### 3.2 Ekran czytania (najważniejszy)

- Strona tekstu, bez przewijania.
- Przyciski: **poprzednia strona**, **następna strona** (przytrzymanie 0,5 s),
  **ustawienia** (przytrzymanie 2 s). Potrzebny też sposób powrotu do ekranu
  startowego — zaproponuj, z tym samym zabezpieczeniem przytrzymaniem.
- **Pierścień postępu przytrzymania**: wypełnia się wokół przycisku, cofa się
  po puszczeniu przed czasem. Średnica zewnętrzna **co najmniej 88 dp**
  (ok. 14 mm), żeby był widoczny spod palca dziecka. Przyciski muszą być na
  tyle daleko od krawędzi ekranu, żeby pierścień nie był ucięty.
- Stany: pierwsza strona (brak „poprzedniej”), ostatnia strona (brak
  „następnej”) — zaproponuj, jak to pokazać.

### 3.3 Ustawienia (dla rodzica)

| ustawienie | zakres | krok | domyślnie |
|---|---|---|---|
| rozmiar liter | 20–64 sp | 2 sp | 36 sp |
| odstęp między liniami | 1,2–2,5× | 0,1 | 1,8× |
| odstęp między wyrazami (ponad spację) | +0–+1,5 em | 0,1 em | +0,5 em |
| odstęp między literami | +0–+0,3 em | 0,02 em | +0,05 em |
| wielkość liter | zwykłe / WIELKIE | – | zwykłe |
| tryb wyświetlania | sylaby w kolorach / zwykły tekst | – | sylaby w kolorach |

- **Podgląd na żywo** fragmentu tekstu przy zmianie ustawień (propozycja do
  oceny).
- **Zarządzanie tekstami**: wklej tekst ze schowka, zmień tytuł, usuń tekst
  (z potwierdzeniem). Tylko tutaj — dziecko nie ma do tego dostępu.

### 3.4 Wklejanie tekstu

- Podgląd wklejonego tekstu, pole tytułu wypełnione pierwszymi słowami,
  zapisz / anuluj.

## 4. Reguły wyświetlania tekstu (wymagania, nie do zmiany)

- **Czcionka: Lexend** (SIL OFL), bezszeryfowa, jednakowa grubość kreski.
- **Kolorowanie ciągłe:** kolory zmieniają się sylaba po sylabie przez cały
  tekst, a nie od nowa w każdym słowie. Liczone od początku tekstu, więc
  pierwsza sylaba strony może być niebieska.
- **Słowa bez samogłoski** („w”, „z”) są kolorowane jak jedna sylaba.
- **Bez koloru** (kolor zwykłego tekstu): interpunkcja, liczby, skróty
  i akronimy („np.”, „PKP”). Nie liczą się w naprzemienności.
- **Granica sylaby jest widoczna tylko przez zmianę koloru**, bez odstępów
  i znaków wewnątrz słowa.
- **Tryb „zwykły tekst”:** jak w książce, bez kolorów i bez podziału.
- **Tryb WIELKIE:** cały tekst wielkimi literami, podział i kolory bez zmian.
- **Słowo nigdy nie przechodzi do następnej linii w środku.** Wyjątek: słowo
  dłuższe niż cała linia jest przenoszone na granicy sylaby.
- Akapity są zachowane.
- Orientacja pionowa i pozioma; telefon i tablet.

## 5. Tekst przykładowy do makiet

Podział zgodny z silnikiem aplikacji. Oznaczenia: **R** czerwony,
**B** niebieski, **–** bez koloru.

```
A    la   ma   ko   ta   .    Kot  pi   je   mle  ko   z    mis  ki   .
R    B    R    B    R    –    B    R    B    R    B    R    B    R    –

Po   tem  ko   tek  i    dzie na   dy   wan  i    za   sy   pia  .
B    R    B    R    B    R    B    R    B    R    B    R    B    –
```

Czyli: „Ala ma kota. Kot pije mleko z miski. Potem kotek idzie na dywan
i zasypia.” Do makiety długiego tekstu można powielić akapity.

## 6. Do zaprojektowania przez Ciebie

1. **Paleta kolorów**: tło, tekst, sylaba czerwona, sylaba niebieska, kolory
   interfejsu. Kryteria akceptacji:
   - każdy kolor tekstu ma kontrast **≥ 4,5:1** do tła (WCAG AA),
   - obie sylaby mają zbliżony kontrast z tłem (żaden kolor nie dominuje),
   - para czerwony–niebieski jest rozróżnialna przy protanopii
     i deuteranopii (pokaż symulację).
2. **Ikony** przycisków (proste, bez tekstu, zrozumiałe dla dziecka).
3. **Układ przycisków** na ekranie czytania w pionie i w poziomie, na
   telefonie i tablecie — z uwzględnieniem pierścienia 88 dp i tego, że
   dziecko trzyma urządzenie oburącz albo kładzie je na stole.
4. **Marginesy strony** i ich zależność od rozmiaru liter.

## 7. Oczekiwane rezultaty

- Makiety ekranów z §3 dla: telefon pionowo, telefon poziomo, tablet poziomo.
- Stany: pierścień w trakcie przytrzymania, pierwsza/ostatnia strona, pusta
  lista „Moich tekstów”, potwierdzenie usunięcia.
- Ekran czytania w obu trybach (kolory / zwykły tekst) i obu wielkościach
  liter, przy rozmiarze minimalnym, domyślnym i maksymalnym.
- **Tokeny projektowe jako zmienne CSS** (kolory, odstępy, promienie,
  rozmiary przycisków). Aplikacja jest budowana w HTML/CSS i uruchamiana
  w WebView (Capacitor), więc tokeny trafią bezpośrednio do kodu.
- Krótkie uzasadnienie decyzji z §6.

## 8. Poza zakresem

Profile użytkowników, statystyki, ręczna korekta podziału przez rodzica,
wybór kolorów sylab przez rodzica, tryb ciemny, ekran powitalny
i onboarding, ilustracje w czytankach.
