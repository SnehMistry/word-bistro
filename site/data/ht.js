/* Haitian Creole — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ht', name: 'Haitian Creole', native: 'Kreyòl ayisyen', speech: 'ht-HT', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['bonjou', 'hello / good morning (lit. good day)'],
        ['orevwa', 'goodbye'],
        ['mèsi', 'thank you'],
        ['tanpri', 'please'],
        ['wi', 'yes'],
        ['non', 'no'],
        ['eskize m', 'excuse me'],
        ['padon', 'sorry / pardon'],
        ['bonswa', 'good evening (used from early afternoon)'],
        ['bòn nwit', 'good night'],
        ['zanmi', 'friend'],
        ['mwen', 'I / me'],
        ['ou', 'you'],
        ['bon', 'good'],
        ['gason', 'man / boy'],
        ['fanm', 'woman']
      ],
      phrases: [
        ['Kòman ou ye?', 'How are you?'],
        ['Mwen byen, mèsi.', "I'm fine, thank you."],
        ['Kijan ou rele?', 'What is your name? (lit. how are you called?)'],
        ['Mwen rele Mari.', 'My name is Marie.'],
        ['Mwen kontan fè konesans ou.', 'Nice to meet you.'],
        ['Mwen pa konprann.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['en', 'one'],
        ['de', 'two'],
        ['twa', 'three'],
        ['kat', 'four'],
        ['senk', 'five'],
        ['sis', 'six'],
        ['sèt', 'seven'],
        ['uit', 'eight'],
        ['nèf', 'nine'],
        ['dis', 'ten'],
        ['dlo', 'water'],
        ['manje', 'food / to eat'],
        ['bon gou', 'delicious / tasty'],
        ['jodi a', 'today'],
        ['demen', 'tomorrow']
      ],
      phrases: [
        ['Konbyen sa a koute?', 'How much is it? (lit. how much does this cost?)'],
        ['Kote twalèt la ye?', 'Where is the toilet?'],
        ['Mwen grangou.', "I'm hungry."],
        ['Dlo, tanpri.', 'Water, please.'],
        ['N a wè demen!', 'See you tomorrow!'],
        ['Li bon anpil!', "It's delicious! (lit. it's very good)"]
      ] }
  ],
  stories: [
    { title: 'Mari grangou', en: 'Marie is hungry', lines: [
      ['Bonjou~hello|!|Mwen~I|rele~am called|Mari~Marie|.', 'Hello! My name is Marie.'],
      ['Mwen~I|grangou~hungry|.', "I'm hungry."],
      ['Dlo~water|,|tanpri~please|.', 'Water, please.'],
      ['Manje~food|a~the|bon~good|anpil~very|!|Mèsi~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
