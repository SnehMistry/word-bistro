/* Bislama — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'bi', name: 'Bislama', native: 'Bislama', speech: 'en-VU', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['halo', 'hello'],
        ['gudmoning', 'good morning'],
        ['gudnaet', 'good night'],
        ['tata', 'goodbye'],
        ['tangkyu', 'thank you'],
        ['plis', 'please'],
        ['yes', 'yes'],
        ['no', 'no'],
        ['sori', 'sorry'],
        ['fren', 'friend'],
        ['mi', 'I / me'],
        ['yu', 'you'],
        ['gud', 'good'],
        ['man', 'man'],
        ['woman', 'woman'],
        ['pikinini', 'child']
      ],
      phrases: [
        ['Olsem wanem?', 'How are you?'],
        ['Mi oraet.', "I'm fine."],
        ['Wanem nem blong yu?', 'What is your name?'],
        ['Nem blong mi Sera.', 'My name is Sera.'],
        ['Mi no save.', "I don't know."],
        ['Tangkyu tumas!', 'Thank you very much!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['wan', 'one'],
        ['tu', 'two'],
        ['tri', 'three'],
        ['fo', 'four'],
        ['faef', 'five'],
        ['sikis', 'six'],
        ['seven', 'seven'],
        ['eit', 'eight'],
        ['naen', 'nine'],
        ['ten', 'ten'],
        ['wota', 'water'],
        ['kakae', 'food / to eat'],
        ['swit', 'delicious / sweet'],
        ['bred', 'bread'],
        ['laplap', 'laplap (national dish)'],
        ['tede', 'today'],
        ['tumora', 'tomorrow']
      ],
      phrases: [
        ['Hamas?', 'How much is it?'],
        ['Toilet i stap wea?', 'Where is the toilet?'],
        ['Mi hangre.', "I'm hungry."],
        ['Wota, plis.', 'Water, please.'],
        ['Lukim yu tumora!', 'See you tomorrow!'],
        ['Kakae i swit!', 'The food is delicious!']
      ] }
  ],
  stories: [
    { title: 'Sera i hangre', en: 'Sera is hungry', lines: [
      ['Halo~hello|!|Nem~name|blong~of|mi~me|Sera~Sera|.', 'Hello! My name is Sera.'],
      ['Mi~I|hangre~hungry|.', "I'm hungry."],
      ['Laplap~laplap|mo~and|wota~water|,|plis~please|.', 'Laplap and water, please.'],
      ['Kakae~the food|i~(is)|swit~delicious|!|Tangkyu~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
