/* Cebuano — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ceb', name: 'Cebuano', native: 'Binisaya', speech: 'ceb-PH', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['kumusta', 'hello'],
        ['babay', 'goodbye'],
        ['salamat', 'thank you'],
        ['palihug', 'please'],
        ['oo', 'yes'],
        ['dili', 'no'],
        ['pasayloa ko', 'sorry (lit. forgive me)'],
        ['maayong buntag', 'good morning'],
        ['maayong hapon', 'good afternoon'],
        ['maayong gabii', 'good evening / good night'],
        ['higala', 'friend'],
        ['ako', 'I'],
        ['ikaw', 'you'],
        ['maayo', 'good / fine'],
        ['lalaki', 'man'],
        ['babaye', 'woman']
      ],
      phrases: [
        ['Kumusta ka?', 'How are you?'],
        ['Maayo man, salamat.', "I'm fine, thank you."],
        ['Unsa imong ngalan?', 'What is your name?'],
        ['Ako si Maria.', "I'm Maria. / My name is Maria."],
        ['Wala ko kasabot.', "I don't understand."],
        ['Daghang salamat.', 'Thank you very much.']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['usa', 'one'],
        ['duha', 'two'],
        ['tulo', 'three'],
        ['upat', 'four'],
        ['lima', 'five'],
        ['unom', 'six'],
        ['pito', 'seven'],
        ['walo', 'eight'],
        ['siyam', 'nine'],
        ['napulo', 'ten'],
        ['tubig', 'water'],
        ['pagkaon', 'food'],
        ['lami', 'delicious / tasty'],
        ['karon', 'today / now'],
        ['ugma', 'tomorrow']
      ],
      phrases: [
        ['Tagpila ni?', 'How much is this?'],
        ['Asa ang CR?', 'Where is the toilet? (CR = comfort room)'],
        ['Gigutom ko.', "I'm hungry."],
        ['Tubig, palihug.', 'Water, please.'],
        ['Kita ta ugma!', 'See you tomorrow!'],
        ['Lami kaayo!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Gigutom si Maria', en: 'Maria is hungry', lines: [
      ['Kumusta~hello|!|Ako~I|si~(name marker)|Maria~Maria|.', "Hello! I'm Maria."],
      ['Gigutom~hungry|ko~I|.', "I'm hungry."],
      ['Tubig~water|,|palihug~please|.', 'Water, please.'],
      ['Lami~delicious|kaayo~very|!|Salamat~thank you|!', "It's delicious! Thank you!"]
    ] }
  ]
});
