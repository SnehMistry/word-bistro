/* Waray — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'war', name: 'Waray', native: 'Winaray', speech: 'war-PH', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['kumusta', 'hello'],
        ['maupay nga aga', 'good morning'],
        ['maupay nga kulop', 'good afternoon'],
        ['maupay nga gab-i', 'good evening / good night'],
        ['salamat', 'thank you'],
        ['alayon', 'please'],
        ['oo', 'yes'],
        ['diri', 'no / not'],
        ['pasayloa ako', 'sorry (lit. forgive me)'],
        ['sangkay', 'friend'],
        ['ako', 'I / me'],
        ['ikaw', 'you'],
        ['maupay', 'good'],
        ['lalaki', 'man'],
        ['babaye', 'woman']
      ],
      phrases: [
        ['Kumusta ka?', 'How are you?'],
        ['Maupay man, salamat.', "I'm fine, thank you."],
        ['Ano an imo ngaran?', 'What is your name?'],
        ['Ako hi Maria.', "I'm Maria. / My name is Maria."],
        ['Damo nga salamat!', 'Thank you very much!']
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
        ['marasa', 'delicious / tasty'],
        ['kan-on', 'rice (cooked)'],
        ['ugma', 'tomorrow']
      ],
      phrases: [
        ['Tag-pira ini?', 'How much is this?'],
        ['Diin an CR?', 'Where is the toilet? (CR = comfort room)'],
        ['Gutom ako.', "I'm hungry."],
        ['Tubig, alayon.', 'Water, please.'],
        ['Marasa!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Gutom hi Maria', en: 'Maria is hungry', lines: [
      ['Kumusta~hello|!|Ako~I|hi~(name marker)|Maria~Maria|.', "Hello! I'm Maria."],
      ['Gutom~hungry|ako~I|.', "I'm hungry."],
      ['Kan-on~rice|ngan~and|tubig~water|,|alayon~please|.', 'Rice and water, please.'],
      ['Marasa~delicious|!|Salamat~thank you|!', "It's delicious! Thank you!"]
    ] }
  ]
});
