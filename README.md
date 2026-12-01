# Czytanko

### Your child's favourite stories, now ready to read: syllable by syllable, your way, at their pace. 📖

**A calm, offline reading app that splits any text into syllables for children who struggle to blend letters into words.**

<p align="center"><img src="docs/img/reading-tablet.png" alt="Czytanko reading screen on a tablet: a story with syllables coloured red and blue in turn" width="720"></p>

*Polish version: [README.pl.md](README.pl.md)*

## Problem

Letters read on their own sound different from the same letters inside a syllable. A child sees "z" and says "zet", but in "zebra" it sounds completely different. Some children aged 6–8 know every letter and still read "zet-e-by-ry-a", unable to blend the sounds into a word. Syllable-based reading (the Kraków method) helps them.

Two things get in the way:

- **Syllable primers are often boring.** Their texts rarely match what a given child cares about.
- **Engaging texts are not split into syllables.** A parent can prepare them by hand: splitting, colouring and formatting take **up to 2 minutes per sentence**, and then you need a colour printer. Paper can't change text size or spacing.

I found no app that does this and takes the manual work off parents.

## What it does

A parent pastes any text the child wants to read. Seconds later the child gets a quiet reading page:

- text split into syllables, coloured red and blue in turn (or plain text, like a book);
- whole pages instead of scrolling, turned with a short hold so a child can't skip by accident;
- adjustable letter size, line, word and letter spacing, upper or lower case;
- the child can trace words with a finger; nothing pops up, blinks or plays;
- free, no ads, no accounts;
- built-in stories written for this app.

<p align="center">
  <img src="docs/img/start-phone.png" alt="Start screen on a phone: built-in stories and the parent's own texts" width="240">
  <img src="docs/img/reading-phone.png" alt="Reading screen on a phone: large letters, whole pages, hold-to-turn arrow" width="240">
</p>

## Decisions that shaped it

- **Safe in a child's hands.** The app works fully offline, with no AI, no internet, no ads and no pop-ups. Nothing launches or opens by accident, so a parent can hand the tablet over and walk away.
- **Hold, don't tap.** Page turns need a 0.5 s hold and settings a 2 s hold, shown by a ring at least 88 dp wide, so it stays visible around a child's finger. Small hands touch screens all the time.
- **No scroll.** Pages work like an e-reader, so the text stays still while the child traces it with a finger. A text always opens at the start.
- **Colours run across the text, not per word.** Syllables alternate from the first word to the last, so resizing the text never changes a syllable's colour.
- **Correct splits before features.** A wrong split teaches the wrong thing, so the engine was built and measured before the reading screen.

## How the syllable engine works

Polish syllabification has many edge cases ("pod-ziem-ny", not "po-dziem-ny"), so the engine is a hybrid:

1. an **exception base** of whole words and prefix patterns covering all inflected forms (e.g. `pod|ziem*`), checked first;
2. a **rule engine** following Polish school conventions for everything else, with a confidence score for each split.

Quality is measured, not assumed:

| | |
|---|---|
| Words tested | 50,000 most common Polish word forms |
| Split with high confidence (≥ 0.8) | 81.7% |
| Hand-verified reference set, must pass in CI | 534 words, 100% |
| Hand-checked control sample (200 words) | ~94% today, target ≥ 97% before release |

Details: [syllabification spec](docs/specs/mechanizm-sylabizacji.md) · [baseline report](docs/raporty/runda-startowa.md) (in Polish).

## How I work on it

Spec first, code second ([ADR-0001](docs/decisions/0001-proces-spec-driven.md)):

```
PRD (what and why)
 └── specs (how it must behave, testably)
      └── ADRs (why this and not something else)
           └── plan → code and tests
```

- [PRD](docs/product/prd.md): problem, users, features, deliberate exclusions, success measures.
- [Open questions](docs/open-questions.md): every ambiguity is logged and resolved in a document, not in code.
- [Decisions (ADR)](docs/decisions/) · [Implementation plan](docs/plan/plan-implementacji.md) · [Visual design](docs/design/projekt-c1.md) · [Design artboards](docs/design/artboards/).

I wrote the PRD, the specs, the stories, and made the product decisions. The code is written with Claude Code as an engineering partner, held to those specs and tests.

## Status

- ✅ Syllable engine, data build with validation, reading app, Android build in CI.
- 🟡 Quality round: verifying the 3,000 most common words; control sample from ~94% to ≥ 97%.
- ⏭️ Next: tests at home, then a closed test with 12 families, then a free release on Google Play.

**Success signal:** children come back to the app day after day. Target for the closed test: reading on at least 4 of 7 days in week 2, in at least 8 of 12 families.

## Run it

```bash
npm install
npm test        # engine, reference set, app logic
npm run dev     # builds the data (fails if the engine breaks the reference set) and starts the app in the browser
```

The Android APK is built by CI ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)).

```
packages/engine   syllable engine (TypeScript, no dependencies)
apps/reader       the child's app (Preact + Vite → Capacitor/APK)
tools/            data build with reference-set validation
data/             onset table, exceptions, reference set, stories
docs/             PRD, spec, ADRs, design, plan
```

## Licences

- **Code:** MIT, see [LICENSE](LICENSE).
- **Data** in `data/`: CC BY-SA 4.0, as it is partly derived from [FrequencyWords](https://github.com/hermitdave/FrequencyWords) (OpenSubtitles 2018). See [data/LICENSE.md](data/LICENSE.md) and [data/ZRODLA.md](data/ZRODLA.md).
- **Stories** in `data/czytanki/`: © Adam Waliszewski, all rights reserved.
- LibreOffice hyphenation patterns (LGPL) are used only as a warning signal during development and are not shipped.

---

Made by [Adam Waliszewski](https://adamwaliszewski.com).
