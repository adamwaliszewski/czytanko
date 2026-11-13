---
title: Runda startowa – raport
updated: 2026-11-13
---

# Runda startowa (spec §7)

Wygenerowane przez `tools/runda-startowa.ts`. Silnik 1.0.0, tabela nagłosów i wyjątki z `data/` w chwili uruchomienia.

## Liczby

| | słowa | udział |
|---|---|---|
| lista `pl_50k` | 50000 | – |
| słowa tylko z polskich liter | 49667 | 99,3% |
| pewność ≥ 0,8 | 40596 | 81,7% |
| rozbieżność z wzorcami LibreOffice | 6476 | 13,0% |
| **kolejka do przeglądu** (niska pewność lub rozbieżność) | **13888** | 28,0% |

## Powody niskiej pewności

| kod | słowa |
|---|---|
| `I_PO_SPOLGLOSCE` | 6078 |
| `ZBITKA_3` | 3075 |
| `AU_EU` | 253 |
| `PRZEDROSTEK_DZ_RZ` | 198 |

## 40 najczęstszych rozbieżności z LibreOffice

LibreOffice ma inną konwencję (np. pozwala „sio-stra”), więc rozbieżność to sygnał, nie błąd.

| słowo | silnik | LibreOffice | wystąpienia |
|---|---|---|---|
| jestem | jes-tem | je-stem | 774997 |
| jesteś | jes-teś | je-steś | 691420 |
| jeśli | jeś-li | je-śli | 670572 |
| nigdy | nig-dy | ni-g-dy | 313438 |
| właśnie | właś-nie | wła-śnie | 242267 |
| zawsze | zaw-sze | za-wsze | 227957 |
| jesteśmy | jes-teś-my | je-ste-śmy | 207003 |
| wszyscy | wszys-cy | wszy-scy | 190207 |
| prostu | pros-tu | pro-stu | 188283 |
| myślę | myś-lę | my-ślę | 170414 |
| myślisz | myś-lisz | my-ślisz | 146634 |
| oczywiście | o-czy-wiś-cie | oczy-wi-ście | 143326 |
| jasne | jas-ne | ja-sne | 112750 |
| myśli | myś-li | my-śli | 111224 |
| myślałem | myś-la-łem | my-śla-łem | 91134 |
| przestań | przes-tań | prze-stań | 87065 |
| wcześniej | wcześ-niej | wcze-śniej | 73355 |
| jesteście | jes-teś-cie | je-ste-ście | 66213 |
| posłuchaj | pos-łu-chaj | po-słu-chaj | 65927 |
| powinniśmy | po-win-niś-my | po-win-ni-śmy | 65168 |
| właściwie | właś-ci-wie | wła-ści-wie | 56835 |
| myślałam | myś-la-łam | my-śla-łam | 56071 |
| wystarczy | wys-tar-czy | wy-star-czy | 52163 |
| zamknij | zam-knij | za-mknij | 50773 |
| pozwól | poz-wól | po-zwól | 49943 |
| poznać | poz-nać | po-znać | 42654 |
| szczęście | szczęś-cie | szczę-ście | 38781 |
| powrotem | pow-ro-tem | po-wro-tem | 38412 |
| nieźle | nieź-le | nie-źle | 37543 |
| mieliśmy | mie-liś-my | mie-li-śmy | 37321 |
| byliśmy | by-liś-my | by-li-śmy | 36895 |
| blisko | blis-ko | bli-sko | 35339 |
| spotkanie | spot-ka-nie | spo-tka-nie | 34509 |
| miasta | mias-ta | mia-sta | 33650 |
| zewnątrz | zew-nątrz | ze-wnątrz | 32202 |
| znalazłem | zna-laz-łem | zna-la-złem | 31912 |
| spotkać | spot-kać | spo-tkać | 30034 |
| mieście | mieś-cie | mie-ście | 29374 |
| myśleć | myś-leć | my-śleć | 28643 |
| miasto | mias-to | mia-sto | 27605 |

## Następne kroki

1. Przegląd kolejki partiami (od najczęstszych) w narzędziu do kuracji (spec §5).
2. Próba kontrolna: `data/przeglad/proba-kontrolna.json` – 200 słów do sprawdzenia ręcznie, kryterium ≥ 97% (spec §8).

## Wstępna ocena próby kontrolnej (przegląd AI, 2026-11-13)

Claude przejrzał 200 słów z `data/przeglad/proba-kontrolna.json` po
wprowadzeniu par nierozdzielnych (spec §2.5 pkt 4). To **nie** zastępuje
ręcznego sprawdzenia ze spec §8, ale pokazuje, czego się spodziewać.

- ok. 28 słów to imiona, wyrazy obce i literówki z napisów (np. „brooklynie”,
  „milwaukee”, „klopoty”) – do wyłączenia z oceny;
- ok. **11 z ~172 polskich słów** budzi zastrzeżenia: trafność ok. **94%**,
  poniżej progu 97% (przed zmianą reguł: ok. 91%).

Wszystkie zastrzeżenia to **granica przedrostka przed zbitką spółgłosek**:

| silnik | oczekiwane |
|---|---|
| przysz-liś-cie, przys-toj-ni | przy-szliś-cie, przy-stoj-ni |
| zach-wy-ce-ni, zaś-wia-ty | za-chwy-ce-ni, za-świa-ty |
| pos-przą-taj-cie | po-sprzą-taj-cie |
| oz-na-ką, oś-ro-dek, os-wo-ić | o-zna-ką, o-śro-dek, o-swo-ić |
| odz-na-ka | od-zna-ka |
| niesz-częś-li-wi (2×) | nie-szczę-śli-wi |

Możliwe rozwiązania: wyjątki prefiksowe w kuracji (spec §3, §5) albo reguła
dla pierwszej granicy w słowie (do decyzji autora).
