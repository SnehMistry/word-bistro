/* Lithuanian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'lt', name: 'Lithuanian', native: 'Lietuvių', speech: 'lt-LT', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['labas', 'hello'],
        ['viso gero', 'goodbye'],
        ['ačiū', 'thank you'],
        ['prašau', 'please'],
        ['taip', 'yes'],
        ['ne', 'no'],
        ['atsiprašau', 'sorry / excuse me'],
        ['labas rytas', 'good morning'],
        ['labanakt', 'good night'],
        ['draugas', 'friend (male)'],
        ['aš', 'I'],
        ['tu', 'you (informal)'],
        ['geras', 'good'],
        ['vyras', 'man'],
        ['moteris', 'woman']
      ],
      phrases: [
        ['Kaip sekasi?', 'How are you?'],
        ['Gerai, ačiū.', "I'm fine, thank you."],
        ['Koks tavo vardas?', 'What is your name?'],
        ['Mano vardas Jonas.', 'My name is Jonas.'],
        ['Malonu susipažinti.', 'Nice to meet you.'],
        ['Nesuprantu.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['vienas', 'one'],
        ['du', 'two'],
        ['trys', 'three'],
        ['keturi', 'four'],
        ['penki', 'five'],
        ['šeši', 'six'],
        ['septyni', 'seven'],
        ['aštuoni', 'eight'],
        ['devyni', 'nine'],
        ['dešimt', 'ten'],
        ['vanduo', 'water'],
        ['maistas', 'food'],
        ['skanus', 'delicious / tasty'],
        ['duona', 'bread'],
        ['šiandien', 'today'],
        ['rytoj', 'tomorrow']
      ],
      phrases: [
        ['Kiek kainuoja?', 'How much is it?'],
        ['Kur yra tualetas?', 'Where is the toilet?'],
        ['Aš alkanas.', "I'm hungry. (said by a man)"],
        ['Vandens, prašau.', 'Water, please.'],
        ['Iki rytojaus!', 'See you tomorrow!'],
        ['Labai skanu!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Jonas alkanas', en: 'Jonas is hungry', lines: [
      ['Labas~hello|!|Mano~my|vardas~name|Jonas~Jonas|.', 'Hello! My name is Jonas.'],
      ['Aš~I|alkanas~hungry|.', "I'm hungry."],
      ['Vandens~(some) water|ir~and|duonos~(some) bread|,|prašau~please|.', 'Water and bread, please.'],
      ['Labai~very|skanu~tasty|!|Ačiū~thank you|!', "It's delicious! Thank you!"]
    ] }
  ]
});
