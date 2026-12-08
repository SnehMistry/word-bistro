# Word Bistro: 200 languages progress

**200 / 200 languages live** (10 Full Menu + 190 of 190 Tasting Menu).

To resume, find the first batch below with ⏳ entries, write those files (see `tools/TASTING_TEMPLATE.md`), then run:
```bash
node tools/validate.js <codes>          # must report 0 errors
git add site/data/<codes>.js            # stage the reviewed files
node tools/build.js --git                # regenerates index, LANGUAGES.md, PROGRESS.md (reviewed files only)
node tools/test-batch.js <codes>        # browser tests (needs a local server, see file header)
git add -A && git commit -m "Batch N: ..." && git push
```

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

## Batches (Tasting Menu, most-spoken first)


### Batch 1 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `bn` | Bengali | Bengali–Assamese | ✅ live |
| `id` | Indonesian | Latin | ✅ live |
| `ur` | Urdu | Arabic | ✅ live |
| `ru` | Russian | Cyrillic | ✅ live |
| `pa` | Punjabi | Gurmukhi | ✅ live |
| `pcm` | Nigerian Pidgin 🧪 | Latin | ✅ live |
| `arz` | Egyptian Arabic 🧪 | Arabic | ✅ live |
| `mr` | Marathi | Devanagari | ✅ live |
| `vi` | Vietnamese | Latin | ✅ live |
| `te` | Telugu | Telugu | ✅ live |

### Batch 2 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `sw` | Swahili | Latin | ✅ live |
| `ha` | Hausa 🧪 | Latin | ✅ live |
| `tr` | Turkish | Latin | ✅ live |
| `tl` | Filipino (Tagalog) | Latin | ✅ live |
| `ta` | Tamil | Tamil | ✅ live |
| `yue` | Cantonese | Chinese (Traditional) | ✅ live |
| `fa` | Persian | Arabic | ✅ live |
| `ms` | Malay | Latin | ✅ live |
| `wuu` | Wu Chinese (Shanghainese) 🧪 | Chinese (Simplified) | ✅ live |
| `am` | Amharic | Ge'ez (Ethiopic) | ✅ live |

### Batch 3 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `th` | Thai | Thai | ✅ live |
| `jv` | Javanese 🧪 | Latin | ✅ live |
| `gu` | Gujarati | Gujarati | ✅ live |
| `kn` | Kannada | Kannada | ✅ live |
| `apc` | Levantine Arabic 🧪 | Arabic | ✅ live |
| `bho` | Bhojpuri 🧪 | Devanagari | ✅ live |
| `yo` | Yoruba 🧪 | Latin | ✅ live |
| `ps` | Pashto 🧪 | Arabic | ✅ live |
| `om` | Oromo 🧪 | Latin | ✅ live |
| `hak` | Hakka 🧪 | Chinese (Traditional) | ✅ live |

### Batch 4 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `my` | Burmese 🧪 | Myanmar | ✅ live |
| `pl` | Polish | Latin | ✅ live |
| `ln` | Lingala 🧪 | Latin | ✅ live |
| `or` | Odia 🧪 | Odia | ✅ live |
| `su` | Sundanese 🧪 | Latin | ✅ live |
| `uk` | Ukrainian | Cyrillic | ✅ live |
| `ml` | Malayalam | Malayalam | ✅ live |
| `apd` | Sudanese Arabic 🧪 | Arabic | ✅ live |
| `arq` | Algerian Arabic 🧪 | Arabic | ✅ live |
| `uz` | Uzbek | Latin | ✅ live |

### Batch 5 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `mai` | Maithili 🧪 | Devanagari | ✅ live |
| `sd` | Sindhi 🧪 | Arabic | ✅ live |
| `ne` | Nepali | Devanagari | ✅ live |
| `ig` | Igbo 🧪 | Latin | ✅ live |
| `ary` | Moroccan Arabic 🧪 | Arabic | ✅ live |
| `lo` | Lao 🧪 | Lao | ✅ live |
| `acm` | Iraqi Arabic 🧪 | Arabic | ✅ live |
| `ceb` | Cebuano 🧪 | Latin | ✅ live |
| `zu` | Zulu | Latin | ✅ live |
| `ro` | Romanian | Latin | ✅ live |

### Batch 6 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `nl` | Dutch | Latin | ✅ live |
| `as` | Assamese 🧪 | Bengali–Assamese | ✅ live |
| `mg` | Malagasy 🧪 | Latin | ✅ live |
| `az` | Azerbaijani | Latin | ✅ live |
| `so` | Somali 🧪 | Latin | ✅ live |
| `wo` | Wolof 🧪 | Latin | ✅ live |
| `ak` | Twi (Akan) 🧪 | Latin | ✅ live |
| `xh` | Xhosa 🧪 | Latin | ✅ live |
| `si` | Sinhala | Sinhala | ✅ live |
| `af` | Afrikaans | Latin | ✅ live |

