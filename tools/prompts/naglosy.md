# Polecenie: propozycja tabeli dozwolonych nagłosów

Używane do wygenerowania pierwszego źródła tabeli `data/naglosy.json`
(specyfikacja §2.4, Q-19). Model: Claude Opus.

---

Jesteś językoznawcą znającym fonotaktykę języka polskiego. Przygotuj tabelę
**nagłosów**, czyli zbitek spółgłosek, od których mogą zaczynać się polskie
wyrazy. Tabela posłuży do dzielenia wyrazów na sylaby w aplikacji dla dzieci
uczących się czytać, w konwencji szkolnej: w zbitce spółgłosek między
samogłoskami pierwsza spółgłoska zostaje w poprzedniej sylabie, a reszta
przechodzi do następnej, jeśli jest dozwolonym nagłosem (np. sios-tra,
bo „tr” jest nagłosem).

Zasady zapisu:

- Jednostką jest grafem. Dwuznaki ch, cz, dz, dź, dż, rz, sz to jeden grafem.
- „si”, „ci”, „zi”, „ni”, „dzi” przed samogłoską zapisz jako ś, ć, ź, ń, dź
  („gniazdo” → „gń”). Po innych spółgłoskach pomiń zmiękczające „i”
  („zbiór” → „zb”).
- Podaj tylko zbitki co najmniej dwóch grafemów.

Wymagania:

1. Do listy `dozwolone` wpisz nagłosy występujące w rodzimych lub dobrze
   przyswojonych słowach, które dziecko może spotkać w czytance. Do każdego
   podaj jedno przykładowe, pospolite słowo.
2. Do listy `odrzucone` wpisz nagłosy, które istnieją w języku, ale są
   marginalne (pojedyncze, rzadkie słowa) i dawałyby nienaturalny podział
   w środku wyrazu (np. „łk” z „łkać” dałoby „jab-łko”). Do każdego podaj
   powód.
3. Pomiń zbitki występujące tylko w nazwach własnych, skrótach i słowach
   wyraźnie obcych.

Odpowiedz wyłącznie obiektem JSON:

```json
{"dozwolone": {"<nagłos>": "<przykład>"},
 "odrzucone": {"<nagłos>": "<powód>"}}
```
