---
title: PRD – Aplikacja do nauki czytania sylabowego
status: draft
version: 0.10
updated: 2026-11-13
---

# Product Requirements Document (PRD) – Aplikacja do nauki czytania sylabowego

## 1. Cel produktu

Stworzenie darmowej, minimalistycznej aplikacji na urządzenia z systemem Android, która wspiera dzieci w przejściu do płynnego czytania poprzez automatyczny podział tekstu na sylaby. Aplikacja ma dostarczać spersonalizowane, wolne od rozpraszaczy środowisko czytelnicze.

## 2. Grupa docelowa

Rodzice dzieci, które opanowały już podstawy i przeszły do etapu budowania zdań oraz czytania prostych tekstów (czytanek), ale potrzebują wsparcia w postaci podziału na sylaby.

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
*   **Dystrybucja:** Plik instalacyjny .APK (wczesna dystrybucja wśród znajomych).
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
