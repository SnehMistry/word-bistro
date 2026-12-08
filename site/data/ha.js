/* Hausa — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ha', name: 'Hausa', native: 'Hausa', speech: 'ha-NG', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['sannu', 'hello'],
        ['sai an jima', 'goodbye (see you later)'],
        ['na gode', 'thank you'],
        ['don Allah', 'please'],
        ['i', 'yes'],
        ["a'a", 'no'],
        ['yi haƙuri', 'sorry'],
        ['ina kwana', 'good morning (lit. how did you sleep?)'],
        ['sai da safe', 'good night (lit. until morning)'],
        ['aboki', 'friend (male)'],
        ['ni', 'I / me'],
        ['kai', 'you (to a man)'],
        ['ke', 'you (to a woman)'],
        ['mai kyau', 'good'],
        ['namiji', 'man'],
        ['mace', 'woman']
      ],
      phrases: [
        ['Yaya kake?', 'How are you? (to a man)'],
        ['Lafiya lau, na gode.', "I'm fine, thank you."],
        ['Mene ne sunanka?', 'What is your name? (to a man)'],
        ['Sunana Musa.', 'My name is Musa.'],
        ['Sannu da zuwa.', 'Welcome.'],
        ['Ban gane ba.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ɗaya', 'one'],
        ['biyu', 'two'],
        ['uku', 'three'],
        ['huɗu', 'four'],
        ['biyar', 'five'],
        ['shida', 'six'],
        ['bakwai', 'seven'],
        ['takwas', 'eight'],
        ['tara', 'nine'],
        ['goma', 'ten'],
        ['ruwa', 'water'],
        ['abinci', 'food'],
        ['mai daɗi', 'delicious'],
        ['yau', 'today'],
        ['gobe', 'tomorrow']
      ],
      phrases: [
        ['Nawa ne?', 'How much is it?'],
        ['Ina bayan gida?', 'Where is the toilet?'],
        ['Ina jin yunwa.', "I'm hungry."],
        ['Ruwa, don Allah.', 'Water, please.'],
        ['Sai gobe!', 'See you tomorrow!'],
        ['Yana da daɗi!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Musa da abinci', en: 'Musa and the food', lines: [
      ['Sannu~hello|!|Sunana~my name is|Musa~Musa|.', 'Hello! My name is Musa.'],
      ['Ina~I am|jin~feeling|yunwa~hunger|.', "I'm hungry."],
      ['Ruwa~water|,|don Allah~please|.', 'Water, please.'],
      ['Abinci~food|yana~it is|da~with|daɗi~tastiness|!|Na gode~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
