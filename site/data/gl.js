/* Galician — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'gl', name: 'Galician', native: 'Galego', speech: 'gl-ES', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['ola', 'hello'],
        ['adeus', 'goodbye'],
        ['grazas', 'thank you'],
        ['por favor', 'please'],
        ['si', 'yes'],
        ['non', 'no'],
        ['perdón', 'sorry / excuse me'],
        ['bos días', 'good morning'],
        ['boas noites', 'good night'],
        ['amigo', 'friend (male)'],
        ['eu', 'I'],
        ['ti', 'you (informal)'],
        ['bo', 'good'],
        ['home', 'man'],
        ['muller', 'woman']
      ],
      phrases: [
        ['Que tal?', 'How are you?'],
        ['Ben, grazas.', "I'm fine, thank you."],
        ['Como te chamas?', 'What is your name?'],
        ['Chámome Uxía.', 'My name is Uxía.'],
        ['Encantada.', 'Nice to meet you. (said by a woman)'],
        ['Non entendo.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['un', 'one'],
        ['dous', 'two'],
        ['tres', 'three'],
        ['catro', 'four'],
        ['cinco', 'five'],
        ['seis', 'six'],
        ['sete', 'seven'],
        ['oito', 'eight'],
        ['nove', 'nine'],
        ['dez', 'ten'],
        ['auga', 'water'],
        ['comida', 'food'],
        ['delicioso', 'delicious'],
        ['pan', 'bread'],
        ['hoxe', 'today'],
        ['mañá', 'tomorrow']
      ],
      phrases: [
        ['Canto custa?', 'How much is it?'],
        ['Onde está o baño?', 'Where is the toilet?'],
        ['Teño fame.', "I'm hungry. (lit. I have hunger)"],
        ['Auga, por favor.', 'Water, please.'],
        ['Ata mañá!', 'See you tomorrow!'],
        ['Está moi bo!', "It's delicious! (lit. it's very good)"]
      ] }
  ],
  stories: [
    { title: 'Uxía ten fame', en: 'Uxía is hungry', lines: [
      ['Ola~hello|!|Chámome~my name is|Uxía~Uxía|.', 'Hello! My name is Uxía.'],
      ['Teño~I have|fame~hunger|.', "I'm hungry."],
      ['Auga~water|e~and|pan~bread|,|por favor~please|.', 'Water and bread, please.'],
      ['A~the|comida~food|está~is|deliciosa~delicious|!|Grazas~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
