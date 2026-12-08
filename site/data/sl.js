/* Slovenian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'sl', name: 'Slovenian', native: 'Slovenščina', speech: 'sl-SI', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['zdravo', 'hello'],
        ['nasvidenje', 'goodbye'],
        ['hvala', 'thank you'],
        ['prosim', 'please'],
        ['ja', 'yes'],
        ['ne', 'no'],
        ['oprostite', 'sorry / excuse me'],
        ['dobro jutro', 'good morning'],
        ['lahko noč', 'good night'],
        ['prijatelj', 'friend'],
        ['jaz', 'I'],
        ['ti', 'you (informal)'],
        ['dober', 'good'],
        ['moški', 'man'],
        ['ženska', 'woman']
      ],
      phrases: [
        ['Kako si?', 'How are you?'],
        ['Dobro, hvala.', "I'm fine, thank you."],
        ['Kako ti je ime?', 'What is your name?'],
        ['Ime mi je Luka.', 'My name is Luka.'],
        ['Me veseli.', 'Nice to meet you.'],
        ['Ne razumem.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ena', 'one'],
        ['dva', 'two'],
        ['tri', 'three'],
        ['štiri', 'four'],
        ['pet', 'five'],
        ['šest', 'six'],
        ['sedem', 'seven'],
        ['osem', 'eight'],
        ['devet', 'nine'],
        ['deset', 'ten'],
        ['voda', 'water'],
        ['hrana', 'food'],
        ['okusno', 'delicious / tasty'],
        ['kruh', 'bread'],
        ['danes', 'today'],
        ['jutri', 'tomorrow']
      ],
      phrases: [
        ['Koliko stane?', 'How much is it?'],
        ['Kje je stranišče?', 'Where is the toilet?'],
        ['Lačen sem.', "I'm hungry. (said by a man)"],
        ['Vodo, prosim.', 'Water, please.'],
        ['Se vidimo jutri!', 'See you tomorrow!'],
        ['Zelo okusno!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Luka je lačen', en: 'Luka is hungry', lines: [
      ['Zdravo~hello|!|Ime~name|mi~to me|je~is|Luka~Luka|.', 'Hello! My name is Luka.'],
      ['Lačen~hungry|sem~I am|.', "I'm hungry."],
      ['Vodo~water|in~and|kruh~bread|,|prosim~please|.', 'Water and bread, please.'],
      ['Hrana~the food|je~is|zelo~very|okusna~delicious|!|Hvala~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
