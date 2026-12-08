/* Faroese — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'fo', name: 'Faroese', native: 'Føroyskt', speech: 'fo-FO', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['hey', 'hello / hi'],
        ['farvæl', 'goodbye'],
        ['takk', 'thank you'],
        ['ja', 'yes'],
        ['nei', 'no'],
        ['orsaka', 'sorry / excuse me'],
        ['góðan morgun', 'good morning'],
        ['góða nátt', 'good night'],
        ['vinur', 'friend'],
        ['eg', 'I'],
        ['tú', 'you'],
        ['góður', 'good'],
        ['maður', 'man'],
        ['kona', 'woman']
      ],
      phrases: [
        ['Hvussu hevur tú tað?', 'How are you?'],
        ['Gott, takk.', "I'm fine, thank you."],
        ['Hvat eitur tú?', 'What is your name?'],
        ['Eg eiti Jógvan.', 'My name is Jógvan.'],
        ['Eg skilji ikki.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ein', 'one'],
        ['tveir', 'two'],
        ['trý', 'three'],
        ['fýra', 'four'],
        ['fimm', 'five'],
        ['seks', 'six'],
        ['sjey', 'seven'],
        ['átta', 'eight'],
        ['níggju', 'nine'],
        ['tíggju', 'ten'],
        ['vatn', 'water'],
        ['matur', 'food'],
        ['lekkur', 'delicious / tasty'],
        ['breyð', 'bread'],
        ['fiskur', 'fish'],
        ['í dag', 'today'],
        ['í morgin', 'tomorrow']
      ],
      phrases: [
        ['Hvat kostar tað?', 'How much is it?'],
        ['Eg eri svangur.', "I'm hungry. (said by a man)"],
        ['Vatn, takk.', 'Water, please.'],
        ['Vit síggjast í morgin!', 'See you tomorrow!'],
        ['Tað er lekkurt!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Jógvan er svangur', en: 'Jógvan is hungry', lines: [
      ['Hey~hi|!|Eg~I|eiti~am called|Jógvan~Jógvan|.', 'Hi! My name is Jógvan.'],
      ['Eg~I|eri~am|svangur~hungry|.', "I'm hungry."],
      ['Fiskur~fish|og~and|vatn~water|,|takk~please|.', 'Fish and water, please.'],
      ['Tað~it|er~is|lekkurt~delicious|!|Takk~thank you|!', "It's delicious! Thank you!"]
    ] }
  ]
});
