---
title: Mechanizm sylabizacji – specyfikacja
status: draft
version: 0.15
updated: 2026-11-13
parent: ../product/prd.md
---

# Mechanizm sylabizacji – specyfikacja

## 1. Ścieżka przetwarzania

Każde słowo przechodzi przez te same kroki:

**tokenizacja → normalizacja → wyjątki → silnik reguł → ocena pewności → wynik**

- **Tokenizacja** oddziela słowa od interpunkcji i liczb. Każdy token ma jeden z typów:
    - **słowo** – ciąg liter; przechodzi dalsze kroki i jest dzielone na sylaby,
    - **liczba** – ciąg cyfr,
    - **interpunkcja** – w tym łącznik,
    - **skrót** – akronim albo skrót z kropką; nie jest dzielony.

    **Akapity:** każdy podział wiersza w tekście zaczyna nowy akapit; puste wiersze są pomijane.

    Liczby, interpunkcja i skróty są wyświetlane bez koloru i nie liczą się w naprzemienności (PRD §4).

    Szczegółowe reguły (Q-08):
    - **Wyraz z łącznikiem** („biało-czerwony”, „5-latek”) to kilka tokenów: części są dzielone osobno, łącznik jest interpunkcją. Cały wyraz razem z łącznikiem nie jest rozdzielany między liniami.
    - **Akronim**: co najmniej 2 litery, wszystkie wielkie („PKP”, „USA”, „XXI”). Nie dotyczy tekstu, który w oryginale jest w całości pisany wielkimi literami: tam takie słowa są zwykłymi słowami.
    - **Skrót z kropką**: słowo z listy znanych skrótów (`data/`, np. „np.”, „itd.”, „ul.”) bezpośrednio przed kropką. Kropka należy do skrótu.

    | tekst | tokeny |
    |---|---|
    | biało-czerwony | [bia-ło] [-] [czer-wo-ny] |
    | 5-latek | [5] [-] [la-tek] |
    | Jedziemy PKP. | [Je-dzie-my] [PKP] [.] |
    | np. kot | [np.] [kot] |
    | JEDZIEMY PKP. (cały tekst wielkimi) | [JE-DZIE-MY] [PKP] [.] – „PKP” jest słowem bez samogłoski (§2.7) |
- **Normalizacja** zamienia litery na małe, a program zapamiętuje oryginalną wielkość liter, żeby ją potem odtworzyć.
- Najpierw sprawdzane są **wyjątki**. Jeśli żaden nie pasuje, słowo dzieli **silnik reguł**.

## 2. Silnik reguł

1. **Grafemy.** Program łączy dwuznaki w jedną jednostkę: ch, cz, dz, dź, dż, rz, sz.
2. **Jądra sylab.** Jądrem jest każda samogłoska: a ą e ę i o ó u y.
3. **„i” przed samogłoską.**
    - Po s, c, z, n, dz zawsze tylko zmiękcza (sie, cia, dzia), więc nie tworzy osobnej sylaby. Tu reguła jest pewna.
    - Po innych spółgłoskach zwykle też zmiękcza (bia-ły, kie-dy). W słowach obcych bywa jednak osobną sylabą (kli-ent, di-e-ta). Takie słowo program dzieli według reguły i dostaje niską pewność.
4. **Zbitki spółgłosek między jądrami.**
    - Brak spółgłoski: podział między samogłoskami.
    - Jedna spółgłoska: idzie do następnej sylaby (o-ko).
    - Dwie lub więcej: decyduje tabela dozwolonych nagłosów (`data/naglosy.json`). Tabela powstaje z dwóch niezależnych źródeł (Q-19):
        1. **Propozycja Claude Opus**: model wypisuje nagłosy na podstawie wiedzy o języku, każdy z przykładowym słowem, oraz listę nagłosów świadomie odrzuconych z uzasadnieniem (np. marginalne „łk” z „łkać”). Polecenie jest zapisane w repozytorium (`tools/prompts/naglosy.md`), a w pliku tabeli zapisany jest model i data, żeby wynik dało się odtworzyć.
        2. **Zliczenie z listy słów** (§7): zbitki, od których zaczynają się co najmniej 3 różne słowa.

        Nagłos z obu źródeł trafia do tabeli. Rozbieżności (tylko w jednym źródle albo nagłos z listy słów, który Opus odrzucił) rozstrzyga ręcznie autor bazy. Tabela jest wersjonowana w `data/`, a każda jej zmiana jest sprawdzana na zestawie wzorcowym, tak jak nowa reguła (§5.3).
    - Jaką strategię wybrać przy zbitkach, ustala parametr konwencji. Przykład różnicy: szkolne „mat-ka” wobec fonetycznego „ma-tka”.
