# ADR-0003: Układ danych w repozytorium i paczka danych w APK

- **Status:** zaakceptowana
- **Data:** 2026-11-13
- **Rozstrzyga:** Q-04, Q-18 ([open-questions.md](../open-questions.md))

## Kontekst

Silnik sylabizacji (ADR-0002) korzysta z danych kuratorowanych poza aplikacją:
wyjątków, tabeli nagłosów, konfiguracji pewności i zestawu wzorcowego.
Aplikacja zawiera też 10 czytanek pisanych przez autora. PRD §7 mówi, że
aktualizacja danych wymaga nowego APK. Trzeba ustalić, w jakiej postaci dane
żyją w repozytorium, jak trafiają do aplikacji i jak powiązać ich wersję
z wersją silnika.

## Decyzja

1. **Dane źródłowe w `data/`**, w formatach czytelnych dla człowieka
   i wygodnych w przeglądzie zmian:

   ```
   data/naglosy.json            tabela nagłosów (spec §2.4)
   data/wyjatki.json            wyjątki: pełne słowa i wzorce prefiksowe (spec §3)
   data/pewnosc.json            wagi i próg pewności (spec §4)
   data/skroty.json             znane skróty z kropką (spec §1)
   data/wzorcowe.json           zestaw wzorcowy: słowo → podział
   data/czytanki/NN-slug.md     czytanki, jedna na plik
   ```

2. **Czytanki** to pliki Markdown z nagłówkiem:

   ```markdown
   ---
   tytul: Kotek
   kolejnosc: 1
   poziom: 1        # 1–3
   ---
   Ala ma kota. Kot pije mleko z miski.

   Potem kotek idzie na dywan i zasypia.
   ```

   Pusta linia oddziela akapity. Inne elementy Markdown nie są obsługiwane.

   Miejsce na czytankę, która jeszcze nie jest gotowa, to plik z `status: wkrotce`
   i bez tekstu; aplikacja pokazuje nieaktywną kartę „Wkrótce” (uzupełnienie
   z 2026-11-13: na start 6 czytanek z 10).

3. **Build składa jedną paczkę danych** dołączaną do APK, np.:

   ```json
   {"wersjaDanych": "2026.11.13-4efec48",
    "wersjaSilnika": "1.0.0",
    "konwencja": "szkolna",
    "naglosy": [...], "wyjatki": [...], "skroty": [...],
    "czytanki": [...]}
   ```

   `wersjaDanych` to data i skrót commitu, `wersjaSilnika` to wersja pakietu
   silnika. Zestaw wzorcowy i konfiguracja pewności nie trafiają do APK —
   są potrzebne tylko w narzędziu do kuracji i w testach.

4. **Build przerywa się**, jeśli:
   - silnik z danymi nie daje 100% zgodności z zestawem wzorcowym (spec §8),
   - jakieś słowo z czytanek nie jest w zestawie wzorcowym (spec §8),
   - dane nie przechodzą walidacji schematu.

5. **Wersje widoczne w ustawieniach aplikacji** (`wersjaDanych`,
   `wersjaSilnika`), żeby zgłoszenie błędnego podziału dało się powiązać
   z konkretną bazą.

## Konsekwencje

- Każda zmiana danych przechodzi przez przegląd zmian w repozytorium i przez
  te same testy co zmiana kodu.
- Paczka w APK jest zwykłym plikiem JSON — łatwo ją podejrzeć przy
  diagnozowaniu błędów.
- Narzędzie do kuracji eksportuje zmiany do tych samych plików w `data/`
  (spec §6), więc nie ma drugiego formatu do utrzymywania.
