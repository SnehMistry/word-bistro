/* Czech — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'cs', name: 'Czech', native: 'Čeština', speech: 'cs-CZ', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['dobrý den', 'hello / good day'],
        ['ahoj', 'hi / bye (informal)'],
        ['na shledanou', 'goodbye'],
        ['děkuji', 'thank you'],
        ['prosím', 'please'],
        ['ano', 'yes'],
        ['ne', 'no'],
        ['promiňte', 'sorry / excuse me'],
        ['dobré ráno', 'good morning'],
        ['dobrou noc', 'good night'],
        ['kamarád', 'friend'],
        ['já', 'I'],
        ['ty', 'you (informal)'],
        ['dobrý', 'good'],
        ['muž', 'man'],
        ['žena', 'woman']
      ],
      phrases: [
        ['Jak se máš?', 'How are you?'],
        ['Mám se dobře, děkuji.', "I'm fine, thank you."],
        ['Jak se jmenuješ?', 'What is your name?'],
        ['Jmenuji se Petr.', 'My name is Petr.'],
        ['Těší mě.', 'Nice to meet you.'],
        ['Nerozumím.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['jedna', 'one'],
        ['dva', 'two'],
        ['tři', 'three'],
        ['čtyři', 'four'],
        ['pět', 'five'],
        ['šest', 'six'],
        ['sedm', 'seven'],
        ['osm', 'eight'],
        ['devět', 'nine'],
        ['deset', 'ten'],
        ['voda', 'water'],
        ['jídlo', 'food'],
        ['chutný', 'delicious / tasty'],
        ['chléb', 'bread'],
        ['pivo', 'beer'],
        ['dnes', 'today'],
        ['zítra', 'tomorrow']
      ],
      phrases: [
        ['Kolik to stojí?', 'How much is it?'],
        ['Kde je toaleta?', 'Where is the toilet?'],
        ['Mám hlad.', "I'm hungry. (lit. I have hunger)"],
        ['Vodu, prosím.', 'Water, please.'],
        ['Uvidíme se zítra!', 'See you tomorrow!'],
        ['Je to vynikající!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Petr má hlad', en: 'Petr is hungry', lines: [
      ['Ahoj~hi|!|Jmenuji se~my name is|Petr~Petr|.', 'Hi! My name is Petr.'],
      ['Mám~I have|hlad~hunger|.', "I'm hungry."],
      ['Vodu~water|a~and|chléb~bread|,|prosím~please|.', 'Water and bread, please.'],
      ['Jídlo~the food|je~is|vynikající~delicious|!|Děkuji~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
