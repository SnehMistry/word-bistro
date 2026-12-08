/* Danish — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'da', name: 'Danish', native: 'Dansk', speech: 'da-DK', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['hej', 'hello / hi'],
        ['farvel', 'goodbye'],
        ['tak', 'thank you'],
        ['ja', 'yes'],
        ['nej', 'no'],
        ['undskyld', 'sorry / excuse me'],
        ['godmorgen', 'good morning'],
        ['godnat', 'good night'],
        ['ven', 'friend'],
        ['jeg', 'I'],
        ['du', 'you'],
        ['god', 'good'],
        ['mand', 'man'],
        ['kvinde', 'woman']
      ],
      phrases: [
        ['Hvordan har du det?', 'How are you?'],
        ['Godt, tak.', "I'm fine, thank you."],
        ['Hvad hedder du?', 'What is your name?'],
        ['Jeg hedder Mette.', 'My name is Mette.'],
        ['Hyggeligt at møde dig.', 'Nice to meet you.'],
        ['Jeg forstår det ikke.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['en', 'one'],
        ['to', 'two'],
        ['tre', 'three'],
        ['fire', 'four'],
        ['fem', 'five'],
        ['seks', 'six'],
        ['syv', 'seven'],
        ['otte', 'eight'],
        ['ni', 'nine'],
        ['ti', 'ten'],
        ['vand', 'water'],
        ['mad', 'food'],
        ['lækker', 'delicious'],
        ['brød', 'bread'],
        ['i dag', 'today'],
        ['i morgen', 'tomorrow']
      ],
      phrases: [
        ['Hvad koster det?', 'How much is it?'],
        ['Hvor er toilettet?', 'Where is the toilet?'],
        ['Jeg er sulten.', "I'm hungry."],
        ['Vand, tak.', 'Water, please.'],
        ['Vi ses i morgen!', 'See you tomorrow!'],
        ['Det smager dejligt!', "It's delicious! (lit. it tastes lovely)"]
      ] }
  ],
  stories: [
    { title: 'Mette er sulten', en: 'Mette is hungry', lines: [
      ['Hej~hi|!|Jeg~I|hedder~am called|Mette~Mette|.', 'Hi! My name is Mette.'],
      ['Jeg~I|er~am|sulten~hungry|.', "I'm hungry."],
      ['Vand~water|og~and|brød~bread|,|tak~please|.', 'Water and bread, please.'],
      ['Maden~the food|er~is|lækker~delicious|!|Tak~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