5. **Konwencja szkolna** (jedyna w v1, stała, bez ustawienia w aplikacji). Dla zbitki spółgłosek C₁…Cₙ (n ≥ 2, liczonych w grafemach) między dwoma jądrami:
    1. Sprawdź kolejno k = 1, 2, …, n−1.
    2. Jeśli C₍ₖ₊₁₎…Cₙ jest dozwolonym nagłosem, granica sylaby wypada po Cₖ. Koniec.
    3. Pojedyncza spółgłoska zawsze jest dozwolonym nagłosem, więc dla k = n−1 granica zawsze się znajdzie.
    4. **Pary nierozdzielne.** Granica nie może wypaść wewnątrz pary:
        - spółgłoska zwarta (p, b, t, d, k, g) + „r”, „rz”, „l” albo „ł” (o-gród, pa-trzy, na-gle, mo-gła),
        - „c”, „s” albo „z” + „j” (for-ma-cja, mi-sja, o-ka-zji).

       Przy zbitce dwóch spółgłosek cała para przechodzi do następnej sylaby, przy dłuższej zbitce granica przesuwa się w lewo przed parę (Q-05; para zwarta + r po przeglądzie projektu, pozostałe po rundzie startowej). Granice przedrostków przed taką parą obsługują wyjątki (`roz|j*`, `bez|j*`: roz-jazd).

    Spółgłoska ze zmiękczającym „i” (np. „ni”, „si”, „bi” przed samogłoską) liczy się jako jeden grafem. W tabeli nagłosów „si”, „ci”, „zi”, „ni”, „dzi” zapisuje się jako ś, ć, ź, ń, dź („gniazdo” → „gń”), a po innych spółgłoskach „i” się pomija („zbiór” → „zb”).

    Przy zbitce dwóch spółgłosek tabela nie ma znaczenia: już dla k = 1 reszta to jedna spółgłoska, więc granica zawsze wypada w środku (mat-ka), chyba że to para zwarta + r (pkt 4). Tabela rozstrzyga dopiero zbitki trzech i więcej spółgłosek.

    Przykłady (wchodzą do zestawu wzorcowego):

    | słowo | podział | uzasadnienie |
    |---|---|---|
    | matka | mat-ka | „k” – dozwolony |
    | okno | ok-no | „n” – dozwolony |
    | piłka | pił-ka | „k” – dozwolony |
    | siostra | sios-tra | „tr” – dozwolony |
    | lampka | lamp-ka | „pk” – niedozwolony, „k” – dozwolony |
    | jabłko | jabł-ko | „łk” – odrzucony przy przeglądzie („łkać” jest marginalny) |
    | gwiazdka | gwiazd-ka | „dk” – niedozwolony |
    | zmarszczka | zmarszcz-ka | „szczk”, „czk” – niedozwolone |
    | końce | koń-ce | „c” – dozwolony |
    | ogród | o-gród | para „gr” (pkt 4) |
    | patrzy | pa-trzy | para „trz” (pkt 4) |
    | dobry | do-bry | para „br” (pkt 4) |
    | wiadro | wia-dro | para „dr” (pkt 4) |
    | kompromis | kom-pro-mis | „pr” – dozwolony, para nienaruszona |
    | nagle | na-gle | para „gl” (pkt 4) |
    | mogła | mo-gła | para „gł” (pkt 4) |
    | formacja | for-ma-cja | para „cj” (pkt 4) |
    | okazji | o-ka-zji | para „zj” (pkt 4) |
    | rozjazd | roz-jazd | wyjątek `roz\|j*` |

    Identyfikator konwencji (`szkolna`) jest zapisywany w bazie wyjątków i w paczce eksportu (§5), żeby w przyszłości dało się dodać inną konwencję bez mieszania danych.
