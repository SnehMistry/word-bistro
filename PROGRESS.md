# Word Bistro: 200 languages progress

**72 / 200 languages live** (10 Full Menu + 62 of 190 Tasting Menu).

To resume, find the first batch below with ⏳ entries, write those files (see `tools/TASTING_TEMPLATE.md`), then run:
```bash
node tools/validate.js <codes>   # must report 0 errors
git add site/data/<codes>.js node tools/build.js              # regenerates index, LANGUAGES.md, PROGRESS.mdnode tools/build.js              # regenerates index, LANGUAGES.md, PROGRESS.md node tools/build.js --git   # regenerates index, LANGUAGES.md, PROGRESS.md from reviewed files only
node tools/test-batch.js <codes> # browser tests (needs a local server, see file header)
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
- Batches are written by at most 2 helper agents (5 languages each). Every file is then reviewed by hand and validated before commit.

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
| `am` | Amharic | Ge'ez (Ethiopic) | ✅ live |
| `th` | Thai | Thai | ✅ live |

### Batch 3 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `jv` | Javanese 🧪 | Latin | ✅ live |
| `gu` | Gujarati | Gujarati | ✅ live |
| `kn` | Kannada | Kannada | ✅ live |
| `apc` | Levantine Arabic 🧪 | Arabic | ✅ live |
| `bho` | Bhojpuri 🧪 | Devanagari | ✅ live |
| `yo` | Yoruba 🧪 | Latin | ✅ live |
| `ps` | Pashto 🧪 | Arabic | ✅ live |
| `om` | Oromo 🧪 | Latin | ✅ live |
| `my` | Burmese 🧪 | Myanmar | ✅ live |
| `pl` | Polish | Latin | ✅ live |

### Batch 4 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `ln` | Lingala 🧪 | Latin | ✅ live |
| `or` | Odia 🧪 | Odia | ✅ live |
| `su` | Sundanese 🧪 | Latin | ✅ live |
| `uk` | Ukrainian | Cyrillic | ✅ live |
| `ml` | Malayalam | Malayalam | ✅ live |
| `uz` | Uzbek | Latin | ✅ live |
| `mai` | Maithili 🧪 | Devanagari | ✅ live |
| `sd` | Sindhi 🧪 | Arabic | ✅ live |
| `ne` | Nepali | Devanagari | ✅ live |
| `ig` | Igbo 🧪 | Latin | ✅ live |

### Batch 5 ✅

| Code | Language | Script | Status |
|---|---|---|---|
| `ary` | Moroccan Arabic 🧪 | Arabic | ✅ live |
| `lo` | Lao 🧪 | Lao | ✅ live |
| `ceb` | Cebuano 🧪 | Latin | ✅ live |
| `zu` | Zulu | Latin | ✅ live |
| `ro` | Romanian | Latin | ✅ live |
| `nl` | Dutch | Latin | ✅ live |
| `as` | Assamese 🧪 | Bengali–Assamese | ✅ live |
| `mg` | Malagasy 🧪 | Latin | ✅ live |
| `az` | Azerbaijani | Latin | ✅ live |
| `so` | Somali 🧪 | Latin | ✅ live |

### Batch 6 ⏳

| Code | Language | Script | Status |
|---|---|---|---|
| `wo` | Wolof 🧪 | Latin | ⏳ to do |
| `ak` | Twi (Akan) 🧪 | Latin | ⏳ to do |
| `xh` | Xhosa 🧪 | Latin | ✅ live |
| `si` | Sinhala | Sinhala | ⏳ to do |
| `af` | Afrikaans | Latin | ✅ live |
| `km` | Khmer 🧪 | Khmer | ⏳ to do |
| `kk` | Kazakh | Cyrillic | ✅ live |
| `ku` | Kurdish (Kurmanji) 🧪 | Latin | ⏳ to do |
| `bm` | Bambara 🧪 | Latin | ⏳ to do |
| `rw` | Kinyarwanda 🧪 | Latin | ⏳ to do |

### Batch 7 ⏳

| Code | Language | Script | Status |
|---|---|---|---|
| `ny` | Chichewa 🧪 | Latin | ⏳ to do |
| `sn` | Shona 🧪 | Latin | ⏳ to do |
| `st` | Sesotho 🧪 | Latin | ⏳ to do |
| `tn` | Setswana 🧪 | Latin | ⏳ to do |
| `hu` | Hungarian | Latin | ✅ live |
| `el` | Greek | Greek | ✅ live |
| `sv` | Swedish | Latin | ✅ live |
| `ht` | Haitian Creole 🧪 | Latin | ⏳ to do |
| `nan` | Taiwanese Hokkien 🧪 | Chinese (Traditional) | ⏳ to do |
| `rn` | Kirundi 🧪 | Latin | ⏳ to do |

### Batch 8 ⏳

| Code | Language | Script | Status |
|---|---|---|---|
| `cs` | Czech | Latin | ✅ live |
| `lg` | Luganda 🧪 | Latin | ⏳ to do |
| `ilo` | Ilocano 🧪 | Latin | ⏳ to do |
| `ug` | Uyghur 🧪 | Arabic | ⏳ to do |
| `ti` | Tigrinya 🧪 | Ge'ez (Ethiopic) | ⏳ to do |
| `ca` | Catalan | Latin | ✅ live |
| `sr` | Serbian | Cyrillic | ✅ live |
| `hil` | Hiligaynon 🧪 | Latin | ⏳ to do |
| `tg` | Tajik 🧪 | Cyrillic | ⏳ to do |
| `he` | Hebrew | Hebrew | ✅ live |

### Batch 9 ⏳

| Code | Language | Script | Status |
|---|---|---|---|
| `qu` | Quechua 🧪 | Latin | ⏳ to do |
| `bg` | Bulgarian | Cyrillic | ✅ live |
| `kri` | Krio 🧪 | Latin | ⏳ to do |
| `ki` | Kikuyu 🧪 | Latin | ⏳ to do |
| `sq` | Albanian | Latin | ✅ live |
| `hy` | Armenian | Armenian | ⏳ to do |
| `kab` | Kabyle 🧪 | Latin | ⏳ to do |
| `ee` | Ewe 🧪 | Latin | ⏳ to do |
| `tk` | Turkmen 🧪 | Latin | ⏳ to do |
| `kg` | Kikongo 🧪 | Latin | ⏳ to do |

### Batch 10 ⏳

| Code | Language | Script | Status |
|---|---|---|---|
| `gn` | Guarani 🧪 | Latin | ⏳ to do |
| `da` | Danish | Latin | ⏳ to do |
| `fi` | Finnish | Latin | ⏳ to do |
| `hr` | Croatian | Latin | ⏳ to do |
| `mn` | Mongolian | Cyrillic | ⏳ to do |
| `bo` | Tibetan 🧪 | Tibetan | ⏳ to do |
| `ckb` | Kurdish (Sorani) 🧪 | Arabic | ⏳ to do |
| `nso` | Northern Sotho 🧪 | Latin | ⏳ to do |
| `be` | Belarusian 🧪 | Cyrillic | ⏳ to do |
| `no` | Norwegian | Latin | ⏳ to do |

### Batch 11 ⏳

| Code | Language | Script | Status |
|---|---|---|---|
| `sk` | Slovak | Latin | ⏳ to do |
| `ky` | Kyrgyz 🧪 | Cyrillic | ⏳ to do |
| `tt` | Tatar 🧪 | Cyrillic | ⏳ to do |
| `gsw` | Swiss German 🧪 | Latin | ⏳ to do |
| `tzm` | Tamazight 🧪 | Tifinagh | ⏳ to do |
| `scn` | Sicilian 🧪 | Latin | ⏳ to do |
| `tpi` | Tok Pisin 🧪 | Latin | ⏳ to do |
| `ka` | Georgian | Georgian | ⏳ to do |
| `ts` | Tsonga 🧪 | Latin | ⏳ to do |
| `hmn` | Hmong 🧪 | Latin | ⏳ to do |

### Batch 12 ⏳

| Code | Language | Script | Status |
|---|---|---|---|
| `bem` | Bemba 🧪 | Latin | ⏳ to do |
| `war` | Waray 🧪 | Latin | ⏳ to do |
| `ban` | Balinese 🧪 | Latin | ⏳ to do |
| `lt` | Lithuanian | Latin | ⏳ to do |
| `jam` | Jamaican Patois 🧪 | Latin | ⏳ to do |
| `bik` | Central Bikol 🧪 | Latin | ⏳ to do |
| `sl` | Slovenian | Latin | ⏳ to do |
| `bs` | Bosnian | Latin | ⏳ to do |
| `ss` | Swati 🧪 | Latin | ⏳ to do |
| `gl` | Galician | Latin | ⏳ to do |

### Batch 13 ⏳

| Code | Language | Script | Status |
|---|---|---|---|
| `pam` | Kapampangan 🧪 | Latin | ⏳ to do |
| `kok` | Konkani 🧪 | Devanagari | ⏳ to do |
| `mk` | Macedonian | Cyrillic | ⏳ to do |
| `lv` | Latvian | Latin | ⏳ to do |
| `ay` | Aymara 🧪 | Latin | ⏳ to do |
| `nd` | Northern Ndebele 🧪 | Latin | ⏳ to do |
| `nds` | Low German 🧪 | Latin | ⏳ to do |
| `ga` | Irish | Latin | ⏳ to do |
| `nah` | Nahuatl 🧪 | Latin | ⏳ to do |
| `ce` | Chechen 🧪 | Cyrillic | ⏳ to do |

### Batch 14 ⏳

| Code | Language | Script | Status |
|---|---|---|---|
| `yi` | Yiddish 🧪 | Hebrew | ⏳ to do |
| `sco` | Scots 🧪 | Latin | ⏳ to do |
| `ve` | Venda 🧪 | Latin | ⏳ to do |
| `et` | Estonian | Latin | ⏳ to do |
| `sc` | Sardinian 🧪 | Latin | ⏳ to do |
| `quc` | K'iche' 🧪 | Latin | ⏳ to do |
| `tet` | Tetum 🧪 | Latin | ⏳ to do |
| `eo` | Esperanto | Latin | ⏳ to do |
| `rom` | Romani 🧪 | Latin | ⏳ to do |
| `cy` | Welsh | Latin | ⏳ to do |

### Batch 15 ⏳

| Code | Language | Script | Status |
|---|---|---|---|
| `eu` | Basque | Latin | ⏳ to do |
| `yua` | Yucatec Maya 🧪 | Latin | ⏳ to do |
| `lb` | Luxembourgish 🧪 | Latin | ⏳ to do |
| `fj` | Fijian 🧪 | Latin | ⏳ to do |
| `mt` | Maltese 🧪 | Latin | ⏳ to do |
| `sm` | Samoan 🧪 | Latin | ⏳ to do |
| `fy` | West Frisian 🧪 | Latin | ⏳ to do |
| `oc` | Occitan 🧪 | Latin | ⏳ to do |
| `ryu` | Okinawan 🧪 | Japanese kana & kanji | ⏳ to do |
| `is` | Icelandic | Latin | ⏳ to do |

### Batch 16 ⏳

| Code | Language | Script | Status |
|---|---|---|---|
| `ast` | Asturian 🧪 | Latin | ⏳ to do |
| `pap` | Papiamento 🧪 | Latin | ⏳ to do |
| `arn` | Mapudungun 🧪 | Latin | ⏳ to do |
| `to` | Tongan 🧪 | Latin | ⏳ to do |
| `br` | Breton 🧪 | Latin | ⏳ to do |
| `bi` | Bislama 🧪 | Latin | ⏳ to do |
| `mi` | Māori | Latin | ⏳ to do |
| `nv` | Navajo 🧪 | Latin | ⏳ to do |
| `co` | Corsican 🧪 | Latin | ⏳ to do |
| `cr` | Plains Cree 🧪 | Latin | ⏳ to do |

### Batch 17 ⏳

| Code | Language | Script | Status |
|---|---|---|---|
| `gil` | Kiribati 🧪 | Latin | ⏳ to do |
| `lad` | Ladino 🧪 | Latin | ⏳ to do |
| `ty` | Tahitian 🧪 | Latin | ⏳ to do |
| `fo` | Faroese 🧪 | Latin | ⏳ to do |
| `rm` | Romansh 🧪 | Latin | ⏳ to do |
| `ch` | Chamorro 🧪 | Latin | ⏳ to do |
| `mh` | Marshallese 🧪 | Latin | ⏳ to do |
| `kl` | Greenlandic 🧪 | Latin | ⏳ to do |
| `gd` | Scottish Gaelic 🧪 | Latin | ⏳ to do |
| `oj` | Ojibwe 🧪 | Latin | ⏳ to do |

### Batch 18 ⏳

| Code | Language | Script | Status |
|---|---|---|---|
| `iu` | Inuktitut 🧪 | Canadian syllabics | ⏳ to do |
| `sa` | Sanskrit 🧪 | Devanagari | ⏳ to do |
| `se` | Northern Sámi 🧪 | Latin | ⏳ to do |
| `rar` | Cook Islands Māori 🧪 | Latin | ⏳ to do |
| `haw` | Hawaiian 🧪 | Latin | ⏳ to do |
| `hsb` | Upper Sorbian 🧪 | Latin | ⏳ to do |
| `cho` | Choctaw 🧪 | Latin | ⏳ to do |
| `tok` | Toki Pona 🧪 | Latin | ⏳ to do |
| `kw` | Cornish 🧪 | Latin | ⏳ to do |
| `chr` | Cherokee 🧪 | Cherokee syllabary | ⏳ to do |

### Batch 19 ⏳

| Code | Language | Script | Status |
|---|---|---|---|
| `lkt` | Lakota 🧪 | Latin | ⏳ to do |
| `gv` | Manx 🧪 | Latin | ⏳ to do |
| `ain` | Ainu 🧪 | Japanese kana & kanji | ⏳ to do |
| `ia` | Interlingua 🧪 | Latin | ⏳ to do |
| `jbo` | Lojban 🧪 | Latin | ⏳ to do |
| `la` | Latin 🧪 | Latin | ⏳ to do |
| `grc` | Ancient Greek 🧪 | Greek | ⏳ to do |
| `pi` | Pali 🧪 | Latin | ⏳ to do |
| `ang` | Old English 🧪 | Latin | ⏳ to do |
| `non` | Old Norse 🧪 | Latin | ⏳ to do |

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
