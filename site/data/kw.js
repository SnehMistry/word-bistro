/* Cornish — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'kw', name: 'Cornish', native: 'Kernewek', speech: 'en-GB', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['dydh da', 'hello / good day'],
        ['duw genes', 'goodbye'],
        ['meur ras', 'thank you'],
        ['mar pleg', 'please'],
        ['ya', 'yes'],
        ['na', 'no'],
        ['drog yw genev', 'sorry'],
        ['myttin da', 'good morning'],
        ['nos da', 'good night'],
        ['koweth', 'friend'],
        ['my', 'I'],
        ['ty', 'you (informal)'],
        ['da', 'good'],
        ['den', 'man'],
        ['benyn', 'woman']
      ],
      phrases: [
        ['Fatla genes?', 'How are you?'],
        ['Da lowr, meur ras.', "I'm fine, thank you. (lit. well enough)"],
        ['Pyth yw dha hanow?', 'What is your name?'],
        ['Ow hanow yw Tamsin.', 'My name is Tamsin.'],
        ['Ny wonn.', "I don't know."],
        ['Yeghes da!', 'Cheers! (lit. good health)']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['onan', 'one'],
        ['dew', 'two'],
        ['tri', 'three'],
        ['peswar', 'four'],
        ['pymp', 'five'],
        ['hwegh', 'six'],
        ['seyth', 'seven'],
        ['eth', 'eight'],
        ['naw', 'nine'],
        ['deg', 'ten'],
        ['dowr', 'water'],
        ['boos', 'food'],
        ['bara', 'bread'],
        ['hogen', 'pasty'],
        ['te', 'tea'],
        ['hedhyw', 'today'],
        ['avorow', 'tomorrow']
      ],
      phrases: [
        ['Pygemmys yw?', 'How much is it?'],
        ["Nown a'm beus.", "I'm hungry. (lit. I have hunger)"],
        ['Dowr, mar pleg.', 'Water, please.'],
        ['Dha weles avorow!', 'See you tomorrow!']
      ] }
  ],
  stories: [
    { title: "Nown a'm beus", en: "I'm hungry", lines: [
      ['Dydh da~hello|!|Ow~my|hanow~name|yw~is|Tamsin~Tamsin|.', 'Hello! My name is Tamsin.'],
      ["Nown~hunger|a'm beus~I have|.", "I'm hungry."],
      ['Hogen~a pasty|ha~and|te~tea|,|mar pleg~please|.', 'A pasty and tea, please.'],
      ['Meur ras~thank you|!', 'Thank you!']
    ] }
  ]
});
