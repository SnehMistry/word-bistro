## Setup (done)
- ✅ 200-language list in `tools/languages.js`, which generates `LANGUAGES.md`
- ✅ Menu redesign: regional collapsible sections, search, filters (region, script, menu type, has audio) and Chef's Recommendations
- ✅ Lazy loading: `site/data/index.js` is the menu index, and language files load only when opened
- ✅ Noto fonts load per script only when needed, RTL comes from the index, and speaker buttons hide when the device has no voice
- ✅ Reusable SVG dish kit in `site/js/icons.js`
- ✅ Tasting Menu support (2 courses) with badges and "Beta: help us check"
- ✅ Validator `tools/validate.js` and browser test `tools/test-batch.js`

## Decisions
- English isn't on the menu because it's the teaching language.
- The "East Asia" section is called **East & Central Asia** so Kazakh, Uzbek, Mongolian, Tibetan and similar languages have a home. Armenian and Georgian are in Europe.
- Languages with fewer resources, plus every Tasting Menu language not reviewed by a native speaker, are flagged 🧪 **Beta**. Big national languages written with high confidence are not flagged, but they still carry the general "not yet checked by a native speaker" note in their data file.
- Batches are written by at most 2 helper agents at a time (5–6 languages each), alongside files I wrote myself. Every file is then reviewed by hand and validated before commit.

## Swaps (accuracy rule: if a language can't be written confidently, pick another)
- **Aymara → Dholuo (Luo)** and **Mapudungun → Fula (Fulfulde) → Neapolitan**. Aymara and Mapudungun were left out because the core phrases couldn't be written with confidence. Fula (about 37M speakers) was the biggest gap in the list.
- **Tamazight → Algerian Arabic** and **Kikongo → Sudanese Arabic**. Tamazight couldn't reach the minimum with confident items, and "Kikongo" mixes two different varieties (Kituba and Kikongo proper). Both replacements are large languages that were missing from the list (about 36M and 37M speakers).
- **Fula → Neapolitan.** Fula couldn't be written in one variety with confidence: numbers, greetings and core phrases differ between Pulaar and Fulfulde.
- **Marshallese → Wu Chinese (Shanghainese)**, **Kiribati → Hakka**, **Cook Islands Māori → Iraqi Arabic**. The three Pacific languages couldn't reach 10 confident phrases (spelling of special letters and glottal stops varies). The replacements are large languages that were missing from the list.

## Status
- ✅ **All 200 languages are live** (10 Full Menu + 190 Tasting Menu). Every file passes `validate.js`. The final regression run passed `test-batch.js` on all 200 languages, plus the original end-to-end suite.
- ✅ README.md, HOW_TO_PUBLISH.md and ADDING_A_LANGUAGE.md were updated for the new format, lazy loading and the tools.
- Swapped in for accuracy: 7 languages (see Swaps above). Every Tasting Menu language still needs a native speaker's check.