### Batch 7 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `km` | Khmer 🧪 | Khmer | ✅ live |
| `kk` | Kazakh | Cyrillic | ✅ live |
| `ku` | Kurdish (Kurmanji) 🧪 | Latin | ✅ live |
| `bm` | Bambara 🧪 | Latin | ✅ live |
| `rw` | Kinyarwanda 🧪 | Latin | ✅ live |
| `ny` | Chichewa 🧪 | Latin | ✅ live |
| `sn` | Shona 🧪 | Latin | ✅ live |
| `st` | Sesotho 🧪 | Latin | ✅ live |
| `tn` | Setswana 🧪 | Latin | ✅ live |
| `hu` | Hungarian | Latin | ✅ live |

### Batch 8 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `el` | Greek | Greek | ✅ live |
| `sv` | Swedish | Latin | ✅ live |
| `ht` | Haitian Creole 🧪 | Latin | ✅ live |
| `nan` | Taiwanese Hokkien 🧪 | Chinese (Traditional) | ✅ live |
| `rn` | Kirundi 🧪 | Latin | ✅ live |
| `cs` | Czech | Latin | ✅ live |
| `lg` | Luganda 🧪 | Latin | ✅ live |
| `ilo` | Ilocano 🧪 | Latin | ✅ live |
| `ug` | Uyghur 🧪 | Arabic | ✅ live |
| `ti` | Tigrinya 🧪 | Ge'ez (Ethiopic) | ✅ live |

### Batch 9 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `ca` | Catalan | Latin | ✅ live |
| `sr` | Serbian | Cyrillic | ✅ live |
| `hil` | Hiligaynon 🧪 | Latin | ✅ live |
| `tg` | Tajik 🧪 | Cyrillic | ✅ live |
| `he` | Hebrew | Hebrew | ✅ live |
| `qu` | Quechua 🧪 | Latin | ✅ live |
| `bg` | Bulgarian | Cyrillic | ✅ live |
| `kri` | Krio 🧪 | Latin | ✅ live |
| `ki` | Kikuyu 🧪 | Latin | ✅ live |
| `sq` | Albanian | Latin | ✅ live |

### Batch 10 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `hy` | Armenian | Armenian | ✅ live |
| `kab` | Kabyle 🧪 | Latin | ✅ live |
| `ee` | Ewe 🧪 | Latin | ✅ live |
| `tk` | Turkmen 🧪 | Latin | ✅ live |
| `gn` | Guarani 🧪 | Latin | ✅ live |
| `da` | Danish | Latin | ✅ live |
| `fi` | Finnish | Latin | ✅ live |
| `hr` | Croatian | Latin | ✅ live |
| `mn` | Mongolian | Cyrillic | ✅ live |
| `bo` | Tibetan 🧪 | Tibetan | ✅ live |

### Batch 11 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `ckb` | Kurdish (Sorani) 🧪 | Arabic | ✅ live |
| `nap` | Neapolitan 🧪 | Latin | ✅ live |
| `nso` | Northern Sotho 🧪 | Latin | ✅ live |
| `be` | Belarusian 🧪 | Cyrillic | ✅ live |
| `no` | Norwegian | Latin | ✅ live |
| `sk` | Slovak | Latin | ✅ live |
| `ky` | Kyrgyz 🧪 | Cyrillic | ✅ live |
| `tt` | Tatar 🧪 | Cyrillic | ✅ live |
| `gsw` | Swiss German 🧪 | Latin | ✅ live |
| `luo` | Dholuo 🧪 | Latin | ✅ live |

### Batch 12 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `scn` | Sicilian 🧪 | Latin | ✅ live |
| `tpi` | Tok Pisin 🧪 | Latin | ✅ live |
| `ka` | Georgian | Georgian | ✅ live |
| `ts` | Tsonga 🧪 | Latin | ✅ live |
| `hmn` | Hmong 🧪 | Latin | ✅ live |
| `bem` | Bemba 🧪 | Latin | ✅ live |
| `war` | Waray 🧪 | Latin | ✅ live |
| `ban` | Balinese 🧪 | Latin | ✅ live |
| `lt` | Lithuanian | Latin | ✅ live |
| `jam` | Jamaican Patois 🧪 | Latin | ✅ live |

### Batch 13 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `bik` | Central Bikol 🧪 | Latin | ✅ live |
| `sl` | Slovenian | Latin | ✅ live |
| `bs` | Bosnian | Latin | ✅ live |
| `ss` | Swati 🧪 | Latin | ✅ live |
| `gl` | Galician | Latin | ✅ live |
| `pam` | Kapampangan 🧪 | Latin | ✅ live |
| `kok` | Konkani 🧪 | Devanagari | ✅ live |
| `mk` | Macedonian | Cyrillic | ✅ live |
| `lv` | Latvian | Latin | ✅ live |
| `nd` | Northern Ndebele 🧪 | Latin | ✅ live |

