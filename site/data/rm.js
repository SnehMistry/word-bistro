/* Romansh — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'rm', name: 'Romansh', native: 'Rumantsch', speech: 'rm-CH', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['allegra', 'hello'],
        ['a revair', 'goodbye'],
        ['grazia', 'thank you'],
        ['per plaschair', 'please'],
        ['gea', 'yes'],
        ['na', 'no'],
        ['perstgisai', 'sorry / excuse me'],
        ['bun di', 'good morning / good day'],
        ['buna notg', 'good night'],
        ['ami', 'friend (male)'],
        ['jau', 'I'],
        ['ti', 'you (informal)'],
        ['bun', 'good'],
        ['um', 'man'],
        ['dunna', 'woman']
      ],
      phrases: [
        ['Co vai?', 'How are you?'],
        ['Bain, grazia.', "I'm fine, thank you."],
        ['Co has ti num?', 'What is your name?'],
        ['Jau hai num Gian.', 'My name is Gian.'],
        ['Jau na chapesch betg.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['in', 'one'],
        ['dus', 'two'],
        ['trais', 'three'],
        ['quatter', 'four'],
        ['tschintg', 'five'],
        ['sis', 'six'],
        ['set', 'seven'],
        ['otg', 'eight'],
        ['nov', 'nine'],
        ['diesch', 'ten'],
        ['aua', 'water'],
        ['paun', 'bread'],
        ['chaschiel', 'cheese'],
        ['oz', 'today'],
        ['damaun', 'tomorrow']
      ],
      phrases: [
        ['Quant custa quai?', 'How much is it?'],
        ['Jau hai fom.', "I'm hungry. (lit. I have hunger)"],
        ['Aua, per plaschair.', 'Water, please.'],
        ['A damaun!', 'See you tomorrow!'],
        ['Quai è bun!', "That's good!"]
      ] }
  ],
  stories: [
    { title: 'Gian ha fom', en: 'Gian is hungry', lines: [
      ['Allegra~hello|!|Jau~I|hai~have|num~(the) name|Gian~Gian|.', 'Hello! My name is Gian.'],
      ['Jau~I|hai~have|fom~hunger|.', "I'm hungry."],
      ['Paun~bread|e~and|chaschiel~cheese|,|per plaschair~please|.', 'Bread and cheese, please.'],
      ['Quai~that|è~is|bun~good|!|Grazia~thank you|!', "That's good! Thank you!"]
    ] }
  ]
});
