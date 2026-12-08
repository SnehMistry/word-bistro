# Adding a language to Word Bistro

Each language lives in its own file in `site/data/`. Adding one takes three steps.

## 1. Copy a data file
- For a language written in the Latin alphabet, copy `site/data/es.js`.
- For one that needs romanisation, copy `site/data/ko.js`. If it has no spaces between words (like Japanese or Chinese), copy `site/data/ja.js` instead.

Save the copy with the language's code, for example `site/data/nl.js` for Dutch.

## 2. Edit the settings at the top

```js
WordBistro.addLanguage({
  code: 'nl',                 // short unique code (also used in URLs: #/lang/nl)
  name: 'Dutch',              // English name
  native: 'Nederlands',       // name in the language itself
  speech: 'nl-NL',            // BCP-47 tag used to pick a browser voice
  dir: 'ltr',                 // 'rtl' for right-to-left scripts (Arabic, Hebrew, Persian…)
  roman: false,               // true if rows include a romanisation column
  noSpaces: false,            // true for languages written without spaces (ja, zh, th)
  dish: 'pretzel',            // an icon from js/icons.js: paella, croissant, pretzel, pizza,
                              //   nata, sushi, bibimbap, dumplings, thali, mezze
  dishName: 'Stroopwafel',    // shown on the menu and in the Recipe Book
  colors: ['#f2b632', '#1f4e8c'],
  blurb: 'One short, friendly sentence for the menu.',
  units: [ /* six units, see below */ ],
  stories: [ /* three tiny stories, see below */ ],
  script: null                // optional alphabet guide (copy one from ja/ko/zh/hi/ar.js)
});
```

## 3. Fill in the content

**Units.** Keep six units with these ids, in this order: `greetings`, `numbers`, `food`, `travel`, `family`, `daily`.

| | When `roman: false` | When `roman: true` |
|---|---|---|
| Word row | `[word, english, example, exampleEnglish]` | `[word, roman, english, example, exampleRoman, exampleEnglish]` |
| Phrase row | `[phrase, english]` | `[phrase, roman, english]` |

- To give more than one accepted meaning or reading, separate them with ` / `, for example `'sorry / excuse me'` or `'yon / shi'`.
- Anything in brackets in the English, like `(said by a man)`, is shown to learners but ignored when checking typed answers.
- In `noSpaces` languages, put `/` between words in phrases (`'お元気/ですか？'`). These marks become the word tiles in "Build the sentence" and are never shown on screen.

**Stories.** Each line is a string of tokens separated by `|`. A word token is written `word~gloss`, and punctuation has no `~`:

```js
['Ana~Ana|tiene~has|hambre~hunger|.', 'Ana is hungry.']             // roman: false
['ハナ~Hana|は~(topic)|...|。', 'Hana wa ...', 'Hana is hungry.']    // roman: true
```

Build stories only from the unit words, so they stay comprehensible input.

## 4. Load the file
Add one line to `site/index.html`, next to the other language scripts:

```html
<script src="data/nl.js"></script>
```

That's it. The language now appears on the menu, in the Recipe Book, the review queue, quizzes and stories.

**Accuracy:** use common, standard words and have a fluent speaker check every row before you publish.