### Batch 14 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `nds` | Low German 🧪 | Latin | ✅ live |
| `ga` | Irish | Latin | ✅ live |
| `nah` | Nahuatl 🧪 | Latin | ✅ live |
| `ce` | Chechen 🧪 | Cyrillic | ✅ live |
| `yi` | Yiddish 🧪 | Hebrew | ✅ live |
| `sco` | Scots 🧪 | Latin | ✅ live |
| `ve` | Venda 🧪 | Latin | ✅ live |
| `et` | Estonian | Latin | ✅ live |
| `sc` | Sardinian 🧪 | Latin | ✅ live |
| `quc` | K'iche' 🧪 | Latin | ✅ live |

### Batch 15 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `tet` | Tetum 🧪 | Latin | ✅ live |
| `eo` | Esperanto | Latin | ✅ live |
| `rom` | Romani 🧪 | Latin | ✅ live |
| `cy` | Welsh | Latin | ✅ live |
| `eu` | Basque | Latin | ✅ live |
| `yua` | Yucatec Maya 🧪 | Latin | ✅ live |
| `lb` | Luxembourgish 🧪 | Latin | ✅ live |
| `fj` | Fijian 🧪 | Latin | ✅ live |
| `mt` | Maltese 🧪 | Latin | ✅ live |
| `sm` | Samoan 🧪 | Latin | ✅ live |

### Batch 16 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `fy` | West Frisian 🧪 | Latin | ✅ live |
| `oc` | Occitan 🧪 | Latin | ✅ live |
| `ryu` | Okinawan 🧪 | Japanese kana & kanji | ✅ live |
| `is` | Icelandic | Latin | ✅ live |
| `ast` | Asturian 🧪 | Latin | ✅ live |
| `pap` | Papiamento 🧪 | Latin | ✅ live |
| `to` | Tongan 🧪 | Latin | ✅ live |
| `br` | Breton 🧪 | Latin | ✅ live |
| `bi` | Bislama 🧪 | Latin | ✅ live |
| `mi` | Māori | Latin | ✅ live |

### Batch 17 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `nv` | Navajo 🧪 | Latin | ✅ live |
| `co` | Corsican 🧪 | Latin | ✅ live |
| `cr` | Plains Cree 🧪 | Latin | ✅ live |
| `lad` | Ladino 🧪 | Latin | ✅ live |
| `ty` | Tahitian 🧪 | Latin | ✅ live |
| `fo` | Faroese 🧪 | Latin | ✅ live |
| `rm` | Romansh 🧪 | Latin | ✅ live |
| `ch` | Chamorro 🧪 | Latin | ✅ live |
| `kl` | Greenlandic 🧪 | Latin | ✅ live |
| `gd` | Scottish Gaelic 🧪 | Latin | ✅ live |

### Batch 18 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `oj` | Ojibwe 🧪 | Latin | ✅ live |
| `iu` | Inuktitut 🧪 | Canadian syllabics | ✅ live |
| `sa` | Sanskrit 🧪 | Devanagari | ✅ live |
| `se` | Northern Sámi 🧪 | Latin | ✅ live |
| `haw` | Hawaiian 🧪 | Latin | ✅ live |
| `hsb` | Upper Sorbian 🧪 | Latin | ✅ live |
| `cho` | Choctaw 🧪 | Latin | ✅ live |
| `tok` | Toki Pona 🧪 | Latin | ✅ live |
| `kw` | Cornish 🧪 | Latin | ✅ live |
| `chr` | Cherokee 🧪 | Cherokee syllabary | ✅ live |

### Batch 19 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `lkt` | Lakota 🧪 | Latin | ✅ live |
| `gv` | Manx 🧪 | Latin | ✅ live |
| `ain` | Ainu 🧪 | Japanese kana & kanji | ✅ live |
| `ia` | Interlingua 🧪 | Latin | ✅ live |
| `jbo` | Lojban 🧪 | Latin | ✅ live |
| `la` | Latin 🧪 | Latin | ✅ live |
| `grc` | Ancient Greek 🧪 | Greek | ✅ live |
| `pi` | Pali 🧪 | Latin | ✅ live |
| `ang` | Old English 🧪 | Latin | ✅ live |
| `non` | Old Norse 🧪 | Latin | ✅ live |

## Full Menu (done)

- ✅ `zh` Mandarin Chinese
- ✅ `hi` Hindi
- ✅ `es` Spanish
- ✅ `ar` Arabic
- ✅ `fr` French
- ✅ `pt` Portuguese
- ✅ `de` German
- ✅ `ja` Japanese
- ✅ `ko` Korean
- ✅ `it` Italian
