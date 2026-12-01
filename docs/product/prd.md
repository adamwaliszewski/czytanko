---
title: PRD – Syllable-based reading app
status: draft
version: 0.11
updated: 2026-12-01
translation: prd-pl.md
---

# Product Requirements Document (PRD) – Syllable-based reading app

> This English version is the source of truth. [prd-pl.md](prd-pl.md) is its Polish translation and is updated in the same change.

## 1. Problem and goal

### Problem

Letters read on their own sound different from the same letters inside a syllable. A child sees "z" and says "zet"; in the word "zebra" it sounds completely different. Some children who find reading hard read "zet-e-by-ry-a" and cannot blend these sounds into a word that makes sense. That is why syllable-based reading (the Kraków method by Jagoda Cieszyńska) works better for some children: they read whole syllables instead of single letters.

Two problems overlap here:

1. **Syllable-reading primers are boring for many children.** Their texts and words often have nothing to do with what a given child cares about, so they don't pull the child in.
2. **Engaging texts are not split into syllables.** A story the child would want to read is not available in a syllable layout.

Parents can prepare such texts by hand, but the manual work (splitting, colouring, formatting) takes **up to 2 minutes per sentence**. Printing them needs a printer, and a colour one, and paper does not let you change text size, line spacing or word spacing. We found no app that does all of this and takes the manual work off parents.

### Goal

Let a parent paste any text the child cares about and get it, within seconds, as a calm, syllable-split reading page tuned to that child. The product serves two goals at once:

- **motivation:** the child reads more because the content is interesting to them;
- **skill:** the child reads more fluently because syllables help blend sounds into words.

The app is a free, minimal Android app that works fully offline, with no AI and no internet, and is safe to hand to a child: nothing launches or opens by accident. The child can trace the text with a finger, there are no ads, nothing blinks or moves, and nothing overstimulates, so the child can focus on the text.

## 2. Target users

- **Children aged 6–8** who know their letters but struggle to blend them into words. They are the end users who read in the app.
- **Their parents.** They install the app, paste texts and adjust settings.
- Out of scope: therapists and teachers as a separate user group, and a diagnosis of any kind. The app supports learning to read; it is not a medical or diagnostic tool.

## 3. Core features

