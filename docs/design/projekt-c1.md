---
title: Projekt graficzny – kierunek C1 „Papier”
status: accepted
updated: 2026-11-13
source: artboards/ (eksport z kanwy Claude Design, strona „C1 – wszystkie ekrany”)
---

# Projekt graficzny: kierunek C1 „Papier”

Projekt powstał w Claude Design na podstawie
[handoffu](handoff-claude-design.md). Z trzech wariantów (A, B, C) wybrany
został kierunek C, dopracowany jako **C1 „Papier”**. Ten dokument zbiera
decyzje, które implementacja musi odwzorować; makiety są w folderze
[artboards/](artboards/).

## Tokeny

Pełna lista: [`tokens-c1.css`](tokens-c1.css) (kopia z projektu).

| token | wartość | kontrast do kartki |
|---|---|---|
| tło za kartką | `#EAE1CF` | – |
| kartka | `#FCF9F2` | – |
| tekst, interpunkcja, liczby | `#2A2723` | 14,1:1 |
| sylaba czerwona | `#B83A1E` | 5,45:1 |
| sylaba niebieska | `#1F62B8` | 5,71:1 |
| podpisy UI | `#6B5F4E` | 5,9:1 |
| „Usuń” | `#8A3420` | – |

Rozstrzyga to Q-13.

## Ekran czytania

- Tekst na jaśniejszej „kartce” z zaokrąglonymi rogami (26 px).
- **Postęp bez liczb:** spod kartki wystają cienkie krawędzie kolejnych stron —
  z prawej pozostałe, z lewej przeczytane (do 4 krawędzi z każdej strony).
- Przyciski to papierowe krążki (68 px) z miękkim cieniem. Pierścień
  przytrzymania (92 px, kreska 5 px, ciepły brąz `#7A6A52`) pojawia się
  dopiero przy przytrzymaniu.
- **Rozmieszczenie:**
  - telefon pionowo: dom (lewy górny róg) i ustawienia (prawy górny),
    wstecz / dalej na dole;
  - telefon poziomo i tablet: wstecz / dalej po bokach kartki, na wysokości
    kciuków; dom i ustawienia w górnych rogach.
- Dom i ustawienia: 2 s, jaśniejsza ikona (`#8E8170`). Wstecz / dalej: 0,5 s.
- Pierwsza / ostatnia strona: zamiast przycisku mała kropka (`#CDBFA6`).
- **Marginesy kartki** rosną z rozmiarem liter: poziomo
  `clamp(14px, 0,45 × rozmiar + 6px, 36px)`, pionowo `max(18px, 0,6 × rozmiar)`.
- Słowo dłuższe niż linia (64 sp na telefonie) przechodzi na granicy sylaby,
  bez łącznika.

## Ekran startowy

- Nagłówek „Czytanko” i przycisk ustawień (ten sam krążek, 2 s).
- „Czytanki”: karty-książeczki z numerem i tytułem; na telefonie karuzela
  przewijana w poziomie, na tablecie siatka.
- „Moje teksty”: lista od najnowszego, tytuł = pierwsze słowa.
- Stan pusty: „Nie ma jeszcze własnych tekstów” z instrukcją dla rodzica.
- Wybór tekstu zwykłym dotknięciem.

## Ustawienia (strefa rodzica)

- Po wejściu wszystko działa zwykłym dotknięciem; powrót strzałką.
- Podgląd na żywo na górze (na telefonie przyklejony przy przewijaniu)
  i „Przywróć domyślne”.
- Liczniki −/+ z krokiem z tabeli PRD §4 (zamiast suwaków), dwa
  przełączniki segmentowe: wielkość liter, wyświetlanie.
- „Moje teksty”: „Wklej tekst ze schowka”, lista z „Zmień tytuł” i „Usuń”.
- Usuwanie zawsze z potwierdzeniem („Usunąć tekst? … Tego nie da się
  cofnąć.”).

## Wklejanie tekstu

- Tytuł wypełniony pierwszymi słowami, podpowiedź „Możesz go zmienić”.
- Podgląd tekstu od razu podzielonego na sylaby.
- Anuluj / Zapisz zawsze na dole.

## Decyzje odłożone

- Tytuły czytanek zapisane sylabami (wariant w projekcie „do rozważenia”):
  w v1 tytuły zwykłe.
