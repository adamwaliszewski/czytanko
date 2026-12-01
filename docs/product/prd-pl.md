---
title: PRD – Aplikacja do nauki czytania sylabowego
status: draft
version: 0.11
updated: 2026-12-01
translation-of: prd.md
---

# Product Requirements Document (PRD) – Aplikacja do nauki czytania sylabowego

> To tłumaczenie. Źródłem prawdy jest wersja angielska [prd.md](prd.md). Zmiany wprowadzamy najpierw tam, a tłumaczenie aktualizujemy w tej samej zmianie.

## 1. Problem i cel

### Problem

Litery czytane osobno brzmią inaczej niż te same litery w sylabie. Dziecko widzi „z” i mówi „zet”, a w słowie „zebra” brzmi to zupełnie inaczej. Część dzieci, którym czytanie nie idzie łatwo, czyta „zet-e-by-ry-a” i nie potrafi połączyć tych dźwięków w słowo, które ma sens. Dlatego dla części dzieci lepiej sprawdza się nauka czytania sylabami (metoda krakowska Jagody Cieszyńskiej): dziecko czyta całe sylaby, a nie pojedyncze litery.

Nakładają się tu dwa problemy:

1. **Elementarze do czytania sylabowego są dla wielu dzieci nudne.** Teksty i słowa często nie dotyczą tego, co dane dziecko interesuje, więc go nie wciągają.
2. **Wciągające teksty nie są podzielone na sylaby.** Historii, którą dziecko chciałoby przeczytać, nie ma w układzie sylabowym.

Rodzice mogą przygotować takie teksty ręcznie, ale ręczna praca (dzielenie, kolorowanie, formatowanie) zajmuje **do 2 minut na zdanie**. Wydruk wymaga drukarki, i to kolorowej, a papier nie pozwala zmienić wielkości tekstu, interlinii ani odstępów między słowami. Nie znaleźliśmy aplikacji, która dawałaby to wszystko i odciążała rodziców z ręcznej pracy.

### Cel

Pozwolić rodzicowi wkleić dowolny tekst, który interesuje dziecko, i w kilka sekund dostać spokojną stronę do czytania, podzieloną na sylaby i dopasowaną do dziecka. Produkt realizuje dwa cele naraz:

- **motywacja:** dziecko czyta więcej, bo treść go interesuje;
- **umiejętność:** dziecko czyta płynniej, bo sylaby pomagają łączyć głoski w słowa.

Aplikacja jest darmowa, minimalistyczna, na Androida. Działa w pełni offline, bez AI i bez internetu, i jest bezpieczna w rękach dziecka: nic nie uruchamia się ani nie otwiera przypadkiem. Dziecko może wodzić palcem po tekście, nie ma reklam, nic nie mruga ani się nie rusza, nic nie przebodźcowuje, więc dziecko może skupić się na tekście.

## 2. Grupa docelowa

- **Dzieci w wieku 6–8 lat**, które znają litery, ale mają trudność z łączeniem ich w słowa. To użytkownicy końcowi, którzy czytają w aplikacji.
- **Ich rodzice.** Instalują aplikację, wklejają teksty i dopasowują ustawienia.
- Poza zakresem: terapeuci i nauczyciele jako osobna grupa użytkowników oraz jakakolwiek diagnoza. Aplikacja wspiera naukę czytania; nie jest narzędziem medycznym ani diagnostycznym.

## 3. Główne funkcjonalności

*   **Przetwarzanie tekstu własnego:** Możliwość wklejenia dowolnego tekstu ze schowka systemowego (zrezygnowano z bezpośredniego wgrywania plików np. Word).
*   **Zapisywanie tekstów:** Wklejone teksty zapisują się w pamięci urządzenia (lokalnym magazynie aplikacji), aby można było do nich wrócić bez ponownego wklejania.
    *   Tytuł tekstu to domyślnie jego pierwsze ok. 5 słów; rodzic może go zmienić przy wklejaniu.
    *   Wklejanie i usuwanie tekstów jest dostępne tylko w menu ustawień (chronionym przytrzymaniem 2 s), więc dziecko nie może niczego usunąć.
    *   Liczba zapisanych tekstów nie jest ograniczona.
*   **Ekran startowy:** dwie sekcje: „Czytanki” (10 wbudowanych, w ustalonej kolejności) i „Moje teksty” (od najnowszego).
*   **Otwieranie tekstu:** Tekst zawsze otwiera się od pierwszej strony (aplikacja nie zapamiętuje miejsca, w którym dziecko skończyło).
*   **Wbudowana baza treści:** Aplikacja zawiera gotowy zestaw 10 czytanek o zróżnicowanym poziomie trudności i tematyce. Autorem wszystkich czytanek jest właściciel produktu. Format plików: [ADR-0003](../decisions/0003-dane-i-paczka-w-apk.md).
*   **Podział na sylaby:** Automatyczne dzielenie wklejonego lub wybranego tekstu na sylaby, zgodnie z zasadami języka polskiego. Poprawność każdej reguły musi zostać dokładnie sprawdzona na etapie implementacji. Szczegóły: osobny dokument [„Mechanizm sylabizacji”](../specs/mechanizm-sylabizacji.md).