6. **Połączenia „au” i „eu”.** Wyjątek od pkt 2: domyślnie „au” i „eu” tworzą jedno jądro (jedną sylabę). Decyzja dostaje niską pewność (§4), więc nowe przypadki trafiają do kolejki.
    - **Końcówka „-eum”**: jeśli słowo kończy się na „eum”, „e” i „u” są osobnymi jądrami (mu-ze-um, li-ce-um). To reguła silnika, bo wyjątki z §3 działają tylko od początku słowa.
    - **Granica przedrostka**: obsługują ją wyjątki z §3. Wpisy startowe: `na|u*`, `za|u*`, `prze|u*`, `nie|u*` (to ostatnie dodane przy implementacji: bez niego „nieudany” dałby „nieu-da-ny”).

    | słowo | podział | źródło |
    |---|---|---|
    | auto | au-to | reguła |
    | Europa | Eu-ro-pa | reguła |
    | laur | laur | reguła |
    | muzeum | mu-ze-um | reguła „-eum” |
    | liceum | li-ce-um | reguła „-eum” |
    | nauka | na-u-ka | wyjątek `na\|u*` |
    | zauważyć | za-u-wa-żyć | wyjątek `za\|u*` |
    | nieudany | nie-u-da-ny | wyjątek `nie\|u*` |
7. **Słowa bez samogłoski** („w”, „z”, „pst”): całe słowo jest jedną sylabą bez jądra. Nie jest dzielone i jest wyświetlane jak słowo jednosylabowe (PRD §4).

## 3. Wyjątki jako drzewo prefiksów

To jest najważniejszy element. Wyjątek nie zapisuje całego gotowego słowa, tylko wymuszone granice na początku słowa. Resztę silnik dzieli normalnie, więc jeden wpis obejmuje wszystkie formy odmiany:

```
pod|ziem*   → pod-ziem-ny, pod-zie-mia
po|dziel*   → po-dzie-lić, po-dzie-lo-ny
ro|zum*     → ro-zum, ro-zu-mieć
mar|zn*     → mar-znąć
```

W „podziemny” i „podzielić” są te same litery, a podział jest inny. Bez takiego wpisu silnik nie ma szans tego rozróżnić. Znak `|` przy okazji rozbija dwuznak, gdy trzeba (d|z, r|z).

Gdy pasuje kilka wpisów, program ustala pierwszeństwo tak:

1. pełne słowo poprawione przez użytkownika,
2. pełne słowo poprawione przez AI,
3. najdłuższy pasujący wzorzec (przy remisie wygrywa użytkownik),
4. silnik reguł.

„Użytkownik” oznacza tu autora bazy, który pracuje w narzędziu do kuracji. Rodzic i dziecko nie zmieniają bazy: w aplikacji jest ona tylko do odczytu (PRD §7).

## 4. Pewność i kolejka

Pewność to liczba z przedziału 0–1. Pewność całego słowa to najniższa pewność spośród decyzji, które przy nim zapadły. Decyzja bez żadnego powodu z tabeli ma pewność 1,0. Każde słowo ma też listę kodów powodów, żeby narzędzie do kuracji mogło pokazać, dlaczego trafiło do kolejki.

Niską pewność dają:

| kod | powód | waga startowa |
|---|---|---|
| `I_PO_SPOLGLOSCE` | „i” przed samogłoską po spółgłosce innej niż s, c, z, n, dz | 0,5 |
| `PRZEDROSTEK_DZ_RZ` | możliwa granica przedrostka przy dz, rz albo dż | 0,5 |
| `ZBITKA_3` | zbitka trzech lub więcej spółgłosek | 0,6 |
| `AU_EU` | połączenia au i eu (§2.6) | 0,6 |
| `RZADKIE_SLOWO` | słowo spoza listy częstych słów | 0,7 |
| `WIELKA_LITERA` | wielka litera w środku zdania | 0,7 |

Granice wymuszone przez wyjątek (§3) mają pewność 1,0, jeśli wpis pochodzi od użytkownika, a 0,9, jeśli od AI. Przy wzorcu prefiksowym resztę słowa dzieli silnik i jej decyzje oceniane są normalnie.

Wagi i próg są zapisane w pliku konfiguracyjnym w `data/` (wersjonowanym razem z regułami) i można je zmienić w narzędziu do kuracji. Wartości startowe zostaną skalibrowane w rundzie startowej (§7). Próg domyślny: **0,8**, czyli na start do kolejki trafia każde słowo z co najmniej jednym powodem. Kolejka jest posortowana rosnąco według pewności, a przy równej pewności malejąco według liczby wystąpień.

Słowa poniżej progu pewności trafiają do kolejki razem ze zdaniem, w którym wystąpiły, i liczbą wystąpień.

