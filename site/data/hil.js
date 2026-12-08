/* Hiligaynon — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'hil', name: 'Hiligaynon', native: 'Ilonggo', speech: 'hil-PH', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['kumusta', 'hello'],
        ['babay', 'goodbye'],
        ['salamat', 'thank you'],
        ['palihog', 'please'],
        ['huo', 'yes'],
        ['indi', 'no / not'],
        ['pasensya', 'sorry / excuse me'],
        ['maayong aga', 'good morning'],
        ['maayong hapon', 'good afternoon'],
        ['maayong gab-i', 'good evening / good night'],
        ['abyan', 'friend'],
        ['ako', 'I / me'],
        ['ikaw', 'you'],
        ['maayo', 'good / fine'],
        ['lalaki', 'man'],
        ['babayi', 'woman']
      ],
      phrases: [
        ['Kumusta ka?', 'How are you?'],
        ['Maayo man, salamat.', "I'm fine, thank you."],
        ['Ano ang ngalan mo?', 'What is your name?'],
        ['Ako si Maria.', "I'm Maria. / My name is Maria."],
        ['Salamat gid!', 'Thank you very much! (gid = really)']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['isa', 'one'],
        ['duha', 'two'],
        ['tatlo', 'three'],
        ['apat', 'four'],
        ['lima', 'five'],
        ['anom', 'six'],
        ['pito', 'seven'],
        ['walo', 'eight'],
        ['siyam', 'nine'],
        ['napulo', 'ten'],
        ['tubig', 'water'],
        ['pagkaon', 'food'],
        ['namit', 'delicious / tasty'],
        ['subong', 'today / now'],
        ['buwas', 'tomorrow']
      ],
      phrases: [
        ['Tag-pila ini?', 'How much is this?'],
        ['Diin ang CR?', 'Where is the toilet? (CR = comfort room)'],
        ['Gutom na ako.', "I'm hungry. (lit. I'm hungry now)"],
        ['Tubig, palihog.', 'Water, please.'],
        ['Namit gid!', "It's delicious! (lit. really tasty)"]
      ] }
  ],
  stories: [
    { title: 'Gutom si Maria', en: 'Maria is hungry', lines: [
      ['Kumusta~hello|!|Ako~I|si~(name marker)|Maria~Maria|.', "Hello! I'm Maria."],
      ['Gutom~hungry|na~now / already|ako~I|.', "I'm hungry."],
      ['Tubig~water|,|palihog~please|.', 'Water, please.'],
      ['Namit~delicious|gid~really|!|Salamat~thank you|!', "It's delicious! Thank you!"]
    ] }
  ]
});
