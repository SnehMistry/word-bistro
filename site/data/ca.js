/* Catalan — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ca', name: 'Catalan', native: 'Català', speech: 'ca-ES', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['hola', 'hello'],
        ['adéu', 'goodbye'],
        ['gràcies', 'thank you'],
        ['si us plau', 'please'],
        ['sí', 'yes'],
        ['no', 'no'],
        ['perdó', 'sorry / excuse me'],
        ['bon dia', 'good morning'],
        ['bona nit', 'good night'],
        ['amic', 'friend (male)'],
        ['jo', 'I'],
        ['tu', 'you (informal)'],
        ['bo', 'good'],
        ['home', 'man'],
        ['dona', 'woman']
      ],
      phrases: [
        ['Com estàs?', 'How are you?'],
        ['Bé, gràcies.', "I'm fine, thank you."],
        ['Com et dius?', 'What is your name?'],
        ['Em dic Jordi.', 'My name is Jordi.'],
        ['Encantat de conèixer-te.', 'Nice to meet you. (said by a man)'],
        ['No ho entenc.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['un', 'one'],
        ['dos', 'two'],
        ['tres', 'three'],
        ['quatre', 'four'],
        ['cinc', 'five'],
        ['sis', 'six'],
        ['set', 'seven'],
        ['vuit', 'eight'],
        ['nou', 'nine'],
        ['deu', 'ten'],
        ['aigua', 'water'],
        ['menjar', 'food / to eat'],
        ['deliciós', 'delicious'],
        ['pa', 'bread'],
        ['avui', 'today'],
        ['demà', 'tomorrow']
      ],
      phrases: [
        ['Quant costa?', 'How much is it?'],
        ['On és el lavabo?', 'Where is the toilet?'],
        ['Tinc gana.', "I'm hungry. (lit. I have hunger)"],
        ['Aigua, si us plau.', 'Water, please.'],
        ['Fins demà!', 'See you tomorrow!'],
        ['És boníssim!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'En Jordi té gana', en: 'Jordi is hungry', lines: [
      ['Hola~hello|!|Em dic~my name is|Jordi~Jordi|.', 'Hello! My name is Jordi.'],
      ['Tinc~I have|gana~hunger|.', "I'm hungry."],
      ['Pa~bread|amb~with|tomàquet~tomato|i~and|aigua~water|,|si us plau~please|.', 'Bread with tomato and water, please.'],
      ['El~the|menjar~food|és~is|deliciós~delicious|!|Gràcies~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
