/* Asturian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ast', name: 'Asturian', native: 'Asturianu', speech: 'ast-ES', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['hola', 'hello'],
        ['adiós', 'goodbye'],
        ['gracies', 'thank you'],
        ['por favor', 'please'],
        ['sí', 'yes'],
        ['non', 'no'],
        ['perdón', 'sorry / excuse me'],
        ['bonos díes', 'good morning'],
        ['bones nueches', 'good night'],
        ['amigu', 'friend (male)'],
        ['yo', 'I'],
        ['tu', 'you (informal)'],
        ['bonu', 'good'],
        ['home', 'man'],
        ['muyer', 'woman']
      ],
      phrases: [
        ['¿Qué tal?', 'How are you?'],
        ['Bien, gracies.', "I'm fine, thank you."],
        ['¿Cómo te llames?', 'What is your name?'],
        ['Llámome Xuan.', 'My name is Xuan.'],
        ['Nun entiendo.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['un', 'one'],
        ['dos', 'two'],
        ['tres', 'three'],
        ['cuatro', 'four'],
        ['cinco', 'five'],
        ['seis', 'six'],
        ['siete', 'seven'],
        ['ocho', 'eight'],
        ['nueve', 'nine'],
        ['diez', 'ten'],
        ['agua', 'water'],
        ['comida', 'food'],
        ['pan', 'bread'],
        ['sidra', 'cider'],
        ['fabada', 'bean stew (fabada)'],
        ['güei', 'today'],
        ['mañana', 'tomorrow']
      ],
      phrases: [
        ['¿Cuánto cuesta?', 'How much is it?'],
        ['Tengo fame.', "I'm hungry. (lit. I have hunger)"],
        ['Agua, por favor.', 'Water, please.'],
        ['¡Hasta mañana!', 'See you tomorrow!'],
        ['¡Ta mui bono!', "It's very good!"]
      ] }
  ],
  stories: [
    { title: 'Xuan tien fame', en: 'Xuan is hungry', lines: [
      ['¡|Hola~hello|!|Llámome~my name is|Xuan~Xuan|.', 'Hello! My name is Xuan.'],
      ['Tengo~I have|fame~hunger|.', "I'm hungry."],
      ['Fabada~bean stew|y~and|sidra~cider|,|por favor~please|.', 'Fabada and cider, please.'],
      ['¡|Ta~it is|mui~very|bono~good|!|¡|Gracies~thank you|!', "It's very good! Thank you!"]
    ] }
  ]
});
