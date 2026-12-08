/* Malagasy — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'mg', name: 'Malagasy', native: 'Malagasy', speech: 'mg-MG', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['manao ahoana', 'hello (lit. how are things?)'],
        ['veloma', 'goodbye'],
        ['misaotra', 'thank you'],
        ['azafady', 'please / excuse me'],
        ['miala tsiny', 'sorry'],
        ['eny', 'yes'],
        ['tsia', 'no'],
        ['tafandria mandry', 'good night'],
        ['tompoko', 'sir / madam (polite)'],
        ['namana', 'friend'],
        ['izaho', 'I / me'],
        ['ianao', 'you'],
        ['tsara', 'good'],
        ['lehilahy', 'man'],
        ['vehivavy', 'woman']
      ],
      phrases: [
        ['Manao ahoana ianao?', 'How are you?'],
        ['Tsara, misaotra.', "I'm fine, thank you."],
        ['Iza no anaranao?', 'What is your name?'],
        ['Ny anarako dia Rabe.', 'My name is Rabe.'],
        ['Faly mahafantatra anao.', 'Nice to meet you.'],
        ['Tsy azoko.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['iray', 'one'],
        ['roa', 'two'],
        ['telo', 'three'],
        ['efatra', 'four'],
        ['dimy', 'five'],
        ['enina', 'six'],
        ['fito', 'seven'],
        ['valo', 'eight'],
        ['sivy', 'nine'],
        ['folo', 'ten'],
        ['rano', 'water'],
        ['sakafo', 'food'],
        ['matsiro', 'delicious / tasty'],
        ['anio', 'today'],
        ['rahampitso', 'tomorrow']
      ],
      phrases: [
        ['Ohatrinona ity?', 'How much is this?'],
        ['Noana aho.', "I'm hungry."],
        ['Rano, azafady.', 'Water, please.'],
        ['Mandra-pihaona rahampitso!', 'See you tomorrow!'],
        ['Tena matsiro!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Noana i Rabe', en: 'Rabe is hungry', lines: [
      ['Manao~hello (lit. do)|ahoana~how|!|Ny~the|anarako~my name|dia~is|Rabe~Rabe|.', 'Hello! My name is Rabe.'],
      ['Noana~hungry|aho~I|.', "I'm hungry."],
      ['Rano~water|,|azafady~please|.', 'Water, please.'],
      ['Matsiro~delicious|ny~the|sakafo~food|!|Misaotra~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
