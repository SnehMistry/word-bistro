/* Luxembourgish — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'lb', name: 'Luxembourgish', native: 'Lëtzebuergesch', speech: 'lb-LU', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['moien', 'hello'],
        ['äddi', 'goodbye'],
        ['merci', 'thank you'],
        ['wann ech gelift', 'please'],
        ['jo', 'yes'],
        ['nee', 'no'],
        ['entschëllegt', 'sorry / excuse me'],
        ['gudde moien', 'good morning'],
        ['gutt nuecht', 'good night'],
        ['Frënd', 'friend'],
        ['ech', 'I'],
        ['du', 'you (informal)'],
        ['gutt', 'good'],
        ['Mann', 'man'],
        ['Fra', 'woman']
      ],
      phrases: [
        ['Wéi geet et?', 'How are you?'],
        ['Gutt, merci.', "I'm fine, thank you."],
        ['Wéi heescht du?', 'What is your name?'],
        ['Ech heeschen Marie.', 'My name is Marie.'],
        ['Freet mech.', 'Nice to meet you.'],
        ['Ech verstinn net.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['eent', 'one'],
        ['zwee', 'two'],
        ['dräi', 'three'],
        ['véier', 'four'],
        ['fënnef', 'five'],
        ['sechs', 'six'],
        ['siwen', 'seven'],
        ['aacht', 'eight'],
        ['néng', 'nine'],
        ['zéng', 'ten'],
        ['Waasser', 'water'],
        ['Iessen', 'food'],
        ['lecker', 'delicious / tasty'],
        ['Brout', 'bread'],
        ['haut', 'today'],
        ['muer', 'tomorrow']
      ],
      phrases: [
        ['Wéi vill kascht dat?', 'How much is it?'],
        ["Wou ass d'Toilette?", 'Where is the toilet?'],
        ['Ech hunn Honger.', "I'm hungry. (lit. I have hunger)"],
        ['Waasser, wann ech gelift.', 'Water, please.'],
        ['Bis muer!', 'See you tomorrow!'],
        ['Et ass lecker!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: "D'Marie huet Honger", en: 'Marie is hungry', lines: [
      ['Moien~hello|!|Ech~I|heeschen~am called|Marie~Marie|.', 'Hello! My name is Marie.'],
      ['Ech~I|hunn~have|Honger~hunger|.', "I'm hungry."],
      ['Waasser~water|a~and|Brout~bread|,|wann ech gelift~please|.', 'Water and bread, please.'],
      ["D'Iessen~the food|ass~is|lecker~delicious|!|Merci~thank you|!", 'The food is delicious! Thank you!']
    ] }
  ]
});
