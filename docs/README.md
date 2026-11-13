# Dokumentacja

| Dokument | Co opisuje | Status |
|---|---|---|
| [PRD](product/prd.md) | Co budujemy, dla kogo i czego świadomie nie robimy | szkic 0.1 |
| [Mechanizm sylabizacji](specs/mechanizm-sylabizacji.md) | Jak tekst jest dzielony na sylaby i jak rozwija się baza wyjątków | szkic 0.1 |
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

Przegląd szkiców PRD i specyfikacji. Następny krok: rozstrzygnąć pytania
blokujące z [open-questions.md](open-questions.md) (przede wszystkim Q-01,
Q-02, Q-05), zapisać decyzję o stosie technologicznym jako ADR-0002
i podnieść oba dokumenty do statusu `accepted`.
