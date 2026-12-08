# Tasting Menu data file: exact format

Each new language is one file: `site/data/<code>.js`. Menu info (dish, region, colours, speaker numbers) lives in `tools/languages.js`, so **do not** put it in the data file.

## Rules
- **Accuracy first.** Use only very common, standard, everyday words in the standard/most widely understood variety. If you are not confident about an item, **leave it out** rather than guess. (Minimum: 26 words, 10 phrases.)
- `roman: true` for every non-Latin script (romanisation column added). `roman: false` for Latin-script languages.
- Romanisation: use the standard, learner-friendly system (e.g. ISO/IAST-lite without special symbols for Indic, common scholarly transliteration for Arabic-script, BGN/PCGN-style for Cyrillic, Hepburn, pinyin, RTGS for Thai). Keep it consistent.
- Write numbers as **words** in the language's own script (not digits).
- English meanings must be **unique** within the language, including the first meaning before any ` / ` (two entries can share "you" only if a bracket note tells them apart, e.g. `you (polite)` and `you (informal)`). Use `' / '` for alternatives (`'sorry / excuse me'`) and `( )` for notes (`'please (to a man)'`). Text in brackets is shown but ignored when answers are checked.
- Where a form depends on gender or politeness, use the most neutral/polite common form and note it in brackets.
- `dir: 'rtl'` for Arabic-script, Hebrew-script and Thaana. Otherwise `'ltr'`.
- `noSpaces: true` only for scripts written without spaces (Thai, Lao, Khmer, Burmese, Tibetan, Chinese, Japanese). In those languages, put `/` between words in **phrases** (hidden on screen; used for word tiles).
- Story tokens: `word~gloss|word~gloss|.`. Every word token needs `~gloss`, and punctuation tokens have no `~`. For `noSpaces` languages, tokens are joined without spaces.
- The **story must only use words and phrases from the two units**, plus very simple glue words.

## Standard content (adapt naturally to the language)
**Unit 1 `essentials`: "Greetings & Essentials"**
- Words (~15): hello, goodbye, thank you, please, yes, no, sorry / excuse me, good morning, good night, friend, I, you, good, man, woman
- Phrases (~6): How are you? · I'm fine, thank you. · What is your name? · My name is ___ (use a common local name) · Nice to meet you. · I don't understand.

**Unit 2 `everyday`: "Numbers, Food & Everyday"**
- Words (~15): one … ten, water, food, delicious, today, tomorrow
- Phrases (~6): How much is it? · Where is the toilet? · I'm hungry. · Water, please. · See you tomorrow! · It's delicious!

**Story (1)**: 3–4 short lines, e.g. a greeting, a name, hungry, water please, delicious, thank you.

**Script guide** (non-Latin scripts only): 1–2 intro sentences (HTML allowed: `<b>`, `<i>`) plus 1–2 sections of 8–20 basic letters/characters. Each item is `[glyph, 'romanisation or short note']`.

## Template (non-Latin example shape)
```js
/* Bengali — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'bn', name: 'Bengali', native: 'বাংলা', speech: 'bn-IN', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['নমস্কার', 'nomoshkar', 'hello'],
        // … [word, romanisation, english]
      ],
      phrases: [
        ['আপনি কেমন আছেন?', 'apni kemon achhen?', 'How are you?'],
        // … [phrase, romanisation, english]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday', words: [ /* … */ ], phrases: [ /* … */ ] }
  ],
  stories: [
    { title: '<title in the language>', en: '<English title>', lines: [
      ['token~gloss|token~gloss|।', 'romanised line', 'English line'],
      // 3–4 lines
    ] }
  ],
  script: {
    title: 'Bengali script guide',
    intro: ['…'],
    sections: [ { title: 'Vowels', items: [['অ', 'o'], ['আ', 'a']] } ]
  }
});
```
For Latin-script languages: `roman: false`, word rows are `[word, english]`, phrase rows `[phrase, english]`, story lines `[tokens, english]`, and there is no `script`.

Check every file with: `node tools/validate.js <code>`. It must print `0 error(s)`.
