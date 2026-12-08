/* Central Bikol (Naga standard) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'bik', name: 'Central Bikol', native: 'Bikol', speech: 'bik-PH', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['kumusta', 'hello'],
        ['paaram', 'goodbye'],
        ['Dios mabalos', 'thank you'],
        ['tabi', 'please (polite word)'],
        ['iyo', 'yes'],
        ['dai', 'no / not'],
        ['pasensya', 'sorry / excuse me'],
        ['marhay na aga', 'good morning'],
        ['marhay na hapon', 'good afternoon'],
        ['marhay na banggi', 'good evening / good night'],
        ['ako', 'I / me'],
        ['ika', 'you'],
        ['marhay', 'good / fine'],
        ['lalaki', 'man'],
        ['babayi', 'woman']
      ],
      phrases: [
        ['Kumusta ka?', 'How are you?'],
        ['Marhay man, Dios mabalos.', "I'm fine, thank you."],
        ['Ano an pangaran mo?', 'What is your name?'],
        ['Ako si Maria.', "I'm Maria. / My name is Maria."],
        ['Dai ko aram.', "I don't know."],
        ['Dios mabalos tabi!', 'Thank you very much! (polite)']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['saro', 'one'],
        ['duwa', 'two'],
        ['tulo', 'three'],
        ['apat', 'four'],
        ['lima', 'five'],
        ['anom', 'six'],
        ['pito', 'seven'],
        ['walo', 'eight'],
        ['siyam', 'nine'],
        ['sampulo', 'ten'],
        ['tubig', 'water'],
        ['kakanon', 'food'],
        ['masiram', 'delicious / tasty'],
        ['ngonyan', 'today / now']
      ],
      phrases: [
        ['Hain an CR?', 'Where is the toilet? (CR = comfort room)'],
        ['Gutom na ako.', "I'm hungry. (lit. I'm hungry now)"],
        ['Tubig tabi.', 'Water, please.'],
        ['Masiram!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Gutom si Maria', en: 'Maria is hungry', lines: [
      ['Kumusta~hello|!|Ako~I|si~(name marker)|Maria~Maria|.', "Hello! I'm Maria."],
      ['Gutom~hungry|na~now / already|ako~I|.', "I'm hungry."],
      ['Tubig~water|tabi~please|.', 'Water, please.'],
      ['Masiram~delicious|!|Dios mabalos~thank you|!', "It's delicious! Thank you!"]
    ] }
  ]
});
