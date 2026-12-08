/* Somali — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'so', name: 'Somali', native: 'Soomaali', speech: 'so-SO', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['iska warran', 'hello (lit. what news?)'],
        ['nabadgelyo', 'goodbye'],
        ['mahadsanid', 'thank you'],
        ['fadlan', 'please'],
        ['haa', 'yes'],
        ['maya', 'no'],
        ['waan ka xumahay', 'sorry (lit. I feel bad about it)'],
        ['subax wanaagsan', 'good morning'],
        ['habeen wanaagsan', 'good night'],
        ['saaxiib', 'friend'],
        ['aniga', 'I / me'],
        ['adiga', 'you'],
        ['wanaagsan', 'good'],
        ['nin', 'man'],
        ['haweeney', 'woman']
      ],
      phrases: [
        ['Sidee tahay?', 'How are you?'],
        ['Waan fiicanahay, mahadsanid.', "I'm fine, thank you."],
        ['Magacaa?', 'What is your name?'],
        ['Magacaygu waa Cali.', 'My name is Cali (Ali).'],
        ['Ma fahmin.', "I don't understand."],
        ['Maya, mahadsanid.', 'No, thank you.']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['kow', 'one'],
        ['laba', 'two'],
        ['saddex', 'three'],
        ['afar', 'four'],
        ['shan', 'five'],
        ['lix', 'six'],
        ['toddobo', 'seven'],
        ['siddeed', 'eight'],
        ['sagaal', 'nine'],
        ['toban', 'ten'],
        ['biyo', 'water'],
        ['cunto', 'food'],
        ['macaan', 'delicious / sweet'],
        ['maanta', 'today'],
        ['berri', 'tomorrow']
      ],
      phrases: [
        ['Waa imisa?', 'How much is it?'],
        ['Waan gaajaysanahay.', "I'm hungry."],
        ['Biyo, fadlan.', 'Water, please.'],
        ['Haa, fadlan.', 'Yes, please.'],
        ['Waa macaan!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Cali iyo cuntada', en: 'Cali and the food', lines: [
      ['Iska~(greeting)|warran~what news|!|Magacaygu~my name|waa~is|Cali~Cali|.', 'Hello! My name is Cali.'],
      ['Waan~I am|gaajaysanahay~hungry|.', "I'm hungry."],
      ['Biyo~water|,|fadlan~please|.', 'Water, please.'],
      ['Cuntadu~the food|waa~is|macaan~delicious|!|Mahadsanid~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