*   **Own text processing:** The parent can paste any text from the system clipboard (direct upload of files such as Word was dropped).
*   **Saving texts:** Pasted texts are saved on the device (in the app's local storage), so the parent can return to them without pasting again.
    *   The title defaults to the first ~5 words of the text; the parent can change it when pasting.
    *   Pasting and deleting texts are available only in the settings menu (protected by a 2 s hold), so the child cannot delete anything.
    *   The number of saved texts is unlimited.
*   **Start screen:** two sections: "Stories" (10 built-in, in a fixed order) and "My texts" (newest first).
*   **Opening a text:** A text always opens on the first page (the app does not remember where the child stopped).
*   **Built-in content:** The app includes a set of 10 stories of varied difficulty and topics. All stories are written by the product owner. File format: [ADR-0003](../decisions/0003-dane-i-paczka-w-apk.md).
*   **Syllable splitting:** Automatic splitting of the pasted or selected text into syllables, following the rules of Polish. Each rule must be carefully verified during implementation. Details: separate document ["Syllabification engine"](../specs/mechanizm-sylabizacji.md).

## 4. Personalisation and look (UI/UX)

*   **Visual style and interface:**
    *   Ultra-low-key, clean and radically minimal interface.
    *   Background: neutral, matte (e.g. off-white or cream), preventing glare.
    *   Font: clean, sans-serif, uniform stroke weight.
        *   Typeface: **Lexend** (SIL OFL licence, bundled in the APK). Before implementation, check that all Polish characters are supported in every weight used.
*   **Typography personalisation (Settings):**
    *   Font size.
    *   Line spacing.
    *   Word spacing.
    *   Letter spacing.
    *   Ranges and defaults (starting values, to be adjusted after the first tests with children):

        | setting | range | step | default |
        |---|---|---|---|
        | letter size | 20–64 sp | 2 sp | 36 sp |
        | line spacing | 1.2–2.5× | 0.1 | 1.8× |
        | word spacing (on top of a normal space) | +0–+1.5 em | 0.1 em | +0.5 em |
        | letter spacing | +0–+0.3 em | 0.02 em | +0.05 em |
        | letter case | normal / UPPERCASE | – | normal |
        | display mode | coloured syllables / plain text | – | coloured syllables |

    *   Settings are saved locally on the device and apply to all texts.
    *   Two letter-case modes:
        *   uppercase: "ALA MA KOTA. KOT PIJE MLEKO."
        *   normal: "Ala ma kota. Kot pije mleko."
    *   Two display modes: alternating syllable colours (red/blue, fixed colours) or plain text without syllable splitting, as in a book (no colours and no spacing inside words).
        *   Colours alternate syllable by syllable across the whole text, without restarting in each word ("[ko][tek] [pi][je]": red, blue, red, blue).
        *   Alternation is counted from the start of the text, so it does not depend on pagination: changing the font size does not change syllable colours.
        *   A word without a vowel ("w", "z") is coloured as one syllable and counts in the alternation.
        *   Punctuation and numbers are not coloured and do not count in the alternation.
*   **Navigation and reading (child-proof UX):**
    *   No continuous scroll. Content changes by whole pages (the model known from e-readers such as Kindle).
    *   Pagination:
        *   A word is never split across lines or pages. The only exception: a word longer than the whole line (large letters on a phone) is broken at a syllable boundary.
        *   Paragraphs from the pasted text are preserved.
        *   A one-letter word (e.g. "w", "z", "i", "a", "o", "u") is never left alone at the end of a line: it moves to the next line together with the following word (a rule of Polish typography).
        *   After a settings change or screen rotation, the text is re-paginated and opens on the page containing the first word of the page read before. This position lasts only while reading; after closing, the text opens from the beginning anyway (§3).
        *   Portrait and landscape orientations are supported.
    *   Page navigation with clear buttons activated by a short hold (protection against accidental presses by the child).
    *   The child can freely trace the screen with a finger and touch words without triggering any action (no highlights, no pop-up dictionaries etc.).
    *   Entering the settings menu requires holding a button.
    *   Returning from the reading screen to the start screen: a separate button, 2 s hold (like settings).
    *   On the first page, instead of a "back" button, and on the last page, instead of "next", a small dot remains; nothing shifts.
    *   Reading progress is shown by page edges peeking out from under the sheet (read pages on the left, remaining on the right), with no numbers or bars.
    *   Visual design: [direction C1 "Paper"](../design/projekt-c1.md).
    *   Hold times: page turn **0.5 s**, entering settings **2 s**.
    *   Hold progress is shown by a ring filling around the button. The ring must be visible around the finger: its outer diameter is at least 88 dp (about 14 mm, larger than a child's fingertip), and buttons are placed far enough from the screen edges that the ring is never clipped.
    *   Releasing the button early or sliding the finger off it cancels the action, and the ring rolls back. No sound or vibration.

## 5. Architecture and engine (offline)

*   The app works fully offline (no real-time API/AI connections).
*   **Hybrid syllabification engine:**
    1.  **Local exception base:** forced splits of whole words and prefix patterns covering all inflected forms (e.g. `pod|ziem*`), prepared during development by the author with AI assistance and checked against the reference set. Searched first. Details: [spec §3](../specs/mechanizm-sylabizacji.md#3-wyjątki-jako-drzewo-prefiksów).
    2.  **Rule-based algorithm:** for words and word parts not covered by the exception base, the app applies syllable-splitting rules consistent with the rules of Polish.

## 6. Platform and distribution

*   **Platform:** Android.
*   **Responsiveness:** fully adapted to tablets and smartphones.
*   **Distribution:** see the rollout in §8 (starts with an .APK file shared with friends).
*   **Business model:** 100% free.

## 7. Deliberate exclusions and gaps (v1.0)

*   No usage analytics or story popularity tracking.
*   No user profiles (every child starts with the same global settings).
*   No file upload (e.g. .doc, .pdf).
*   No saved reading position (a text always opens from the beginning).
*   No manual correction of word splits by the parent (quality comes from the dictionary and the algorithm).
*   No choice of syllable colours (fixed: red/blue).
*   Risk of wrong splits for very unusual words by the algorithm (if they are not in the predefined base).
*   No way to update the word base without releasing a new app version (APK file).

## 8. Success measures and rollout

### Main success signal

**Children come back to the app day after day** (stickiness). It covers both goals: a child returns because the content pulls them in (motivation), and regular reading builds fluency (skill).

Because v1 has no analytics (§7), the signal is collected from parents during the tests below, e.g. on how many days of the week the child read in the app and whether the child asked for it themselves.

- **Target:** in week 2 of the closed test, the child reads in the app on **at least 4 of 7 days** in **at least 8 of 12 families**. Week 2, because week 1 is inflated by novelty. Parents tick a simple daily "read / didn't read" grid.

### Supporting signals

- **Parent effort:** preparing a text takes seconds of pasting instead of up to 2 minutes of manual work per sentence.
- **Fluency:** parents' observation of whether the child blends syllables into words more easily. Qualitative in v1.

### Rollout

1. **Home tests:** in the author's own family, to tune the default settings (§4) and the engine.
2. **Closed test:** 12 volunteer families recruited from a Facebook group of parents (the Google Play requirement for a closed test). The stickiness signal is measured here.
3. **Public release:** a free app on Google Play, available to everyone.
