/* Interlingua — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ia', name: 'Interlingua', native: 'Interlingua', speech: 'it-IT', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['salute', 'hello'],
        ['adeo', 'goodbye'],
        ['gratias', 'thank you'],
        ['per favor', 'please'],
        ['si', 'yes'],
        ['no', 'no'],
        ['pardono', 'sorry / excuse me'],
        ['bon matino', 'good morning'],
        ['bon nocte', 'good night'],
        ['amico', 'friend'],
        ['io', 'I'],
        ['tu', 'you'],
        ['bon', 'good'],
        ['homine', 'man'],
        ['femina', 'woman']
      ],
      phrases: [
        ['Como sta tu?', 'How are you?'],
        ['Ben, gratias.', "I'm fine, thank you."],
        ['Como te appella tu?', 'What is your name?'],
        ['Io me appella Paulo.', 'My name is Paulo.'],
        ['Io non comprende.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['un', 'one'],
        ['duo', 'two'],
        ['tres', 'three'],
        ['quatro', 'four'],
        ['cinque', 'five'],
        ['sex', 'six'],
        ['septe', 'seven'],
        ['octo', 'eight'],
        ['novem', 'nine'],
        ['dece', 'ten'],
        ['aqua', 'water'],
        ['alimento', 'food'],
        ['deliciose', 'delicious'],
        ['pan', 'bread'],
        ['hodie', 'today'],
        ['deman', 'tomorrow']
      ],
      phrases: [
        ['Quanto costa isto?', 'How much is it?'],
        ['Io ha fame.', "I'm hungry. (lit. I have hunger)"],
        ['Aqua, per favor.', 'Water, please.'],
        ['A deman!', 'See you tomorrow!'],
        ['Il es deliciose!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Paulo ha fame', en: 'Paulo is hungry', lines: [
      ['Salute~hello|!|Io~I|me appella~call myself|Paulo~Paulo|.', 'Hello! My name is Paulo.'],
      ['Io~I|ha~have|fame~hunger|.', "I'm hungry."],
      ['Aqua~water|e~and|pan~bread|,|per favor~please|.', 'Water and bread, please.'],
      ['Le~the|alimento~food|es~is|deliciose~delicious|!|Gratias~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
