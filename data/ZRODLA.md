# Źródła danych i licencje

## Lista częstych słów (runda startowa, spec §7)

- **Źródło:** FrequencyWords, plik `content/2018/pl/pl_50k.txt`
  (50 000 najczęstszych form wyrazowych z polskich napisów filmowych,
  korpus OpenSubtitles 2018 z projektu OPUS).
- **Repozytorium:** https://github.com/hermitdave/FrequencyWords,
  commit `525f9b560de45753a5ea01069454e72e9aa541c6`.
- **Licencja treści:** CC BY-SA 4.0 (README repozytorium: „MIT License for
  code. CC-by-sa-4.0 for content.”).
- **Autor:** Hermit Dave.
- **W repozytorium:** lista nie jest przechowywana; skrypt rundy startowej
  pobiera ją z przypiętego commitu.

### Konsekwencje licencji

Dane wyprowadzone z tej listy (zestaw wzorcowy, wyjątki, zliczenia
nagłosów) są udostępniane na licencji **CC BY-SA 4.0** z podaniem źródła
powyżej. Ta sama informacja znajdzie się na ekranie „O aplikacji”.

### Uwagi o jakości

Lista pochodzi z języka mówionego w filmach: zawiera imiona i słowa obce
(np. „shane”, „the”), formy bez polskich znaków („czlowiek”) i wulgaryzmy.
Służy tylko jako materiał do kuracji, nie jako gotowy słownik.

## Wzorce dzielenia wyrazów (sygnał ostrzegawczy, spec §7)

- **Źródło:** `hyph_pl_PL` ze słowników LibreOffice / OpenOffice.
- **Plik:** https://github.com/LibreOffice/dictionaries, commit
  `7e39825881960213866314e892a5208b98d60a9f`, `pl_PL/hyph_pl_PL.dic`.
- **Licencja:** GNU LGPL.
- **W repozytorium:** nie są przechowywane ani dołączane do APK; skrypt
  pobiera je do lokalnej pamięci podręcznej.

## Tabela nagłosów (spec §2.4)

- `naglosy.json`, źródło 1: propozycja Claude Opus, polecenie
  w `tools/prompts/naglosy.md`.
