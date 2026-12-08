/* Welsh (Cymraeg) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'cy', name: 'Welsh', native: 'Cymraeg', speech: 'cy-GB', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['helo', 'hello'],
        ['hwyl fawr', 'goodbye'],
        ['diolch', 'thank you'],
        ['os gwelwch yn dda', 'please'],
        ['ie', 'yes'],
        ['na', 'no'],
        ['sori', 'sorry'],
        ['esgusodwch fi', 'excuse me'],
        ['bore da', 'good morning'],
        ['nos da', 'good night'],
        ['ffrind', 'friend'],
        ['fi', 'I / me'],
        ['ti', 'you (informal)'],
        ['da', 'good'],
        ['dyn', 'man'],
        ['menyw', 'woman']
      ],
      phrases: [
        ['Sut wyt ti?', 'How are you?'],
        ['Da iawn, diolch.', "I'm fine, thank you. (lit. very good, thanks)"],
        ['Beth yw dy enw di?', 'What is your name?'],
        ['Rhys ydw i.', "My name is Rhys. (lit. Rhys am I)"],
        ['Braf cwrdd â ti.', 'Nice to meet you.'],
        ['Dw i ddim yn deall.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['un', 'one'],
        ['dau', 'two'],
        ['tri', 'three'],
        ['pedwar', 'four'],
        ['pump', 'five'],
        ['chwech', 'six'],
        ['saith', 'seven'],
        ['wyth', 'eight'],
        ['naw', 'nine'],
        ['deg', 'ten'],
        ['dŵr', 'water'],
        ['bwyd', 'food'],
        ['blasus', 'delicious / tasty'],
        ['bara', 'bread'],
        ['te', 'tea'],
        ['heddiw', 'today'],
        ['yfory', 'tomorrow']
      ],
      phrases: [
        ['Faint yw e?', 'How much is it?'],
        ['Ble mae\'r tŷ bach?', 'Where is the toilet? (lit. the little house)'],
        ['Mae eisiau bwyd arna i.', "I'm hungry."],
        ['Dŵr, os gwelwch yn dda.', 'Water, please.'],
        ['Wela i di yfory!', 'See you tomorrow!'],
        ['Mae\'n flasus iawn!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Mae eisiau bwyd ar Rhys', en: 'Rhys is hungry', lines: [
      ['Helo~hello|!|Rhys~Rhys|ydw~am|i~I|.', "Hello! I'm Rhys."],
      ['Mae~(there) is|eisiau~need of|bwyd~food|arna i~on me|.', "I'm hungry."],
      ['Te~tea|a~and|bara~bread|,|os gwelwch yn dda~please|.', 'Tea and bread, please.'],
      ['Mae~is|\'r~the|bwyd~food|yn flasus~delicious|!|Diolch~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
