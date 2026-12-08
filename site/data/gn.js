/* Guaraní (Paraguayan Guaraní, standard spelling) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'gn', name: 'Guarani', native: 'Avañeʼẽ', speech: 'gn-PY', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['maitei', 'hello / greetings'],
        ['jajotopata', 'goodbye / see you (lit. we will meet)'],
        ['aguyje', 'thank you'],
        ['héẽ', 'yes'],
        ['nahániri', 'no'],
        ['ára porã', 'good day'],
        ["ka'aru porã", 'good afternoon'],
        ['pyhare porã', 'good night'],
        ['angirũ', 'friend'],
        ['che', 'I / my'],
        ['nde', 'you (one person) / your'],
        ['porã', 'good / beautiful'],
        ["kuimba'e", 'man'],
        ['kuña', 'woman'],
        ['sy', 'mother'],
        ['túva', 'father'],
        ['óga', 'house']
      ],
      phrases: [
        ["Mba'éichapa?", 'How are you? / Hello!'],
        ['Iporã, ha nde?', "I'm fine, and you? (lit. it's good)"],
        ["Mba'éichapa nde réra?", 'What is your name?'],
        ['Che réra Ana.', 'My name is Ana.'],
        ['Ndaikuaái.', "I don't know."],
        ['Aguyjevete!', 'Thank you very much!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['peteĩ', 'one'],
        ['mokõi', 'two'],
        ['mbohapy', 'three'],
        ['irundy', 'four'],
        ['po', 'five'],
        ['poteĩ', 'six'],
        ['pokõi', 'seven'],
        ['poapy', 'eight'],
        ['porundy', 'nine'],
        ['pa', 'ten'],
        ['y', 'water'],
        ["tembi'u", 'food'],
        ["ko'ãga", 'now'],
        ["ko'ẽrõ", 'tomorrow'],
        ["so'o", 'meat'],
        ["mandi'o", 'cassava'],
        ['chipa', 'chipa (cheese bread)']
      ],
      phrases: [
        ['Che ñembyahýi.', "I'm hungry."],
        ['Aipota y.', 'I want water.'],
        ["Ha'u tembi'u.", 'I eat food.'],
        ["Jajotopata ko'ẽrõ!", 'See you tomorrow!'],
        ["Tembi'u iporã!", 'The food is good!']
      ] }
  ],
  stories: [
    { title: 'Ana ñembyahýi', en: 'Ana is hungry', lines: [
      ['Maitei~hello|!|Che~my|réra~name|Ana~Ana|.', 'Hello! My name is Ana.'],
      ['Che~I|ñembyahýi~(am) hungry|.', "I'm hungry."],
      ['Aipota~I want|y~water|.', 'I want water.'],
      ["Tembi'u~the food|iporã~is good|!|Aguyje~thank you|!", 'The food is good! Thank you!']
    ] }
  ]
});
