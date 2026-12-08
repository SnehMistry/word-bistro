/* Kurdish (Kurmanji, Latin/Hawar alphabet) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ku', name: 'Kurdish', native: 'Kurdî', speech: 'ku-TR', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['silav', 'hello'],
        ['bi xatirê te', 'goodbye'],
        ['spas', 'thank you'],
        ['ji kerema xwe', 'please'],
        ['erê', 'yes'],
        ['na', 'no'],
        ['bibore', 'sorry / excuse me'],
        ['beyanî baş', 'good morning'],
        ['şev baş', 'good night'],
        ['heval', 'friend'],
        ['ez', 'I'],
        ['tu', 'you (informal)'],
        ['hûn', 'you (polite or plural)'],
        ['baş', 'good'],
        ['mêr', 'man'],
        ['jin', 'woman']
      ],
      phrases: [
        ['Tu çawa yî?', 'How are you?'],
        ['Ez baş im, spas.', "I'm fine, thank you."],
        ['Navê te çi ye?', 'What is your name?'],
        ['Navê min Azad e.', 'My name is Azad.'],
        ['Ez kêfxweş bûm.', 'Nice to meet you. (lit. I was pleased)'],
        ['Ez fêm nakim.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['yek', 'one'],
        ['du', 'two'],
        ['sê', 'three'],
        ['çar', 'four'],
        ['pênc', 'five'],
        ['şeş', 'six'],
        ['heft', 'seven'],
        ['heşt', 'eight'],
        ['neh', 'nine'],
        ['deh', 'ten'],
        ['av', 'water'],
        ['xwarin', 'food'],
        ['xweş', 'delicious / nice'],
        ['nan', 'bread'],
        ['îro', 'today'],
        ['sibê', 'tomorrow']
      ],
      phrases: [
        ['Ev bi çiqas e?', 'How much is it? (lit. how much is this?)'],
        ['Tuwalet li ku ye?', 'Where is the toilet?'],
        ['Ez birçî me.', "I'm hungry."],
        ['Av, ji kerema xwe.', 'Water, please.'],
        ['Heta sibê!', 'See you tomorrow! (lit. until tomorrow)'],
        ['Gelek xweş e!', "It's delicious! (lit. very nice)"]
      ] }
  ],
  stories: [
    { title: 'Azad birçî ye', en: 'Azad is hungry', lines: [
      ['Silav~hello|!|Navê~the name of|min~me|Azad~Azad|e~is|.', 'Hello! My name is Azad.'],
      ['Ez~I|birçî~hungry|me~am|.', "I'm hungry."],
      ['Av~water|,|ji kerema xwe~please|.', 'Water, please.'],
      ['Xwarin~(the) food|gelek~very|xweş~tasty|e~is|!|Spas~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
