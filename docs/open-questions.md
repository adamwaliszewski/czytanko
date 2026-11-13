---
title: Otwarte pytania i niespójności specyfikacji
status: living document
updated: 2026-11-13
---

# Otwarte pytania i niespójności

Rejestr wyników przeglądu [PRD](product/prd.md) i specyfikacji
[Mechanizm sylabizacji](specs/mechanizm-sylabizacji.md). Każde pytanie ma
identyfikator, żeby można było się do niego odwołać w decyzjach (ADR),
commitach i kodzie.

**Zasada:** pytanie oznaczone jako **blokujące** musi zostać rozstrzygnięte,
zanim zacznie się praca nad częścią, której dotyczy. Rozstrzygnięcie trafia
do odpowiedniego dokumentu (PRD, specyfikacji albo ADR), a tutaj zostaje
tylko odnośnik i status.

Statusy: `otwarte` · `propozycja` · `rozstrzygnięte (→ link)`

---

## A. Architektura i zakres (blokujące dla planu technicznego)

### Q-01 · Android (PRD) a „Wersja HTML” i „Wersja Python” (spec §6) — blokujące

PRD opisuje aplikację na Androida dystrybuowaną jako APK. Specyfikacja
mechanizmu opisuje wersję HTML (IndexedDB) i wersję Python (pliki JSON),
ale nie wspomina o Androidzie.

Proponowana interpretacja: §5–§7 specyfikacji opisują **narzędzie
deweloperskie do kuracji bazy wyjątków**, a nie aplikację dla dziecka.
Do rozstrzygnięcia:

- technologia aplikacji (np. natywny Kotlin, aplikacja webowa w WebView/TWA,
  framework wieloplatformowy),
- czy silnik reguł istnieje w jednej implementacji współdzielonej przez
  aplikację i narzędzie, czy w kilku (np. Python + Kotlin). Przy kilku
  implementacjach potrzebny jest wspólny zestaw wzorcowy uruchamiany
  na każdej z nich, inaczej wyniki się rozjadą.

Status: `rozstrzygnięte` → [ADR-0002](decisions/0002-stos-technologiczny.md):
jeden silnik w TypeScript, aplikacja w Capacitor, narzędzie do kuracji w HTML,
skrypty w Node; wersja Python odpada.

### Q-02 · Kim jest „użytkownik” w pierwszeństwie wyjątków (spec §3) — blokujące

Spec §3 daje najwyższy priorytet „słowu poprawionemu przez użytkownika”,
a PRD §7 wyklucza ręczną korektę podziału przez rodzica.

Propozycja: „użytkownik” = autor/kurator bazy na etapie dewelopmentu.
W aplikacji baza jest tylko do odczytu.

