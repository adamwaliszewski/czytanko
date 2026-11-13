# Dokumentacja

| Dokument | Co opisuje | Status |
|---|---|---|
| [PRD](product/prd.md) | Co budujemy, dla kogo i czego świadomie nie robimy | szkic |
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

Przegląd szkiców PRD i specyfikacji. Pytania blokujące Q-01, Q-02 i Q-05
są rozstrzygnięte (stos technologiczny: [ADR-0002](decisions/0002-stos-technologiczny.md)).
Następny krok: pozostałe pytania z [open-questions.md](open-questions.md),
potem podniesienie obu dokumentów do statusu `accepted`.
