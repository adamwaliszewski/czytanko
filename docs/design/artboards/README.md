# Design artboards

Screens of the visual design, exported from the Claude Design canvas. Decisions the implementation must follow: [projekt-c1.md](../projekt-c1.md) (in Polish). Editable sources: [`source/`](source/) (`.dc.html` artboards, `canvas.json`, `tokens.css`).

## Exploration: three directions

Three ways to place the hold-to-act buttons for a child. **A** puts four equal buttons in the corners. **B** splits roles: big child buttons at the bottom, smaller parent buttons top right. **C** puts the text on a lighter sheet with page buttons at thumb height. **C was chosen** and refined as C1 “Paper”.

<img src="A-telefon.png" alt="A · Four corners · phone, first page" title="A · Four corners · phone, first page" height="420">
<img src="A-tablet.png" alt="A · Four corners · tablet, last page" title="A · Four corners · tablet, last page" height="320">
<img src="B-telefon.png" alt="B · Parent on top, child at the bottom · phone" title="B · Parent on top, child at the bottom · phone" height="420">
<img src="B-tablet.png" alt="B · Parent on top, child at the bottom · tablet" title="B · Parent on top, child at the bottom · tablet" height="320">
<img src="C-telefon.png" alt="C · Sheet and side thumbs · phone" title="C · Sheet and side thumbs · phone" height="420">
<img src="C-tablet.png" alt="C · Sheet and side thumbs · tablet, holding “next”" title="C · Sheet and side thumbs · tablet, holding “next”" height="320">

| | |
|---|---|
| [A-telefon.png](A-telefon.png) | A · Four corners · phone, first page |
| [A-tablet.png](A-tablet.png) | A · Four corners · tablet, last page |
| [B-telefon.png](B-telefon.png) | B · Parent on top, child at the bottom · phone |
| [B-tablet.png](B-tablet.png) | B · Parent on top, child at the bottom · tablet |
| [C-telefon.png](C-telefon.png) | C · Sheet and side thumbs · phone |
| [C-tablet.png](C-tablet.png) | C · Sheet and side thumbs · tablet, holding “next” |

## C1 “Paper”: the direction

A sheet like a book page. Thin page edges peek out from under it: read pages on the left, remaining on the right, so the child sees progress without numbers or bars. The hold ring appears only while holding, in a warm brown that doesn't compete with the syllables.

<img src="C1-telefon.png" alt="C1 · Phone, portrait, first page" title="C1 · Phone, portrait, first page" height="420">
<img src="C1-telefon-poziomo.png" alt="C1 · Phone, landscape, middle of the text" title="C1 · Phone, landscape, middle of the text" height="320">
<img src="C1-tablet.png" alt="C1 · Tablet, landscape, last page" title="C1 · Tablet, landscape, last page" height="320">

| | |
|---|---|
| [C1-telefon.png](C1-telefon.png) | C1 · Phone, portrait, first page |
| [C1-telefon-poziomo.png](C1-telefon-poziomo.png) | C1 · Phone, landscape, middle of the text |
| [C1-tablet.png](C1-tablet.png) | C1 · Tablet, landscape, last page |

## Start screen

A plain tap picks a text. Built-in stories are small books with page edges. Settings use the same 2 s hold ring as the reading screen; the empty state tells the parent where to add texts.

<img src="C1-start-telefon.png" alt="Start screen · phone" title="Start screen · phone" height="420">
<img src="C1-start-telefon-pusto.png" alt="Start screen · phone, no own texts yet" title="Start screen · phone, no own texts yet" height="420">
<img src="C1-start-tablet.png" alt="Start screen · tablet, settings hold at 40%" title="Start screen · tablet, settings hold at 40%" height="320">

| | |
|---|---|
| [C1-start-telefon.png](C1-start-telefon.png) | Start screen · phone |
| [C1-start-telefon-pusto.png](C1-start-telefon-pusto.png) | Start screen · phone, no own texts yet |
| [C1-start-tablet.png](C1-start-tablet.png) | Start screen · tablet, settings hold at 40% |

## Reading screen: states

Sheet margins grow with letter size. At 64 sp a word longer than the line breaks at a syllable boundary, without a hyphen, and colours stay continuous.

