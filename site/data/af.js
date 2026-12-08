/* Afrikaans — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'af', name: 'Afrikaans', native: 'Afrikaans', speech: 'af-ZA', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['hallo', 'hello'],
        ['totsiens', 'goodbye'],
        ['dankie', 'thank you'],
        ['asseblief', 'please'],
        ['ja', 'yes'],
        ['nee', 'no'],
        ['jammer', 'sorry'],
        ['verskoon my', 'excuse me'],
        ['goeiemôre', 'good morning'],
        ['goeienag', 'good night'],
        ['vriend', 'friend'],
        ['ek', 'I'],
        ['jy', 'you (informal)'],
        ['u', 'you (polite)'],
        ['goed', 'good'],
        ['man', 'man'],
        ['vrou', 'woman']
      ],
      phrases: [
        ['Hoe gaan dit?', 'How are you?'],
        ['Goed dankie.', "I'm fine, thank you."],
        ['Wat is jou naam?', 'What is your name?'],
        ['My naam is Pieter.', 'My name is Pieter.'],
        ['Aangename kennis.', 'Nice to meet you.'],
        ['Ek verstaan nie.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['een', 'one'],
        ['twee', 'two'],
        ['drie', 'three'],
        ['vier', 'four'],
        ['vyf', 'five'],
        ['ses', 'six'],
        ['sewe', 'seven'],
        ['agt', 'eight'],
        ['nege', 'nine'],
        ['tien', 'ten'],
        ['water', 'water'],
        ['kos', 'food'],
        ['lekker', 'delicious / nice'],
        ['brood', 'bread'],
        ['vandag', 'today'],
        ['môre', 'tomorrow']
      ],
      phrases: [
        ['Hoeveel kos dit?', 'How much is it?'],
        ['Waar is die toilet?', 'Where is the toilet?'],
        ['Ek is honger.', "I'm hungry."],
        ['Water, asseblief.', 'Water, please.'],
        ['Sien jou môre!', 'See you tomorrow!'],
        ['Dit is heerlik!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Pieter is honger', en: 'Pieter is hungry', lines: [
      ['Hallo~hello|!|My~my|naam~name|is~is|Pieter~Pieter|.', 'Hello! My name is Pieter.'],
      ['Ek~I|is~am|honger~hungry|.', "I'm hungry."],
      ['Water~water|en~and|brood~bread|,|asseblief~please|.', 'Water and bread, please.'],
      ['Die~the|kos~food|is~is|lekker~delicious|!|Dankie~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
