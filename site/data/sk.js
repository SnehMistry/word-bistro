/* Slovak — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'sk', name: 'Slovak', native: 'Slovenčina', speech: 'sk-SK', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['dobrý deň', 'hello / good day'],
        ['ahoj', 'hi / bye (informal)'],
        ['dovidenia', 'goodbye'],
        ['ďakujem', 'thank you'],
        ['prosím', 'please'],
        ['áno', 'yes'],
        ['nie', 'no'],
        ['prepáčte', 'sorry / excuse me'],
        ['dobré ráno', 'good morning'],
        ['dobrú noc', 'good night'],
        ['priateľ', 'friend'],
        ['ja', 'I'],
        ['ty', 'you (informal)'],
        ['dobrý', 'good'],
        ['muž', 'man'],
        ['žena', 'woman']
      ],
      phrases: [
        ['Ako sa máš?', 'How are you?'],
        ['Mám sa dobre, ďakujem.', "I'm fine, thank you."],
        ['Ako sa voláš?', 'What is your name?'],
        ['Volám sa Martin.', 'My name is Martin.'],
        ['Teší ma.', 'Nice to meet you.'],
        ['Nerozumiem.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['jeden', 'one'],
        ['dva', 'two'],
        ['tri', 'three'],
        ['štyri', 'four'],
        ['päť', 'five'],
        ['šesť', 'six'],
        ['sedem', 'seven'],
        ['osem', 'eight'],
        ['deväť', 'nine'],
        ['desať', 'ten'],
        ['voda', 'water'],
        ['jedlo', 'food'],
        ['chutný', 'delicious / tasty'],
        ['chlieb', 'bread'],
        ['dnes', 'today'],
        ['zajtra', 'tomorrow']
      ],
      phrases: [
        ['Koľko to stojí?', 'How much is it?'],
        ['Kde je toaleta?', 'Where is the toilet?'],
        ['Som hladný.', "I'm hungry. (said by a man)"],
        ['Vodu, prosím.', 'Water, please.'],
        ['Uvidíme sa zajtra!', 'See you tomorrow!'],
        ['Je to výborné!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Martin je hladný', en: 'Martin is hungry', lines: [
      ['Ahoj~hi|!|Volám sa~my name is|Martin~Martin|.', 'Hi! My name is Martin.'],
      ['Som~I am|hladný~hungry|.', "I'm hungry."],
      ['Vodu~water|a~and|chlieb~bread|,|prosím~please|.', 'Water and bread, please.'],
      ['Jedlo~the food|je~is|výborné~delicious|!|Ďakujem~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
