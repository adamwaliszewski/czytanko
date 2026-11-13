# ADR-0002: TypeScript i Capacitor, jeden silnik sylabizacji

- **Status:** zaakceptowana
- **Data:** 2026-11-13
- **Rozstrzyga:** [Q-01](../open-questions.md#q-01--android-prd-a-wersja-html-i-wersja-python-spec-6--blokujące)

## Kontekst

PRD wymaga aplikacji na Androida (APK, offline). Specyfikacja mechanizmu
opisuje dodatkowo narzędzie do kuracji bazy wyjątków w HTML (IndexedDB)
i w Pythonie. Gdyby silnik powstał w kilku językach, każda reguła musiałaby
być zaimplementowana i przetestowana kilka razy, a drobne różnice między
implementacjami podważałyby zestaw wzorcowy — jedyne źródło prawdy
o poprawnym podziale.

Rozważane warianty: TypeScript + Capacitor; natywny Kotlin + Python;
Kotlin Multiplatform; Flutter.

## Decyzja

1. **Jeden silnik sylabizacji w TypeScript**, jako osobny pakiet bez
   zależności od przeglądarki ani Androida (czyste funkcje, testowalny
   w Node).
2. **Aplikacja dla dziecka** to aplikacja webowa opakowana w APK przez
   Capacitor. Wszystkie zasoby są w paczce; aplikacja nie wykonuje
   żadnych połączeń sieciowych.
3. **Narzędzie do kuracji** to osobna aplikacja webowa korzystająca z tego
   samego silnika.
4. **Skrypty wsadowe** (runda startowa, walidacja reguł na zestawie
   wzorcowym) działają w Node i też korzystają z tego samego silnika.
   Wersja Python ze specyfikacji §6 odpada.
5. Wszystko w jednym repozytorium (monorepo):

```
packages/engine   silnik sylabizacji
apps/reader       aplikacja dla dziecka → APK
apps/curator      narzędzie do kuracji bazy wyjątków
tools/            skrypty Node
data/             baza wyjątków, zestaw wzorcowy (JSON)
```

Konkretne narzędzia (menedżer pakietów, bundler, framework UI, biblioteka
testów) zostaną wybrane w planie implementacji.

## Konsekwencje

- Reguły piszemy i testujemy raz; aplikacja, narzędzie i skrypty zawsze
  dają ten sam wynik.
- Typografia z PRD §4 (odstępy liter, słów, linii) i stronicowanie
  korzystają z gotowych możliwości CSS.
- Trzeba świadomie zadbać o zachowania „child-proof” w WebView: wyłączyć
  zaznaczanie tekstu, menu kontekstowe, powiększanie gestem i przewijanie.
- Budowanie APK wymaga Android SDK (lokalnie lub w CI).
- Aplikacja nie jest natywna; przy tak prostym interfejsie nie ma to
  znaczenia dla użytkownika.
