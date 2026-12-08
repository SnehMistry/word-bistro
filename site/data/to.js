/* Tongan — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'to', name: 'Tongan', native: 'Lea faka-Tonga', speech: 'to-TO', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['mālō e lelei', 'hello'],
        ["'alu ā", 'goodbye (to someone leaving)'],
        ['nofo ā', 'goodbye (to someone staying)'],
        ['mālō', 'thank you'],
        ['kātaki', 'please'],
        ["'io", 'yes'],
        ["'ikai", 'no'],
        ['fakamolemole', 'sorry / excuse me'],
        ["kaume'a", 'friend'],
        ['au', 'I / me'],
        ['koe', 'you'],
        ['lelei', 'good'],
        ['tangata', 'man'],
        ['fefine', 'woman']
      ],
      phrases: [
        ['Fēfē hake?', 'How are you?'],
        ['Sai pē, mālō.', "I'm fine, thank you."],
        ['Ko hai ho hingoa?', 'What is your name?'],
        ['Ko hoku hingoa ko Sione.', 'My name is Sione.'],
        ['Talitali fiefia!', 'Welcome!'],
        ["Mālō 'aupito!", 'Thank you very much!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['taha', 'one'],
        ['ua', 'two'],
        ['tolu', 'three'],
        ['fā', 'four'],
        ['nima', 'five'],
        ['ono', 'six'],
        ['fitu', 'seven'],
        ['valu', 'eight'],
        ['hiva', 'nine'],
        ['hongofulu', 'ten'],
        ['vai', 'water'],
        ["me'akai", 'food'],
        ['ifo', 'delicious / tasty'],
        ['ika', 'fish'],
        ["'ufi", 'yam'],
        ['niu', 'coconut'],
        ["'aho ni", 'today'],
        ["'apongipongi", 'tomorrow']
      ],
      phrases: [
        ["'Oku ou fiekaia.", "I'm hungry."],
        ['Vai, kātaki.', 'Water, please.'],
        ["'Oku ifo 'aupito!", "It's very delicious!"],
        ["Toki sio 'apongipongi!", 'See you tomorrow!']
      ] }
  ],
  stories: [
    { title: "'Oku fiekaia 'a Sione", en: 'Sione is hungry', lines: [
      ['Mālō e lelei~hello|!|Ko~(marker)|hoku~my|hingoa~name|ko~(is)|Sione~Sione|.', 'Hello! My name is Sione.'],
      ["'Oku~(present tense)|ou~I|fiekaia~hungry|.", "I'm hungry."],
      ['Ika~fish|mo e~and|vai~water|,|kātaki~please|.', 'Fish and water, please.'],
      ["'Oku~(present tense)|ifo~delicious|'aupito~very|!|Mālō~thank you|!", "It's very delicious! Thank you!"]
    ] }
  ]
});
