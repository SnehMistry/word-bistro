/* Oromo — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'om', name: 'Oromo', native: 'Afaan Oromoo', speech: 'om-ET', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['Akkam', 'hello (lit. how?)'],
        ['Nagaatti', 'goodbye'],
        ['Galatoomi', 'thank you'],
        ['Maaloo', 'please'],
        ['Eeyyee', 'yes'],
        ['Lakki', 'no'],
        ['Dhiifama', 'sorry / excuse me'],
        ['Nagaan bulaa', 'good night (lit. spend the night in peace)'],
        ['michuu', 'friend'],
        ['ani', 'I'],
        ['ati', 'you (one person)'],
        ['isin', 'you (polite / plural)'],
        ['gaarii', 'good'],
        ['dhiira', 'man / male'],
        ['dubartii', 'woman'],
        ['nagaa', 'peace']
      ],
      phrases: [
        ['Akkam jirta?', 'How are you?'],
        ['Nagaa dha, galatoomi.', "I'm fine, thank you. (lit. it is peace)"],
        ['Maqaan kee eenyu?', 'What is your name?'],
        ['Maqaan koo Caalaa dha.', 'My name is Chala.'],
        ['Baga nagaan dhufte!', 'Welcome!'],
        ['Hin beeku.', "I don't know."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['tokko', 'one'],
        ['lama', 'two'],
        ['sadii', 'three'],
        ['afur', 'four'],
        ['shan', 'five'],
        ['jaha', 'six'],
        ['torba', 'seven'],
        ['saddeet', 'eight'],
        ['sagal', 'nine'],
        ['kudhan', 'ten'],
        ['bishaan', 'water'],
        ['nyaata', 'food'],
        ["mi'aawaa", 'delicious'],
        ['buna', 'coffee'],
        ['aannan', 'milk'],
        ["har'a", 'today'],
        ['boru', 'tomorrow']
      ],
      phrases: [
        ['Kun meeqa?', 'How much is this?'],
        ["Ani beela'eera.", "I'm hungry."],
        ['Maaloo, bishaan naaf kenni.', 'Water, please. (lit. please give me water)'],
        ["Mi'aawaa dha!", "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Caalaa fi nyaata', en: 'Chala and the food', lines: [
      ['Akkam~hello|!|Maqaan~name|koo~my|Caalaa~Chala|dha~is|.', 'Hello! My name is Chala.'],
      ["Ani~I|beela'eera~am hungry|.", "I'm hungry."],
      ['Maaloo~please|,|bishaan~water|naaf~to me|kenni~give|.', 'Please give me water.'],
      ["Nyaanni~the food|mi'aawaa~delicious|dha~is|!|Galatoomi~thank you|!", 'The food is delicious! Thank you!']
    ] }
  ]
});
