/* Breton — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'br', name: 'Breton', native: 'Brezhoneg', speech: 'br-FR', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['demat', 'hello (lit. good day)'],
        ['kenavo', 'goodbye'],
        ['trugarez', 'thank you'],
        ['mar plij', 'please'],
        ['ya', 'yes'],
        ['nann', 'no'],
        ['digarezit', 'sorry / excuse me'],
        ['noz vat', 'good night'],
        ['mignon', 'friend'],
        ['me', 'I / me'],
        ['te', 'you (informal)'],
        ['mat', 'good'],
        ['gwaz', 'man'],
        ['maouez', 'woman']
      ],
      phrases: [
        ['Mont a ra mat?', 'How are you? (lit. is it going well?)'],
        ['Mat an traoù, trugarez.', "I'm fine, thank you. (lit. things are good)"],
        ['Petra eo da anv?', 'What is your name?'],
        ['Yann eo ma anv.', 'My name is Yann.'],
        ['Ne gomprenan ket.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['unan', 'one'],
        ['daou', 'two'],
        ['tri', 'three'],
        ['pevar', 'four'],
        ['pemp', 'five'],
        ["c'hwec'h", 'six'],
        ['seizh', 'seven'],
        ['eizh', 'eight'],
        ['nav', 'nine'],
        ['dek', 'ten'],
        ['dour', 'water'],
        ['boued', 'food'],
        ['bara', 'bread'],
        ['krampouezh', 'crêpes / pancakes'],
        ['sistr', 'cider'],
        ['hiziv', 'today'],
        ["warc'hoazh", 'tomorrow']
      ],
      phrases: [
        ['Pegement eo?', 'How much is it?'],
        ['Naon am eus.', "I'm hungry. (lit. I have hunger)"],
        ['Dour, mar plij.', 'Water, please.'],
        ["Ken warc'hoazh!", 'See you tomorrow!'],
        ['Mat-tre eo!', "It's delicious! (lit. it's very good)"],
        ["Yec'hed mat!", 'Cheers! (lit. good health)']
      ] }
  ],
  stories: [
    { title: 'Naon en deus Yann', en: 'Yann is hungry', lines: [
      ['Demat~hello|!|Yann~Yann|eo~is|ma~my|anv~name|.', 'Hello! My name is Yann.'],
      ['Naon~hunger|am eus~I have|.', "I'm hungry."],
      ['Krampouezh~crêpes|ha~and|sistr~cider|,|mar plij~please|.', 'Crêpes and cider, please.'],
      ['Mat-tre~very good|eo~it is|!|Trugarez~thank you|!', "It's delicious! Thank you!"]
    ] }
  ]
});
