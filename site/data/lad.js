/* Ladino — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'lad', name: 'Ladino', native: 'Djudeo-espanyol', speech: 'lad', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['buenos diyas', 'good morning / hello'],
        ['adio', 'goodbye'],
        ['grasias', 'thank you'],
        ['por favor', 'please'],
        ['si', 'yes'],
        ['no', 'no'],
        ['pardon', 'sorry / excuse me'],
        ['buenas noches', 'good night'],
        ['amigo', 'friend (male)'],
        ['yo', 'I'],
        ['tu', 'you (informal)'],
        ['bueno', 'good'],
        ['ombre', 'man'],
        ['mujer', 'woman']
      ],
      phrases: [
        ['Komo estas?', 'How are you?'],
        ['Bien, grasias.', "I'm fine, thank you."],
        ['Komo te yamas?', 'What is your name?'],
        ['Me yamo Rashel.', 'My name is Rashel.'],
        ['No entiendo.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['uno', 'one'],
        ['dos', 'two'],
        ['tres', 'three'],
        ['kuatro', 'four'],
        ['sinko', 'five'],
        ['sesh', 'six'],
        ['siete', 'seven'],
        ['ocho', 'eight'],
        ['mueve', 'nine'],
        ['dies', 'ten'],
        ['agua', 'water'],
        ['komida', 'food'],
        ['savrozo', 'delicious / tasty'],
        ['pan', 'bread'],
        ['boreka', 'boreka (filled pastry)'],
        ['oy', 'today'],
        ['manyana', 'tomorrow']
      ],
      phrases: [
        ['Kuanto kosta?', 'How much is it?'],
        ['Tengo ambre.', "I'm hungry. (lit. I have hunger)"],
        ['Agua, por favor.', 'Water, please.'],
        ['Asta manyana!', 'See you tomorrow!'],
        ['Es muy savrozo!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Rashel tiene ambre', en: 'Rashel is hungry', lines: [
      ['Buenos diyas~hello|!|Me yamo~my name is|Rashel~Rashel|.', 'Hello! My name is Rashel.'],
      ['Tengo~I have|ambre~hunger|.', "I'm hungry."],
      ['Borekas~borekas|i~and|agua~water|,|por favor~please|.', 'Borekas and water, please.'],
      ['Es~it is|muy~very|savrozo~delicious|!|Grasias~thank you|!', "It's delicious! Thank you!"]
    ] }
  ]
});