## 5. Runda uczenia z AI

1. **Eksport.** Program przygotowuje paczkę JSON: konwencję, wersję reguł, kolejkę i gotowe polecenie dla AI. Wszystko trafia do schowka.
2. **Odpowiedź AI.** AI odpowiada w ściśle określonym formacie:

    ```json
    {"slowa":[{"w":"klient","s":"kli-ent"}],
     "reguly":[{"wzorzec":"po|dziel*",
       "przyklady":["podzielić"],
       "kontrprzyklady":[]}]}
    ```

3. **Walidacja przy imporcie:**
    - Po usunięciu myślników musi zostać identyczne słowo, więc AI nie może zmienić żadnej litery.
    - Każda sylaba musi mieć dokładnie jedno jądro. W przeciwnym razie program pokazuje ostrzeżenie. Wyjątek: słowo bez samogłoski (§2.7) jest jedną sylabą bez jądra.
    - Każda nowa reguła jest sprawdzana na całym zestawie wzorcowym (wszystkich zweryfikowanych słowach). Program pokazuje raport typu „zmienia 140 słów, psuje 0 zweryfikowanych” i dopiero wtedy decydujesz, czy ją przyjąć.
    - Jeśli propozycja AI kłóci się z Twoją poprawką, wygrywa Twoja, a program pokazuje różnicę.
4. **Zapis zmian.** Każdy import to osobny, numerowany zestaw zmian, który można wycofać.

Opcjonalny tryb API korzysta z dokładnie tego samego formatu. Uruchamia się tylko przyciskiem, nigdy sam.

## 6. Przechowywanie

- **Narzędzie do kuracji (HTML):** baza wyjątków w IndexedDB, czyli pamięci przeglądarki. Przeglądarka może ją jednak wyczyścić, dlatego jest eksport i import pliku JSON. Ten sam plik pozwala też ręcznie zsynchronizować telefon z komputerem.
- **Skrypty wsadowe (Node):** te same pliki JSON w repozytorium (`data/`), więc narzędzie i skrypty korzystają z jednej bazy i jednego silnika ([ADR-0002](../decisions/0002-stos-technologiczny.md)).
- **Aplikacja dla dziecka:** baza wyjątków dołączona do APK, tylko do odczytu.

## 7. Runda startowa (jednorazowo)

1. Pobranie listy około 50 tys. najczęstszych polskich słów (formy wyrazowe, nie lematy). Źródło: **FrequencyWords `pl_50k`** (napisy filmowe OpenSubtitles 2018, licencja CC BY-SA 4.0), pobierane z przypiętego commitu; szczegóły w `data/ZRODLA.md`.
2. Uruchomienie na niej silnika reguł.
3. Dla porównania uruchomienie niezależnej metody: wzorców dzielenia wyrazów z LibreOffice. Liczą się tylko granice wewnątrz słowa, bo ta metoda ma inną konwencję i służy wyłącznie jako sygnał ostrzegawczy. Wzorce (`hyph_pl_PL`, licencja GNU LGPL) skrypt pobiera do lokalnej pamięci podręcznej poza kontrolą wersji; nie są przechowywane w repozytorium ani dołączane do APK.
4. Przegląd partiami słów z rozbieżnością albo niską pewnością.
5. Utworzenie z tego startowych wyjątków, reguł i zestawu wzorcowego.

## 8. Kryteria akceptacji jakości (v1.0)

Wydanie v1.0 wymaga spełnienia wszystkich warunków:

1. **Zestaw wzorcowy: 100% zgodności.** Sprawdzane automatycznie przy każdej zmianie (CI); niezgodność blokuje build.
2. **Słowa z 10 wbudowanych czytanek: wszystkie zweryfikowane ręcznie** i dodane do zestawu wzorcowego.
3. **3000 najczęstszych słów** z listy z §7: zweryfikowane i dodane do zestawu wzorcowego.
4. **Próba kontrolna:** 200 słów wylosowanych z listy z §7 spoza zestawu wzorcowego, sprawdzonych ręcznie: co najmniej 97% (≥ 194) podzielonych poprawnie. Próba mierzy jakość dla słów, których nikt wcześniej nie sprawdzał, np. we wklejonych tekstach. Słowa z próby po sprawdzeniu trafiają do zestawu wzorcowego, więc każda kolejna próba losowana jest od nowa.
