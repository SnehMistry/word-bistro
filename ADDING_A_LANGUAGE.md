# Adding (or fixing) a language in Word Bistro

Every language has two parts:

1. **A row in `tools/languages.js`.** This is the master list: code, names, region, script, speakers, voice, badges and dish. `tools/build.js` turns it into the menu index `site/data/index.js`, which is the only data file the page loads up front.
2. **A data file `site/data/<code>.js`.** It holds the words, phrases, stories and script guide. It loads only when someone opens that language, so adding languages never slows the site down.

You never edit `site/index.html` or `site/data/index.js` by hand.

## 1. Add the row to `tools/languages.js`

```js
// [code,  English name, native name, region, script, speakers (millions), speech tag, flags, dish name, dish]
['nl', 'Dutch', 'Nederlands', 'europe', 'latin', 25, 'nl-NL', '', 'Stroopwafel', 'cake:#e3a857:#8a5a2b:#f2d04a'],
```

- **Region:** `europe`, `mena`, `africa`, `southasia`, `eastasia` (East & Central Asia), `sea` (Southeast Asia & Pacific), `americas` or `classical` (classical & constructed).
- **Script:** for example `latin`, `cyrillic`, `arabic`, `devanagari`, `han`… The list is in `SCRIPT_NAMES` in `site/js/app.js`. Each script's Noto font loads automatically, using the `FONTS` map in the same file.
- **Speech tag:** a BCP-47 tag used to look for a browser voice (`nl-NL`). Use `''` if no voice can exist (for example Old English). The page then hides the speaker buttons.
- **Flags:** `F` = Full Menu, `B` = Beta ("help us check"), `R` = right-to-left, `N` = written without spaces. Combine them, for example `'RB'`.
- **Dish:** a dish-kit recipe, `base:colour1:colour2:colour3`. The bases are `bowl`, `noodles`, `rice`, `flatbread`, `skewer`, `dumplings`, `stew`, `pastry`, `cake`, `roll`, `fish`, `fruit`, `cup`, `balls`, `bun`, `pan` and `pie`. Full Menu languages use a named SVG dish from `site/js/icons.js` instead.

## 2. Write the data file

**Tasting Menu (2 courses).** Follow [`tools/TASTING_TEMPLATE.md`](tools/TASTING_TEMPLATE.md) exactly. In short:

```js
WordBistro.addLanguage({
  code: 'nl', name: 'Dutch', native: 'Nederlands', speech: 'nl-NL', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials', words: [['hallo', 'hello'], …], phrases: [['Hoe gaat het?', 'How are you?'], …] },
    { id: 'everyday',   title: 'Numbers, Food & Everyday', words: [['een', 'one'], …], phrases: […] }
  ],
  stories: [ { title: 'Anna heeft honger', en: 'Anna is hungry', lines: [['Hallo~hello|!|Ik~I|ben~am|Anna~Anna|.', 'Hello! I am Anna.'], …] } ],
  script: null   // required for non-Latin scripts: intro + 1–2 sections of letters
});
```

| | When `roman: false` | When `roman: true` (non-Latin scripts) |
|---|---|---|
| Word row | `[word, english]` | `[word, roman, english]` |
| Phrase row | `[phrase, english]` | `[phrase, roman, english]` |
| Story line | `[tokens, english]` | `[tokens, roman, english]` |

- To give more than one accepted meaning, separate them with ` / `, for example `'sorry / excuse me'`. The **first** meaning must be unique within the language, because quizzes use it as the answer.
- Anything in brackets, like `(said by a man)`, is shown to learners but ignored when checking typed answers.
- In `noSpaces` languages (Thai, Lao, Khmer, Burmese, Tibetan, Chinese, Japanese), put `/` between words in phrases. These marks become the word tiles and are never shown on screen.
- Story tokens are separated by `|`. A word is written `word~gloss`, and punctuation has no `~`.

**Full Menu (6 courses).** Copy `site/data/es.js` (Latin script), `site/data/ko.js` (romanised) or `site/data/ja.js` (no spaces), and keep the six unit ids `greetings`, `numbers`, `food`, `travel`, `family` and `daily`. Full Menu word rows also have example sentences. Give the row the `F` flag.

## 3. Check, build and test

```bash
node tools/validate.js nl        # must report 0 errors and 0 warnings
git add site/data/nl.js          # build --git only lists files git knows about
node tools/build.js --git        # regenerates site/data/index.js, LANGUAGES.md and PROGRESS.md
node tools/test-batch.js nl      # browser test (see the comment at the top of the file for setup)
```

`build.js` also updates the language counts in `site/index.html`'s meta description. The homepage numbers are calculated live from the index.

Then publish as usual (see [HOW_TO_PUBLISH.md](HOW_TO_PUBLISH.md)).

## Accuracy
Use only very common, standard words, and leave out anything you're not sure of. If you can't write a language confidently, don't add it. Keep the **B** (Beta) flag until a fluent speaker has checked every row, then remove the flag and the "Not yet checked" comment at the top of the file.

To **fix** a language, edit its file in `site/data/`, run `validate.js`, and publish. Nothing else needs to change.