## 4. Personalizacja i wygląd (UI/UX)

*   **Styl wizualny i interfejs:**
    *   Ultraniskoprofilowy, czysty i skrajnie minimalistyczny interfejs.
    *   Tło: Neutralne, matowe (np. złamany biały lub kremowy), zapobiegające odblaskom.
    *   Czcionka: Czysta, bezszeryfowa, o jednakowej grubości.
        *   Krój: **Lexend** (licencja SIL OFL, dołączony do APK). Przed implementacją sprawdzić obsługę wszystkich polskich znaków we wszystkich używanych odmianach.
*   **Personalizacja typografii (Ustawienia):**
    *   Dostosowanie rozmiaru czcionki.
    *   Dostosowanie odstępów między liniami.
    *   Dostosowanie odstępów między wyrazami.
    *   Dostosowanie odstępów między literami.
    *   Zakresy i wartości domyślne (wartości startowe, do korekty po pierwszych testach z dziećmi):

        | ustawienie | zakres | krok | domyślnie |
        |---|---|---|---|
        | rozmiar liter | 20–64 sp | 2 sp | 36 sp |
        | odstęp między liniami | 1,2–2,5× | 0,1 | 1,8× |
        | odstęp między wyrazami (ponad zwykłą spację) | +0–+1,5 em | 0,1 em | +0,5 em |
        | odstęp między literami | +0–+0,3 em | 0,02 em | +0,05 em |
        | wielkość liter | zwykłe / WIELKIE | – | zwykłe |
        | tryb wyświetlania | sylaby w kolorach / zwykły tekst | – | sylaby w kolorach |

    *   Ustawienia są zapisywane lokalnie na urządzeniu i obowiązują dla wszystkich tekstów.
    *   Dwa tryby wielkości liter:
        *   wielkie litery: „ALA MA KOTA. KOT PIJE MLEKO.”
        *   zwykłe litery: „Ala ma kota. Kot pije mleko.”
    *   Dwa tryby wyświetlania: naprzemienne kolorowanie sylab (czerwony/niebieski, kolory stałe) lub zwykły tekst bez podziału na sylaby, jak w książce (bez kolorów i bez odstępów wewnątrz słów).
        *   Kolory zmieniają się sylaba po sylabie przez cały tekst, bez zaczynania od nowa w każdym słowie („[ko][tek] [pi][je]”: czerwony, niebieski, czerwony, niebieski).
        *   Naprzemienność liczona jest od początku tekstu, więc nie zależy od podziału na strony: zmiana rozmiaru czcionki nie zmienia kolorów sylab.
        *   Słowo bez samogłoski („w”, „z”) jest kolorowane jak jedna sylaba i liczy się w naprzemienności.
        *   Interpunkcja i liczby nie są kolorowane i nie liczą się w naprzemienności.
*   **Nawigacja i czytanie (Child-proof UX):**
    *   Brak ciągłego przewijania (continuous scroll). Zmiana treści odbywa się całymi stronami (model znany z czytników np. Kindle).
    *   Stronicowanie:
        *   Słowo nigdy nie jest dzielone między liniami ani stronami. Jedyny wyjątek: słowo dłuższe niż cała linia (duże litery na telefonie) jest przenoszone na granicy sylaby.
        *   Akapity z wklejonego tekstu są zachowane.
        *   Słowo jednoliterowe (np. „w”, „z”, „i”, „a”, „o”, „u”) nie zostaje samo na końcu linii: przechodzi do następnej linii razem z następnym słowem (zasada polskiej typografii).
        *   Po zmianie ustawień albo obróceniu ekranu tekst dzieli się na strony od nowa i otwiera się strona, na której jest pierwsze słowo strony czytanej wcześniej. To pozycja tylko w trakcie czytania; po zamknięciu tekst i tak otwiera się od początku (§3).
        *   Obsługiwana jest orientacja pionowa i pozioma.
    *   Nawigacja stronami za pomocą wyraźnych przycisków, aktywowanych przytrzymaniem przez chwilę (zabezpieczenie przed przypadkowym wciśnięciem przez dziecko).
    *   Możliwość swobodnego wodzenia palcem po ekranie i dotykania słów bez wywoływania jakichkolwiek akcji (brak podświetleń, słowników popup itp.).
    *   Wejście do menu ustawień wymaga przytrzymania przycisku przez chwilę.
    *   Powrót z ekranu czytania do ekranu startowego: osobny przycisk, przytrzymanie 2 s (jak ustawienia).
    *   Na pierwszej stronie zamiast przycisku „wstecz”, a na ostatniej zamiast „dalej” zostaje mała kropka; nic się nie przesuwa.
    *   Postęp czytania pokazują krawędzie stron wystające spod kartki (z lewej przeczytane, z prawej pozostałe), bez liczb i pasków.
    *   Projekt graficzny: [kierunek C1 „Papier”](../design/projekt-c1.md).
    *   Czasy przytrzymania: zmiana strony **0,5 s**, wejście do ustawień **2 s**.
    *   Postęp przytrzymania pokazuje wypełniający się pierścień wokół przycisku. Pierścień musi być widoczny spod palca: jego średnica zewnętrzna to co najmniej 88 dp (ok. 14 mm, więcej niż opuszek palca dziecka), a przyciski są tak oddalone od krawędzi ekranu, żeby pierścień nie był ucięty.
    *   Puszczenie przycisku przed czasem albo zsunięcie z niego palca anuluje akcję, a pierścień się cofa. Bez dźwięku i wibracji.

