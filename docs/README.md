# Dokumentacja

| Dokument | Co opisuje | Status |
|---|---|---|
| [PRD](product/prd.md) (EN, źródło prawdy) · [tłumaczenie PL](product/prd-pl.md) | Problem, cel, dla kogo, co budujemy, czego świadomie nie robimy, miary sukcesu | szkic |
| [Mechanizm sylabizacji](specs/mechanizm-sylabizacji.md) | Jak tekst jest dzielony na sylaby i jak rozwija się baza wyjątków | szkic |
| [Handoff dla Claude Design](design/handoff-claude-design.md) | Brief do projektu interfejsu: ekrany, reguły tekstu, kryteria palety | gotowy |
| [Otwarte pytania](open-questions.md) | Niespójności i luki znalezione w przeglądzie | żywy dokument |
| [Decyzje (ADR)](decisions/) | Decyzje architektoniczne i procesowe z uzasadnieniem | — |

## Hierarchia

```
PRD (co i po co)
 └── specyfikacje (jak ma działać — testowalnie)
      └── ADR (dlaczego tak, a nie inaczej)
           └── plan i zadania → kod i testy
```

Przy sprzeczności wygrywa dokument wyżej w hierarchii, chyba że niższy
został świadomie zaktualizowany później — wtedy wyższy trzeba poprawić.

## Cykl życia dokumentu

`draft` → `review` → `accepted` → (`superseded`)

Status jest w nagłówku każdego dokumentu. Dokument `draft` może mieć
otwarte pytania; implementację zaczynamy od dokumentów `accepted`.

## Aktualny etap

Przegląd szkiców PRD i specyfikacji prawie zakończony: rozstrzygnięte są
wszystkie pytania poza dwoma częściowymi w [open-questions.md](open-questions.md):
kolory (Q-13, czekają na projekt graficzny) i apostrofy (Q-08). Interfejs jest w projektowaniu
([handoff](design/handoff-claude-design.md)).

Następny krok: podniesienie PRD i specyfikacji do statusu `accepted`
i plan implementacji silnika.
