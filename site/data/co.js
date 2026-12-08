/* Corsican — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'co', name: 'Corsican', native: 'Corsu', speech: 'co-FR', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['bonghjornu', 'hello / good day'],
        ['avvedeci', 'goodbye'],
        ['grazie', 'thank you'],
        ['per piacè', 'please'],
        ['iè', 'yes'],
        ['nò', 'no'],
        ['scusate', 'sorry / excuse me'],
        ['bona notte', 'good night'],
        ['amicu', 'friend (male)'],
        ['eiu', 'I'],
        ['tù', 'you (informal)'],
        ['bonu', 'good'],
        ['omu', 'man'],
        ['donna', 'woman']
      ],
      phrases: [
        ['Cumu stai?', 'How are you?'],
        ['Bè, grazie.', "I'm fine, thank you."],
        ['Cumu ti chjami?', 'What is your name?'],
        ['Mi chjamu Ghjuvanni.', 'My name is Ghjuvanni.'],
        ['Ùn capiscu micca.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['unu', 'one'],
        ['dui', 'two'],
        ['trè', 'three'],
        ['quattru', 'four'],
        ['cinque', 'five'],
        ['sei', 'six'],
        ['sette', 'seven'],
        ['ottu', 'eight'],
        ['nove', 'nine'],
        ['dece', 'ten'],
        ['acqua', 'water'],
        ['pane', 'bread'],
        ['casgiu', 'cheese'],
        ['vinu', 'wine'],
        ['oghje', 'today'],
        ['dumane', 'tomorrow']
      ],
      phrases: [
        ['Quantu costa?', 'How much is it?'],
        ['Aghju a fame.', "I'm hungry. (lit. I have hunger)"],
        ['Acqua, per piacè.', 'Water, please.'],
        ['À dumane!', 'See you tomorrow!'],
        ['Hè bonu!', "It's good!"]
      ] }
  ],
  stories: [
    { title: 'Ghjuvanni hà a fame', en: 'Ghjuvanni is hungry', lines: [
      ['Bonghjornu~hello|!|Mi chjamu~my name is|Ghjuvanni~Ghjuvanni|.', 'Hello! My name is Ghjuvanni.'],
      ['Aghju~I have|a~the|fame~hunger|.', "I'm hungry."],
      ['Pane~bread|è~and|casgiu~cheese|,|per piacè~please|.', 'Bread and cheese, please.'],
      ['Hè~it is|bonu~good|!|Grazie~thank you|!', "It's good! Thank you!"]
    ] }
  ]
});
