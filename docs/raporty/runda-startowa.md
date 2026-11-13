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
| rozbieżność z wzorcami LibreOffice | 8090 | 16,3% |
| **kolejka do przeglądu** (niska pewność lub rozbieżność) | **15116** | 30,4% |

## Powody niskiej pewności

| kod | słowa |
|---|---|
| `I_PO_SPOLGLOSCE` | 6078 |
| `ZBITKA_3` | 3085 |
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
| wygląda | wyg-lą-da | wy-glą-da | 129394 |
| jasne | jas-ne | ja-sne | 112750 |
| myśli | myś-li | my-śli | 111224 |
| rację | rac-ję | ra-cję | 91651 |
| myślałem | myś-la-łem | my-śla-łem | 91134 |
| przestań | przes-tań | prze-stań | 87065 |
| problem | prob-lem | pro-blem | 83534 |
| dokładnie | dok-ład-nie | do-kład-nie | 79075 |
| pierwszy | pier-wszy | pierw-szy | 78717 |
| wcześniej | wcześ-niej | wcze-śniej | 73355 |
| jesteście | jes-teś-cie | je-ste-ście | 66213 |
| posłuchaj | pos-łu-chaj | po-słu-chaj | 65927 |
| powinniśmy | po-win-niś-my | po-win-ni-śmy | 65168 |
| ciągle | ciąg-le | cią-gle | 60764 |
| właściwie | właś-ci-wie | wła-ści-wie | 56835 |
| myślałam | myś-la-łam | my-śla-łam | 56071 |
| wystarczy | wys-tar-czy | wy-star-czy | 52163 |
| zamknij | zam-knij | za-mknij | 50773 |
| pozwól | poz-wól | po-zwól | 49943 |
| wyglądasz | wyg-lą-dasz | wy-glą-dasz | 47416 |
| poznać | poz-nać | po-znać | 42654 |
| mogła | mog-ła | mo-gła | 41073 |
| szczęście | szczęś-cie | szczę-ście | 38781 |
| powrotem | pow-ro-tem | po-wro-tem | 38412 |
| diabła | diab-ła | dia-bła | 38300 |
| nieźle | nieź-le | nie-źle | 37543 |
| mieliśmy | mie-liś-my | mie-li-śmy | 37321 |
| policja | po-lic-ja | po-li-cja | 36991 |

## Następne kroki

1. Przegląd kolejki partiami (od najczęstszych) w narzędziu do kuracji (spec §5).
2. Próba kontrolna: `data/przeglad/proba-kontrolna.json` – 200 słów do sprawdzenia ręcznie, kryterium ≥ 97% (spec §8).

## Wstępna ocena próby kontrolnej (przegląd AI, 2026-11-13)

Claude przejrzał 200 słów z `data/przeglad/proba-kontrolna.json`. To **nie**
zastępuje ręcznego sprawdzenia ze spec §8, ale pokazuje, czego się spodziewać.

- ok. 15 słów to imiona i wyrazy obce z napisów (np. „rainbow”, „mayday”) –
  do wyłączenia z oceny;
- ok. **16 z ~185 polskich słów** budzi zastrzeżenia, czyli trafność ok. **91%**,
  poniżej progu 97%.

Błędy układają się w dwie grupy:

| grupa | przykłady (silnik → oczekiwane) | możliwe rozwiązanie |
|---|---|---|
| granica przedrostka przed zbitką | poz-wól-cie → po-zwól-cie, pos-tę-po-wać → po-stę-po-wać, og-ło-sić → o-gło-sić, uk-ła-dać → u-kła-dać, przesz-ko-dzi → prze-szko-dzi, os-kar-że-ni → o-skar-że-ni, uz-god-nio-ne → u-zgod-nio-ne | wyjątki prefiksowe w kuracji (spec §3, §5) |
| końcówki -cja, -zja, -sja | for-mac-ja → for-ma-cja, funkc-ja → funk-cja, o-kaz-ji → o-ka-zji, e-dyc-ja → e-dy-cja | reguła: para c/s/z + j nierozdzielna, jak zwarta + r (do decyzji autora) |

Te same grupy dominują w rozbieżnościach z LibreOffice powyżej
(wyg-lą-da, pos-łu-chaj, poz-wól, po-lic-ja).
