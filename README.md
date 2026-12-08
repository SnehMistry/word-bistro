# 🍽️ Word Bistro

**A cosy, free language-learning bistro with 200 languages on the menu.** It has no account, no ads and no tracking.

### 👉 Live site: https://snehmistry.github.io/word-bistro/

Word Bistro is built on research about how people actually learn languages:

- **Spaced repetition:** flip-card reviews on an SM-2 schedule, with a "Due today" queue across every language you've started.
- **Active recall:** type the answer, multiple choice, listen and pick, and build the sentence from word tiles.
- **Most common words first:** greetings, numbers, food and everyday phrases come before anything else.
- **Comprehensible input:** tiny stories with tap-a-word translations.
- **Listening and shadowing:** words and sentences are read aloud by your browser's free voices, where your device has one.
- **Small daily habits:** a daily goal that fills a cooking pot, streaks with chef's-hat levels, "spoons" as XP, and a 5-minute daily session.

## The menu
| | What you get | Languages |
|---|---|---|
| 🍽️ **Full Menu** | 6 courses (greetings, numbers, food, travel, family, daily life), 3 stories and a script guide where needed | Spanish, French, German, Italian, Portuguese, Japanese, Korean, Mandarin Chinese, Hindi, Arabic |
| 🥄 **Tasting Menu** | 2 courses (essentials, then numbers/food/everyday): about 30 words, about 12 phrases, romanisation where needed, 1 tap-a-word story and a script intro for non-Latin scripts | 190 more, from Bengali and Swahili to Hawaiian, Latin and Toki Pona |

The full list, ordered by number of speakers and with sources, is in [LANGUAGES.md](LANGUAGES.md).

- **Find a language:** search by English or native name, filter by region, script, menu type or "has audio", or start from **Chef's Recommendations**.
- **🧪 Beta: help us check.** Tasting Menu files were written carefully from common, standard words, but most haven't yet been checked by a native speaker. Every Beta language links to the project's GitHub Issues, so please send corrections!
- **No voice?** If your device has no voice for a language, the speaker buttons hide and the page shows "No voice on this device", and listening questions switch to reading.

## How it's made
- Plain HTML, CSS and vanilla JavaScript: no build step for the site, no server, no API keys.
- **Lazy loading:** the page loads a small menu index (`site/data/index.js`). Each language's file loads only when you open it.
- **Fonts on demand:** the right Noto font is fetched only when a language that needs it is opened. Right-to-left scripts (Arabic, Hebrew, Persian, Urdu, Yiddish and others) are fully supported.
- **Art:** original SVG dishes for the Full Menu, plus a reusable "dish kit" (bowls, noodles, skewers, dumplings…) for the rest. No flags: languages aren't countries.
- Progress is saved in your browser's `localStorage`. You can export and import it on the Progress page.
- Works on phones and desktops, with a candle-lit evening theme, and respects reduced-motion settings.

## Project layout
| Path | What it is |
|---|---|
| `site/` | The website. This is the only folder published to GitHub Pages. |
| `site/data/` | `index.js` (the generated menu index) plus one file per language. |
| `tools/languages.js` | The master list of 200 languages: names, region, script, speakers, voice, badges and dish. |
| `tools/build.js` | Regenerates `site/data/index.js`, `LANGUAGES.md` and `PROGRESS.md` from the master list. |
| `tools/validate.js` | Checks language files for format and content mistakes. |
| `tools/test-batch.js` | Browser tests: menu, search, filters, a full lesson per language, phone width and console errors. |
| `METHOD.md` | The research behind the method, with sources. |
| `ADDING_A_LANGUAGE.md` | How to add or fix a language. |
| `HOW_TO_PUBLISH.md` | How to update the live site. |
| `PROGRESS.md` | Build log of the 200-language expansion. |

To run it locally: `cd site && python3 -m http.server`, then open http://localhost:8000.

Content is a beginner starter set. Corrections from native speakers are very welcome!
