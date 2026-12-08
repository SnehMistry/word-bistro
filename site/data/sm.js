/* Samoan — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'sm', name: 'Samoan', native: 'Gagana Sāmoa', speech: 'sm-WS', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['tālofa', 'hello'],
        ['tōfā', 'goodbye'],
        ["fa'afetai", 'thank you'],
        ["fa'amolemole", 'please'],
        ['ioe', 'yes'],
        ['leai', 'no'],
        ["fa'amalie atu", 'sorry / excuse me'],
        ['manuia le pō', 'good night'],
        ['uō', 'friend'],
        ["a'u", 'I / me'],
        ["'oe", 'you'],
        ['lelei', 'good'],
        ['tamāloa', 'man'],
        ['fafine', 'woman']
      ],
      phrases: [
        ["O a mai 'oe?", 'How are you?'],
        ["Manuia, fa'afetai.", "I'm fine, thank you."],
        ['O ai lou igoa?', 'What is your name?'],
        ["O lo'u igoa o Sina.", 'My name is Sina.'],
        ['Afio mai!', 'Welcome!'],
        ["Fa'afetai tele!", 'Thank you very much!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['tasi', 'one'],
        ['lua', 'two'],
        ['tolu', 'three'],
        ['fā', 'four'],
        ['lima', 'five'],
        ['ono', 'six'],
        ['fitu', 'seven'],
        ['valu', 'eight'],
        ['iva', 'nine'],
        ['sefulu', 'ten'],
        ['vai', 'water'],
        ["mea'ai", 'food'],
        ['manaia', 'nice / lovely'],
        ['falaoa', 'bread'],
        ["i'a", 'fish'],
        ['taeao', 'tomorrow / morning']
      ],
      phrases: [
        ['E fia le tau?', 'How much is it?'],
        ["Ua ou fia 'ai.", "I'm hungry. (lit. I want to eat)"],
        ["Vai, fa'amolemole.", 'Water, please.'],
        ["Manaia le mea'ai!", 'The food is lovely!']
      ] }
  ],
  stories: [
    { title: "Ua fia 'ai Sina", en: 'Sina is hungry', lines: [
      ["Tālofa~hello|!|O~(marker)|lo'u~my|igoa~name|o~(is)|Sina~Sina|.", 'Hello! My name is Sina.'],
      ["Ua~(now)|ou~I|fia~want|'ai~to eat|.", "I'm hungry."],
      ["I'a~fish|ma~and|vai~water|,|fa'amolemole~please|.", 'Fish and water, please.'],
      ["Manaia~lovely|le~the|mea'ai~food|!|Fa'afetai~thank you|!", 'The food is lovely! Thank you!']
    ] }
  ]
});
