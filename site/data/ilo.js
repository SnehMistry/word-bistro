/* Ilocano — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ilo', name: 'Ilocano', native: 'Ilokano', speech: 'ilo-PH', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['kumusta', 'hello'],
        ['agpakadaakon', 'goodbye (lit. I take my leave)'],
        ['agyamanak', 'thank you'],
        ['pangngaasim', 'please'],
        ['wen', 'yes'],
        ['saan', 'no / not'],
        ['pakawanennak', 'sorry (lit. forgive me)'],
        ['naimbag a bigat', 'good morning'],
        ['naimbag a malem', 'good afternoon'],
        ['naimbag a rabii', 'good evening / good night'],
        ['gayyem', 'friend'],
        ['siak', 'I / me'],
        ['sika', 'you'],
        ['naimbag', 'good'],
        ['lalaki', 'man'],
        ['babai', 'woman']
      ],
      phrases: [
        ['Kumusta ka?', 'How are you?'],
        ['Naimbag met, agyamanak.', "I'm fine, thank you."],
        ['Ania ti naganmo?', 'What is your name?'],
        ['Siak ni Maria.', "I'm Maria. / My name is Maria."],
        ['Agyamanak unay.', 'Thank you very much.']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['maysa', 'one'],
        ['dua', 'two'],
        ['tallo', 'three'],
        ['uppat', 'four'],
        ['lima', 'five'],
        ['innem', 'six'],
        ['pito', 'seven'],
        ['walo', 'eight'],
        ['siam', 'nine'],
        ['sangapulo', 'ten'],
        ['danum', 'water'],
        ['makan', 'food'],
        ['naimas', 'delicious / tasty'],
        ['ita nga aldaw', 'today'],
        ['inton bigat', 'tomorrow']
      ],
      phrases: [
        ['Mano daytoy?', 'How much is this?'],
        ['Sadino ti CR?', 'Where is the toilet? (CR = comfort room)'],
        ['Mabisinak.', "I'm hungry."],
        ['Danum, pangngaasim.', 'Water, please.'],
        ['Naimas unay!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'Mabisin ni Maria', en: 'Maria is hungry', lines: [
      ['Kumusta~hello|!|Siak~I|ni~(name marker)|Maria~Maria|.', "Hello! I'm Maria."],
      ['Mabisinak~I am hungry|.', "I'm hungry."],
      ['Danum~water|,|pangngaasim~please|.', 'Water, please.'],
      ['Naimas~delicious|unay~very|!|Agyamanak~thank you|!', "It's delicious! Thank you!"]
    ] }
  ]
});