Status: `rozstrzygnięte` → [specyfikacja §3](specs/mechanizm-sylabizacji.md#3-wyjątki-jako-drzewo-prefiksów):
„użytkownik” to wyłącznie autor bazy w narzędziu do kuracji.

### Q-03 · Słownik w PRD a drzewo prefiksów w specyfikacji

PRD §5 mówi o „bazie kilku tysięcy najczęstszych słów”. Specyfikacja
opisuje inny model: wzorce prefiksowe (`po|dziel*`) plus pełne słowa.

Propozycja: w sprawach mechanizmu specyfikacja jest nadrzędna; PRD §5
należy zaktualizować, żeby się do niej odwoływał.

Status: `rozstrzygnięte` → [PRD §5](product/prd.md#5-architektura-i-silnik-działanie-offline):
PRD opisuje teraz bazę wyjątków (pełne słowa + wzorce prefiksowe) i odsyła do specyfikacji.

### Q-04 · Format bazy w APK i wersjonowanie

Spec §5 wspomina „wersję reguł”, a PRD §7 mówi, że aktualizacja bazy
wymaga nowego APK. Nie określono, jak baza trafia do aplikacji (plik
w zasobach? wygenerowany kod?), jak jest wersjonowana i jak powiązać wersję
bazy z wersją silnika.

Status: `rozstrzygnięte` → [ADR-0003](decisions/0003-dane-i-paczka-w-apk.md):
źródła JSON w `data/`, build składa jedną paczkę z wersją danych i silnika, wersje widoczne w ustawieniach.

---

## B. Mechanizm sylabizacji

### Q-05 · Konwencja podziału zbitek: która obowiązuje w aplikacji? — blokujące dla silnika

Spec §2.4 przewiduje parametr konwencji („mat-ka” albo „ma-tka”), ale nie
mówi, która jest domyślna. PRD nie przewiduje takiego ustawienia dla rodzica.

Do rozstrzygnięcia:

- konwencja domyślna (propozycja: szkolna, stała w v1),
- **dokładna definicja** każdej strategii dla zbitek 2, 3 i więcej spółgłosek,
  z przykładami (np. „siostra”: sios-tra czy sio-stra; „gwiazdka”;
  „zmarszczka”), bo bez niej nie da się napisać testów.

Status: `rozstrzygnięte` → [specyfikacja §2.5](specs/mechanizm-sylabizacji.md#2-silnik-reguł):
konwencja szkolna, stała, bez ustawienia w aplikacji; algorytm i przykłady
w specyfikacji. Wynikło z tego nowe pytanie Q-19.

### Q-06 · Połączenia „au” i „eu” — jaki podział domyślny?

Spec §4 tylko obniża pewność. Nie wiadomo, co silnik ma zwrócić:
„au-to” czy „a-u-to”, „na-u-ka” czy „nau-ka”, „Eu-ro-pa” czy „E-u-ro-pa”.

Status: `rozstrzygnięte` → [specyfikacja §2.6](specs/mechanizm-sylabizacji.md#2-silnik-reguł):
domyślnie jedna sylaba, reguła dla końcówki „-eum”, wyjątki startowe dla
przedrostków.

### Q-07 · Słowa bez samogłoski i jednoliterowe

Przyimki „w”, „z” nie mają jądra. Spec §5.3 każe ostrzegać, gdy sylaba nie ma
dokładnie jednego jądra. Potrzebna reguła: czy taki wyraz jest jedną
jednostką bez sylaby, i jak go traktuje kolorowanie (zob. Q-13).

Status: `rozstrzygnięte` → [specyfikacja §2.7](specs/mechanizm-sylabizacji.md#2-silnik-reguł):
słowo bez samogłoski to jedna sylaba bez jądra, kolorowana jak słowo jednosylabowe.

### Q-08 · Tokenizacja: przypadki brzegowe

Spec §1 nie określa zachowania dla:

- wyrazów z łącznikiem („biało-czerwony”) — czy łącznik jest granicą sylaby,
  i jak wizualnie odróżnić go od podziału na sylaby,
- skrótów i akronimów („np.”, „PKP”, „XXI”),
- liczb z przyrostkami („5-latek”), apostrofów, wyrazów obcych.

Status: częściowo rozstrzygnięte → [specyfikacja §1](specs/mechanizm-sylabizacji.md#1-ścieżka-przetwarzania):
typy tokenów, wyrazy z łącznikiem, akronimy, skróty z kropką, liczby.
Wyrazy obce obsługuje niska pewność (§4). Otwarte: apostrofy („Mc'Donald”,
„Kennedy'ego”), rzadkie w tekstach dla dzieci — do rozstrzygnięcia przy
rundzie startowej.

### Q-09 · Pewność: skala i próg

Spec §4 wymienia źródła niskiej pewności, ale nie podaje skali (0–1? poziomy
dyskretne?), wartości dla poszczególnych przypadków ani progu, od którego
słowo trafia do kolejki.

Status: `rozstrzygnięte` → [specyfikacja §4](specs/mechanizm-sylabizacji.md#4-pewność-i-kolejka):
skala 0–1, wagi startowe dla każdego powodu, próg 0,8, kody powodów;
wagi do kalibracji w rundzie startowej.

### Q-10 · Kryterium akceptacji jakości

PRD §3: „Poprawność każdej reguły musi zostać dokładnie sprawdzona”.
Potrzebne mierzalne kryterium, np.: 100% zgodności na zestawie wzorcowym,
minimalny rozmiar zestawu wzorcowego, 100% zgodności na słowach z 10
wbudowanych czytanek.

Status: `rozstrzygnięte` → [specyfikacja §8](specs/mechanizm-sylabizacji.md#8-kryteria-akceptacji-jakości-v10):
100% zestawu wzorcowego w CI, słowa z czytanek i 3000 najczęstszych słów
zweryfikowane, próba 200 losowych słów ≥ 97%.

### Q-19 · Jakość tabeli dozwolonych nagłosów

Tabela budowana automatycznie z listy słów (spec §2.4) może złapać zbitki
z wyrazów obcych, skrótów albo błędów (np. „ps” z „psalm” jest w porządku,
ale „dk” czy „pk” z przypadkowego wpisu zepsułyby „gwiazd-ka” i „lamp-ka”).
Przy konwencji szkolnej każdy nadmiarowy nagłos bezpośrednio zmienia podział.

Do ustalenia: minimalna liczba różnych słów, od których zbitka musi się
zaczynać; czy tabela przechodzi ręczny przegląd i jest wersjonowana w `data/`.

Status: `rozstrzygnięte` → [specyfikacja §2.4](specs/mechanizm-sylabizacji.md#2-silnik-reguł):
dwa niezależne źródła (propozycja Claude Opus + zliczenie z listy słów, próg 3),
rozbieżności rozstrzyga autor bazy, tabela wersjonowana w `data/`.

---

## C. Interfejs (PRD §4)

### Q-11 · Czas przytrzymania przycisków

„Przytrzymanie przez chwilę” — potrzebna konkretna wartość (osobno dla
nawigacji i dla ustawień?) oraz informacja, czy postęp przytrzymania jest
pokazywany (np. wypełniający się pierścień).

Status: `rozstrzygnięte` → [PRD §4](product/prd.md#4-personalizacja-i-wygląd-uiux):
strony 0,5 s, ustawienia 2 s; pierścień postępu o średnicy ≥ 88 dp, widoczny spod palca.

### Q-12 · Zakresy i trwałość ustawień typografii

Brak wartości domyślnych, minimalnych, maksymalnych i kroku dla rozmiaru
czcionki i odstępów. Nie powiedziano też, czy ustawienia są zapamiętywane
między uruchomieniami (zakładam, że tak — PRD §7 mówi o „globalnych
ustawieniach”).

Status: `rozstrzygnięte` → [PRD §4](product/prd.md#4-personalizacja-i-wygląd-uiux):
tabela zakresów i wartości domyślnych, ustawienia zapisywane lokalnie.
Przy okazji zmieniony tryb bez kolorowania: to zwykły tekst bez podziału
na sylaby, a nie podział odstępem.

### Q-13 · Naprzemienne kolorowanie: od nowa w każdym słowie czy ciągle?

Czy każde słowo zaczyna się od koloru czerwonego, czy naprzemienność ciągnie
się przez cały tekst? Jak liczą się słowa jednosylabowe i bez jądra (Q-07)?
Potrzebne też dokładne wartości kolorów (kontrast na kremowym tle, czytelność
przy zaburzeniach widzenia barw).

Status: częściowo rozstrzygnięte → [PRD §4](product/prd.md#4-personalizacja-i-wygląd-uiux):
naprzemienność ciągła przez cały tekst, liczona od jego początku.
Wartości kolorów (tło, tekst, sylaby): **czekają na projekt graficzny.**
Proponowane kryteria do sprawdzenia projektu: każdy kolor tekstu
z kontrastem ≥ 4,5:1 do tła (WCAG AA), oba kolory sylab o zbliżonym
kontraście, para rozróżnialna przy protanopii i deuteranopii.

### Q-14 · Stronicowanie

Do ustalenia: czy słowo może zostać przeniesione do następnej linii w środku
(propozycja: nigdy), co się dzieje z podziałem na strony po zmianie ustawień,
czy obsługiwana jest zmiana orientacji ekranu.

Status: `rozstrzygnięte` → [PRD §4](product/prd.md#4-personalizacja-i-wygląd-uiux):
słowa nie są dzielone między liniami (poza dłuższymi niż linia), po przeliczeniu
stron pozycja zostaje zachowana, obie orientacje ekranu.

### Q-15 · Czcionka

PRD wymaga czcionki bezszeryfowej o jednakowej grubości. Dla dzieci uczących
się czytać zwykle wybiera się kroje z jednopiętrowymi „a” i „g” (np. Andika,
licencja SIL OFL). Do wyboru konkretny krój z licencją pozwalającą dołączyć go
do APK.

Status: `rozstrzygnięte` → [PRD §4](product/prd.md#4-personalizacja-i-wygląd-uiux):
Lexend (SIL OFL). Świadomie wybrany mimo dwupiętrowego „a”.

### Q-16 · Zarządzanie zapisanymi tekstami

PRD §3 mówi o zapisywaniu wklejonych tekstów. Nie określono: tytułu
(wpisywany czy z pierwszych słów), usuwania, limitu, kolejności na liście,
odróżnienia od 10 wbudowanych czytanek.

Status: `rozstrzygnięte` → [PRD §3](product/prd.md#3-główne-funkcjonalności):
tytuł z pierwszych słów (do zmiany), wklejanie i usuwanie w ustawieniach,
bez limitu, ekran startowy z dwiema sekcjami.

---

## D. Dane i licencje (spec §7)

### Q-17 · Licencje źródeł danych

Do sprawdzenia przed użyciem:

- źródło listy ~50 tys. najczęstszych słów i jej licencja,
- licencja wzorców dzielenia wyrazów z LibreOffice (`hyph_pl_PL`).

Wzorce służą tylko jako sygnał ostrzegawczy przy kuracji, ale trzeba
potwierdzić, czy dane od nich pochodne (np. lista słów do przeglądu) mogą
trafić do repozytorium i APK.

Status: `rozstrzygnięte` → [`data/ZRODLA.md`](../data/ZRODLA.md), [specyfikacja §7](specs/mechanizm-sylabizacji.md#7-runda-startowa-jednorazowo):
- lista słów: **FrequencyWords `pl_50k`**, CC BY-SA 4.0 (licencja potwierdzona
  w README repozytorium). Dane wyprowadzone wydajemy na CC BY-SA 4.0 ze
  wskazaniem źródła. KWJP odrzucone: strona projektu niedostępna, licencji nie
  dało się potwierdzić.
- wzorce LibreOffice `hyph_pl_PL`: GNU LGPL; używane tylko lokalnie.

### Q-18 · Format i miejsce czytanek

Gdzie i w jakim formacie przechowywane są wbudowane czytanki (tekst, tytuł,
poziom trudności, kolejność), i czy ich słowa są obowiązkowo w zestawie
wzorcowym (zob. Q-10).

Status: `rozstrzygnięte` → [ADR-0003](decisions/0003-dane-i-paczka-w-apk.md):
pliki Markdown w `data/czytanki/` z nagłówkiem (tytuł, kolejność, poziom 1–3).
