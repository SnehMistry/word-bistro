# 🍽️ Word Bistro

**A cosy, free language-learning bistro.** Ten languages are served in small daily portions, with no account, no ads and no tracking.

### 👉 Live site: https://snehmistry.github.io/word-bistro/

Word Bistro is built on research about how people actually learn languages:

- **Spaced repetition:** flip-card reviews on an SM-2 schedule, with a "Due today" queue.
- **Active recall:** type the answer, multiple choice, listen and pick, and build the sentence from word tiles.
- **Most common words first:** six beginner courses (greetings, numbers, food, travel, family and daily life).
- **Comprehensible input:** three tiny stories per language, with tap-a-word translations.
- **Listening and shadowing:** every word and sentence is read aloud by your browser's free voices, and Chrome and Edge can check your pronunciation.
- **Small daily habits:** a daily goal that fills a cooking pot, streaks with chef's-hat levels, "spoons" as XP, and a 5-minute daily session.

**Languages on the menu:** Spanish (paella), French (croissant), German (pretzel), Italian (pizza), Portuguese (pastel de nata), Japanese (sushi), Korean (bibimbap), Mandarin Chinese (dumplings), Hindi (thali) and Arabic (mezze). Japanese, Korean, Chinese, Hindi and Arabic each include a script guide.

## How it's made
- Plain HTML, CSS and vanilla JavaScript: no build step, no server, no API keys.
- Progress is saved in your browser's `localStorage`. You can export and import it on the Progress page.
- All artwork is original SVG and CSS. Fonts come from Google Fonts.
- Works on phones and desktops, with a candle-lit evening theme, and respects reduced-motion settings.

## Project layout
| Path | What it is |
|---|---|
| `site/` | The website. This is the only folder published to GitHub Pages. |
| `site/data/` | One file per language. |
| `METHOD.md` | The research behind the method, with sources. |
| `ADDING_A_LANGUAGE.md` | How to add a new language. |
| `HOW_TO_PUBLISH.md` | How to update the live site. |

To run it locally: `cd site && python3 -m http.server`, then open http://localhost:8000.

Content is a beginner starter set. Corrections from native speakers are very welcome!