## 5. Architektura i silnik (Działanie Offline)

*   Aplikacja działa całkowicie w trybie offline (brak połączeń z API/AI w czasie rzeczywistym).
*   **Hybrydowy silnik sylabizacji:**
    1.  **Lokalna baza wyjątków:** wymuszone podziały pełnych słów i wzorce prefiksowe obejmujące wszystkie formy odmiany (np. `pod|ziem*`), przygotowane na etapie dewelopmentu przez autora z pomocą AI i sprawdzane na zestawie wzorcowym. Przeszukiwana w pierwszej kolejności. Szczegóły: [specyfikacja §3](../specs/mechanizm-sylabizacji.md#3-wyjątki-jako-drzewo-prefiksów).
    2.  **Algorytm regułowy:** Dla słów i części słów, których nie obejmuje baza wyjątków, aplikacja stosuje zasady podziału na sylaby zgodne z zasadami języka polskiego.

## 6. Platforma i dystrybucja

*   **Platforma:** System Android.
*   **Responsywność:** Pełne dostosowanie do działania na tabletach oraz smartfonach.
*   **Dystrybucja:** zob. etapy wdrożenia w §8 (zaczynamy od pliku .APK dla znajomych).
*   **Model biznesowy:** 100% darmowa.

## 7. Świadome wykluczenia i luki w koncepcji (v1.0)

*   Brak analityki użytkowania i popularności czytanek.
*   Brak profili użytkowników (każde dziecko zaczyna z tymi samymi, globalnymi ustawieniami).
*   Brak możliwości wgrywania plików (np. .doc, .pdf).
*   Brak zapamiętywania miejsca czytania (tekst zawsze otwiera się od początku).
*   Brak ręcznej korekty podziału słów przez rodzica (jakość zapewniają słownik i algorytm).
*   Brak wyboru kolorów sylab (stałe: czerwony/niebieski).
*   Ryzyko błędnego podziału bardzo nietypowych słów przez algorytm (jeśli nie znajdą się w predefiniowanej bazie).
*   Brak możliwości aktualizacji bazy słów bez wypuszczenia nowej wersji aplikacji (pliku APK).

## 8. Miary sukcesu i wdrożenie

### Główny sygnał sukcesu

**Dzieci wracają do aplikacji dzień po dniu** (stickiness). Obejmuje oba cele: dziecko wraca, bo treść je wciąga (motywacja), a regularne czytanie buduje płynność (umiejętność).

Ponieważ v1 nie ma analityki (§7), sygnał zbieramy od rodziców w trakcie testów opisanych niżej, np. w ile dni tygodnia dziecko czytało w aplikacji i czy samo o nią prosiło.

- **Cel:** w 2. tygodniu testu zamkniętego dziecko czyta w aplikacji **co najmniej 4 dni z 7** w **co najmniej 8 z 12 rodzin**. Drugi tydzień, bo pierwszy zawyża efekt nowości. Rodzice zaznaczają codziennie w prostej kratce „czytało / nie czytało”.

### Sygnały pomocnicze

- **Wysiłek rodzica:** przygotowanie tekstu to kilka sekund wklejania zamiast do 2 minut ręcznej pracy na zdanie.
- **Płynność:** obserwacja rodziców, czy dziecku łatwiej łączyć sylaby w słowa. W v1 jakościowo.

### Wdrożenie

1. **Testy domowe:** we własnej rodzinie autora, żeby dostroić ustawienia domyślne (§4) i silnik.
2. **Test zamknięty:** 12 rodzin-ochotników zrekrutowanych z grupy rodziców na Facebooku (wymóg Google Play dla testu zamkniętego). Tu mierzymy sygnał stickiness.
3. **Publikacja:** darmowa aplikacja w Google Play, dostępna dla każdego.
