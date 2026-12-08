/* K'iche' (Guatemala) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Spelling: ALMG standard alphabet (' after a consonant = glottalised/"popped" sound, e.g. k', q', tz', b'; ' after a vowel = glottal stop).
   Spoken forms vary between towns; a few common alternatives are given in brackets (e.g. two = keb' or ka'ib'). */
WordBistro.addLanguage({
  code: 'quc', name: "K'iche'", native: "K'iche'", speech: '', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['saqarik', 'good morning (lit. it has dawned)'],
        ["xok aq'ab'", 'good evening / good night (lit. night has come)'],
        ['maltyox', 'thank you'],
        ["je'", 'yes'],
        ['mana', 'no'],
        ['utz', 'good / well'],
        ['in', 'I / me'],
        ['at', 'you (one person)'],
        ["are'", 'he / she'],
        ['achi', 'man'],
        ['ixoq', 'woman'],
        ["ak'al", 'child'],
        ['nan', 'mother'],
        ['tat', 'father / sir'],
        ['winaq', 'person / people'],
        ["tz'i'", 'dog'],
        ['ja', 'house'],
        ["q'ij", 'sun / day']
      ],
      phrases: [
        ['La utz awach?', 'How are you? (lit. is your face well?)'],
        ['Utz, maltyox.', "I'm fine, thank you. (lit. good, thanks)"],
        ["Jas ab'i'?", 'What is your name?'],
        ["Nub'i' Juan.", 'My name is Juan.'],
        ['Saqarik, tat!', 'Good morning, sir!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['jun', 'one'],
        ["keb'", "two (also ka'ib')"],
        ["oxib'", 'three'],
        ["kajib'", 'four'],
        ["job'", "five (also job'ib')"],
        ["waqib'", 'six'],
        ["wuqub'", 'seven'],
        ["wajxaqib'", 'eight'],
        ["b'elejeb'", 'nine'],
        ['lajuj', 'ten'],
        ["ja'", 'water'],
        ['wa', 'food / tortilla'],
        ['ixim', 'maize / corn'],
        ["kinaq'", 'beans'],
        ['kamik', 'today'],
        ["chwe'q", 'tomorrow']
      ],
      phrases: [
        ['Utz ri wa.', 'The food is good.'],
        ["K'o ja'?", 'Is there water?'],
        ["Utz ri ja'.", 'The water is good.'],
        ['Nim ri ja.', 'The house is big.'],
        ["Jun, keb', oxib'!", 'One, two, three!']
      ] }
  ],
  stories: [
    { title: 'Utz ri wa', en: 'The food is good', lines: [
      ["Saqarik~good morning|!|Nub'i'~my name (is)|Juan~Juan|.", 'Good morning! My name is Juan.'],
      ['La~(question word)|utz~good / well|awach~your face (= you)|?', 'How are you?'],
      ['Utz~good / well|,|maltyox~thank you|.', "I'm fine, thank you."],
      ["K'o~there is|ja'~water|.|Utz~good|ri~the|wa~food|!", 'There is water. The food is good!']
    ] }
  ]
});