<img src="C1-czytanie-domyslne.png" alt="Reading · colours, 36 sp (default)" title="Reading · colours, 36 sp (default)" height="420">
<img src="C1-czytanie-zwykly.png" alt="Reading · plain text, 36 sp" title="Reading · plain text, 36 sp" height="420">
<img src="C1-czytanie-wielkie.png" alt="Reading · UPPERCASE, 36 sp" title="Reading · UPPERCASE, 36 sp" height="420">
<img src="C1-czytanie-20.png" alt="Reading · colours, 20 sp (min.)" title="Reading · colours, 20 sp (min.)" height="420">
<img src="C1-czytanie-64.png" alt="Reading · colours, 64 sp (max.), long word split at a syllable" title="Reading · colours, 64 sp (max.), long word split at a syllable" height="420">

| | |
|---|---|
| [C1-czytanie-domyslne.png](C1-czytanie-domyslne.png) | Reading · colours, 36 sp (default) |
| [C1-czytanie-zwykly.png](C1-czytanie-zwykly.png) | Reading · plain text, 36 sp |
| [C1-czytanie-wielkie.png](C1-czytanie-wielkie.png) | Reading · UPPERCASE, 36 sp |
| [C1-czytanie-20.png](C1-czytanie-20.png) | Reading · colours, 20 sp (min.) |
| [C1-czytanie-64.png](C1-czytanie-64.png) | Reading · colours, 64 sp (max.), long word split at a syllable |

## Settings (parent)

After the 2 s hold everything works with a plain tap: this is the parent's zone. A live preview on top, −/+ steppers (easier to hit than sliders), two switches. Deleting always asks for confirmation.

<img src="C1-ustawienia-telefon.png" alt="Settings (parent) · phone, full scrolling page" title="Settings (parent) · phone, full scrolling page" height="420">
<img src="C1-usuwanie-telefon.png" alt="Settings · confirm delete" title="Settings · confirm delete" height="420">
<img src="C1-ustawienia-tablet.png" alt="Settings (parent) · tablet" title="Settings (parent) · tablet" height="320">

| | |
|---|---|
| [C1-ustawienia-telefon.png](C1-ustawienia-telefon.png) | Settings (parent) · phone, full scrolling page |
| [C1-usuwanie-telefon.png](C1-usuwanie-telefon.png) | Settings · confirm delete |
| [C1-ustawienia-tablet.png](C1-ustawienia-tablet.png) | Settings (parent) · tablet |

## Paste text

Right after pasting, the parent sees the text split into syllables and can check it. The title is filled with the first words; Save / Cancel sit at the bottom, under the thumb.

<img src="C1-wklej-telefon.png" alt="Paste text · phone" title="Paste text · phone" height="420">
<img src="C1-wklej-tablet.png" alt="Paste text · tablet" title="Paste text · tablet" height="320">

| | |
|---|---|
| [C1-wklej-telefon.png](C1-wklej-telefon.png) | Paste text · phone |
| [C1-wklej-tablet.png](C1-wklej-tablet.png) | Paste text · tablet |

## Story titles: legibility

Sample titles (placeholders). Titles in syllables let the child read them the same way as the text.

<img src="C1-czytanki-siatka.png" alt="Story titles · phone, 2-column grid" title="Story titles · phone, 2-column grid" height="420">
<img src="C1-czytanki-siatka-sylaby.png" alt="Story titles · phone, titles in syllables" title="Story titles · phone, titles in syllables" height="420">
<img src="C1-czytanki-tablet-sylaby.png" alt="Story titles · tablet, titles in syllables" title="Story titles · tablet, titles in syllables" height="320">

| | |
|---|---|
| [C1-czytanki-siatka.png](C1-czytanki-siatka.png) | Story titles · phone, 2-column grid |
| [C1-czytanki-siatka-sylaby.png](C1-czytanki-siatka-sylaby.png) | Story titles · phone, titles in syllables |
| [C1-czytanki-tablet-sylaby.png](C1-czytanki-tablet-sylaby.png) | Story titles · tablet, titles in syllables |

## Tokens

Colours, hold-button sizes and typography defaults. Contrast of syllable colours on the sheet: red 5.45:1, blue 5.71:1.

<img src="C1-tokeny.png" alt="Design tokens (CSS)" title="Design tokens (CSS)" height="420">

| | |
|---|---|
| [C1-tokeny.png](C1-tokeny.png) | Design tokens (CSS) |
