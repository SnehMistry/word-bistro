/* Greenlandic (Kalaallisut, West Greenlandic) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Spelling: modern orthography (1973 reform). q = a k-sound made further back in the throat; double letters are long.
   Numbers: in everyday life, Greenlanders mostly use Danish numbers above about three (en, to, tre … ti).
   The traditional Greenlandic numbers for 1–10 are given here; the forms for 7–9 are built from "six" and are less used today (9 is also said arfineq-sisamat). */
WordBistro.addLanguage({
  code: 'kl', name: 'Greenlandic', native: 'Kalaallisut', speech: '', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['aluu', 'hello (informal)'],
        ['inuulluarit', 'goodbye (to one person, lit. live well)'],
        ['sinilluarit', 'good night (lit. sleep well)'],
        ['qujanaq', 'thank you'],
        ['aap', 'yes'],
        ['naamik', 'no'],
        ['utoqqatserpunga', "sorry (lit. I'm sorry)"],
        ['ajunngilaq', "it's fine / it's good (lit. it is not bad)"],
        ['uanga', 'I / me'],
        ['illit', 'you (one person)'],
        ['ikinngut', 'friend'],
        ['angut', 'man'],
        ['arnaq', 'woman'],
        ['meeraq', 'child'],
        ['inuk', 'person'],
        ['qimmeq', 'dog'],
        ['illu', 'house']
      ],
      phrases: [
        ['Aluu, ikinngut!', 'Hello, friend!'],
        ['Qanoq ippit?', 'How are you?'],
        ['Ajunngilanga, qujanaq.', "I'm fine, thank you."],
        ['Qanoq ateqarpit?', 'What is your name?'],
        ['Nukamik ateqarpunga.', 'My name is Nuka.'],
        ['Paasinngilara.', "I don't understand (it)."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ataaseq', 'one'],
        ['marluk', 'two'],
        ['pingasut', 'three'],
        ['sisamat', 'four'],
        ['tallimat', 'five'],
        ['arfinillit', 'six'],
        ['arfineq-marluk', 'seven'],
        ['arfineq-pingasut', 'eight'],
        ['qulaaluat', 'nine'],
        ['qulit', 'ten'],
        ['imeq', 'water'],
        ['nerisassat', 'food'],
        ['mamaqaaq', "delicious (lit. it's very tasty)"],
        ['kaffi', 'coffee'],
        ['neqi', 'meat'],
        ['aalisagaq', 'fish'],
        ['ullumi', 'today'],
        ['aqagu', 'tomorrow']
      ],
      phrases: [
        ['Kaffi mamaqaaq.', 'The coffee is delicious.'],
        ['Neqi mamaqaaq!', 'The meat is delicious!'],
        ['Qujanaq, mamaqaaq!', 'Thank you, it was delicious! (said after a meal)'],
        ['Ataaseq, marluk, pingasut!', 'One, two, three!']
      ] }
  ],
  stories: [
    { title: 'Kaffi mamaqaaq', en: 'The coffee is delicious', lines: [
      ['Aluu~hello|!|Nukamik~Nuka (as name)|ateqarpunga~I am named|.', 'Hello! My name is Nuka.'],
      ['Qanoq~how|ippit~are you|?|Ajunngilanga~I am fine|.', 'How are you? I am fine.'],
      ['Kaffi~coffee|mamaqaaq~is very tasty|!', 'The coffee is delicious!'],
      ['Qujanaq~thank you|!|Inuulluarit~goodbye (live well)|!', 'Thank you! Goodbye!']
    ] }
  ]
});
