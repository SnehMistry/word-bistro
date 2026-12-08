/* Low German — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'nds', name: 'Low German', native: 'Plattdüütsch', speech: 'nds-DE', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['moin', 'hello'],
        ['tschüss', 'bye'],
        ['danke', 'thank you'],
        ['bitte', 'please'],
        ['jo', 'yes'],
        ['nee', 'no'],
        ['Entschülligen', 'sorry / excuse me'],
        ['goden Morgen', 'good morning'],
        ['gode Nacht', 'good night'],
        ['Fründ', 'friend'],
        ['ik', 'I'],
        ['du', 'you (informal)'],
        ['good', 'good'],
        ['Mann', 'man'],
        ['Fru', 'woman']
      ],
      phrases: [
        ['Wo geiht di dat?', 'How are you?'],
        ['Good, danke.', "I'm fine, thank you."],
        ['Wo heetst du?', 'What is your name?'],
        ['Ik heet Hinnerk.', 'My name is Hinnerk.'],
        ['Ik verstah dat nich.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['een', 'one'],
        ['twee', 'two'],
        ['dree', 'three'],
        ['veer', 'four'],
        ['fief', 'five'],
        ['söss', 'six'],
        ['söven', 'seven'],
        ['acht', 'eight'],
        ['negen', 'nine'],
        ['teihn', 'ten'],
        ['Water', 'water'],
        ['Eten', 'food'],
        ['lecker', 'delicious / tasty'],
        ['Broot', 'bread'],
        ['Fisch', 'fish'],
        ['vandaag', 'today'],
        ['morgen', 'tomorrow']
      ],
      phrases: [
        ['Wat kost dat?', 'How much is it?'],
        ['Ik heff Hunger.', "I'm hungry. (lit. I have hunger)"],
        ['Water, bitte.', 'Water, please.'],
        ['Bit morgen!', 'See you tomorrow!'],
        ['Dat is lecker!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Hinnerk hett Hunger', en: 'Hinnerk is hungry', lines: [
      ['Moin~hello|!|Ik~I|heet~am called|Hinnerk~Hinnerk|.', 'Hello! My name is Hinnerk.'],
      ['Ik~I|heff~have|Hunger~hunger|.', "I'm hungry."],
      ['Fisch~fish|un~and|Broot~bread|,|bitte~please|.', 'Fish and bread, please.'],
      ['Dat~that|is~is|lecker~delicious|!|Danke~thank you|!', "That's delicious! Thank you!"]
    ] }
  ]
});
