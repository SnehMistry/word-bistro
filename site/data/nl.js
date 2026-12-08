/* Dutch — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'nl', name: 'Dutch', native: 'Nederlands', speech: 'nl-NL', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['hallo', 'hello'],
        ['dag', 'bye / hello (short)'],
        ['tot ziens', 'goodbye'],
        ['dank je wel', 'thank you (informal)'],
        ['dank u wel', 'thank you (polite)'],
        ['alsjeblieft', 'please (informal)'],
        ['ja', 'yes'],
        ['nee', 'no'],
        ['sorry', 'sorry'],
        ['pardon', 'excuse me'],
        ['goedemorgen', 'good morning'],
        ['welterusten', 'good night (before sleep)'],
        ['vriend', 'friend'],
        ['ik', 'I'],
        ['jij', 'you (informal)'],
        ['u', 'you (polite)'],
        ['goed', 'good'],
        ['man', 'man'],
        ['vrouw', 'woman']
      ],
      phrases: [
        ['Hoe gaat het?', 'How are you?'],
        ['Goed, dank je.', "I'm fine, thank you."],
        ['Hoe heet je?', 'What is your name?'],
        ['Ik heet Sanne.', 'My name is Sanne.'],
        ['Leuk je te ontmoeten.', 'Nice to meet you.'],
        ['Ik begrijp het niet.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['een', 'one'],
        ['twee', 'two'],
        ['drie', 'three'],
        ['vier', 'four'],
        ['vijf', 'five'],
        ['zes', 'six'],
        ['zeven', 'seven'],
        ['acht', 'eight'],
        ['negen', 'nine'],
        ['tien', 'ten'],
        ['water', 'water'],
        ['eten', 'food / to eat'],
        ['lekker', 'delicious / tasty'],
        ['brood', 'bread'],
        ['kaas', 'cheese'],
        ['vandaag', 'today'],
        ['morgen', 'tomorrow']
      ],
      phrases: [
        ['Hoeveel kost het?', 'How much is it?'],
        ['Waar is het toilet?', 'Where is the toilet?'],
        ['Ik heb honger.', "I'm hungry. (lit. I have hunger)"],
        ['Water, alsjeblieft.', 'Water, please.'],
        ['Tot morgen!', 'See you tomorrow!'],
        ['Het is heerlijk!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Sanne heeft honger', en: 'Sanne is hungry', lines: [
      ['Hallo~hello|!|Ik~I|heet~am called|Sanne~Sanne|.', 'Hello! My name is Sanne.'],
      ['Ik~I|heb~have|honger~hunger|.', "I'm hungry."],
      ['Brood~bread|met~with|kaas~cheese|en~and|water~water|,|alsjeblieft~please|.', 'Bread with cheese and water, please.'],
      ['Het~it|is~is|lekker~delicious|!|Dank je wel~thank you|!', "It's delicious! Thank you!"]
    ] }
  ]
});
