/* Basque — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'eu', name: 'Basque', native: 'Euskara', speech: 'eu-ES', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['kaixo', 'hello'],
        ['agur', 'goodbye'],
        ['eskerrik asko', 'thank you'],
        ['mesedez', 'please'],
        ['bai', 'yes'],
        ['ez', 'no'],
        ['barkatu', 'sorry / excuse me'],
        ['egun on', 'good morning'],
        ['gabon', 'good night'],
        ['lagun', 'friend'],
        ['ni', 'I'],
        ['zu', 'you'],
        ['on', 'good'],
        ['gizon', 'man'],
        ['emakume', 'woman']
      ],
      phrases: [
        ['Zer moduz?', 'How are you?'],
        ['Ondo, eskerrik asko.', "I'm fine, thank you."],
        ['Zein da zure izena?', 'What is your name?'],
        ['Nire izena Mikel da.', 'My name is Mikel.'],
        ['Pozten naiz zu ezagutzeaz.', 'Nice to meet you.'],
        ['Ez dut ulertzen.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['bat', 'one'],
        ['bi', 'two'],
        ['hiru', 'three'],
        ['lau', 'four'],
        ['bost', 'five'],
        ['sei', 'six'],
        ['zazpi', 'seven'],
        ['zortzi', 'eight'],
        ['bederatzi', 'nine'],
        ['hamar', 'ten'],
        ['ura', 'water'],
        ['janaria', 'food'],
        ['goxoa', 'delicious / tasty'],
        ['ogia', 'bread'],
        ['gaur', 'today'],
        ['bihar', 'tomorrow']
      ],
      phrases: [
        ['Zenbat da?', 'How much is it?'],
        ['Non dago komuna?', 'Where is the toilet?'],
        ['Gose naiz.', "I'm hungry."],
        ['Ura, mesedez.', 'Water, please.'],
        ['Bihar arte!', 'See you tomorrow!'],
        ['Oso goxoa da!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Mikel gose da', en: 'Mikel is hungry', lines: [
      ['Kaixo~hello|!|Nire~my|izena~name|Mikel~Mikel|da~is|.', 'Hello! My name is Mikel.'],
      ['Gose~hungry|naiz~I am|.', "I'm hungry."],
      ['Ura~water|eta~and|ogia~bread|,|mesedez~please|.', 'Water and bread, please.'],
      ['Janaria~the food|oso~very|goxoa~delicious|da~is|!|Eskerrik asko~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
