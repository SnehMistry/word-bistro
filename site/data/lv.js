/* Latvian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'lv', name: 'Latvian', native: 'Latviešu', speech: 'lv-LV', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['sveiki', 'hello'],
        ['uz redzēšanos', 'goodbye'],
        ['paldies', 'thank you'],
        ['lūdzu', 'please'],
        ['jā', 'yes'],
        ['nē', 'no'],
        ['atvainojiet', 'sorry / excuse me'],
        ['labrīt', 'good morning'],
        ['ar labu nakti', 'good night'],
        ['draugs', 'friend'],
        ['es', 'I'],
        ['tu', 'you (informal)'],
        ['labs', 'good'],
        ['vīrietis', 'man'],
        ['sieviete', 'woman']
      ],
      phrases: [
        ['Kā tev iet?', 'How are you?'],
        ['Labi, paldies.', "I'm fine, thank you."],
        ['Kā tevi sauc?', 'What is your name?'],
        ['Mani sauc Anna.', 'My name is Anna.'],
        ['Prieks iepazīties.', 'Nice to meet you.'],
        ['Es nesaprotu.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['viens', 'one'],
        ['divi', 'two'],
        ['trīs', 'three'],
        ['četri', 'four'],
        ['pieci', 'five'],
        ['seši', 'six'],
        ['septiņi', 'seven'],
        ['astoņi', 'eight'],
        ['deviņi', 'nine'],
        ['desmit', 'ten'],
        ['ūdens', 'water'],
        ['ēdiens', 'food'],
        ['garšīgs', 'delicious / tasty'],
        ['maize', 'bread'],
        ['šodien', 'today'],
        ['rīt', 'tomorrow']
      ],
      phrases: [
        ['Cik tas maksā?', 'How much is it?'],
        ['Kur ir tualete?', 'Where is the toilet?'],
        ['Esmu izsalkusi.', "I'm hungry. (said by a woman)"],
        ['Ūdeni, lūdzu.', 'Water, please.'],
        ['Līdz rītam!', 'See you tomorrow!'],
        ['Ļoti garšīgi!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Anna ir izsalkusi', en: 'Anna is hungry', lines: [
      ['Sveiki~hello|!|Mani~me|sauc~(they) call|Anna~Anna|.', 'Hello! My name is Anna.'],
      ['Esmu~I am|izsalkusi~hungry|.', "I'm hungry."],
      ['Ūdeni~water|un~and|maizi~bread|,|lūdzu~please|.', 'Water and bread, please.'],
      ['Ļoti~very|garšīgi~tasty|!|Paldies~thank you|!', "It's delicious! Thank you!"]
    ] }
  ]
});
