/* Māori (Te Reo Māori) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'mi', name: 'Māori', native: 'Te Reo Māori', speech: 'mi-NZ', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['kia ora', 'hello / thanks (informal)'],
        ['tēnā koe', 'hello (formal, to one person)'],
        ['ka kite anō', 'goodbye / see you again'],
        ['ngā mihi', 'thank you / regards'],
        ['āe', 'yes'],
        ['kāo', 'no'],
        ['aroha mai', 'sorry'],
        ['mōrena', 'good morning'],
        ['pō mārie', 'good night'],
        ['hoa', 'friend'],
        ['au', 'I / me'],
        ['koe', 'you (one person)'],
        ['pai', 'good'],
        ['tāne', 'man'],
        ['wahine', 'woman']
      ],
      phrases: [
        ['Kei te pēhea koe?', 'How are you?'],
        ['Kei te pai ahau.', "I'm fine. (lit. I am good)"],
        ['Ko wai tō ingoa?', 'What is your name?'],
        ['Ko Aroha tōku ingoa.', 'My name is Aroha.'],
        ['Kāore au i te mōhio.', "I don't know."],
        ['Haere mai!', 'Welcome! (lit. come here)']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['tahi', 'one'],
        ['rua', 'two'],
        ['toru', 'three'],
        ['whā', 'four'],
        ['rima', 'five'],
        ['ono', 'six'],
        ['whitu', 'seven'],
        ['waru', 'eight'],
        ['iwa', 'nine'],
        ['tekau', 'ten'],
        ['wai', 'water'],
        ['kai', 'food'],
        ['reka', 'delicious / sweet'],
        ['kūmara', 'sweet potato'],
        ['ināianei', 'now'],
        ['āpōpō', 'tomorrow']
      ],
      phrases: [
        ['E hia te utu?', 'How much is it?'],
        ['Kei te hiakai ahau.', "I'm hungry."],
        ['He wai, koa.', 'Water, please.'],
        ['Ka kite āpōpō!', 'See you tomorrow!'],
        ['He reka te kai!', 'The food is delicious!']
      ] }
  ],
  stories: [
    { title: 'Kei te hiakai a Aroha', en: 'Aroha is hungry', lines: [
      ['Kia ora~hello|!|Ko~(name marker)|Aroha~Aroha|tōku~my|ingoa~name|.', 'Hello! My name is Aroha.'],
      ['Kei te~(present tense)|hiakai~hungry|ahau~I|.', "I'm hungry."],
      ['He~some|wai~water|,|koa~please|.', 'Water, please.'],
      ['He~(it is)|reka~delicious|te~the|kai~food|!|Ngā mihi~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
