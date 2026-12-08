/* Kinyarwanda — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'rw', name: 'Kinyarwanda', native: 'Ikinyarwanda', speech: 'rw-RW', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['muraho', 'hello'],
        ['murabeho', 'goodbye'],
        ['murakoze', 'thank you'],
        ['ndakwinginze', 'please (lit. I beg you)'],
        ['yego', 'yes'],
        ['oya', 'no'],
        ['mbabarira', 'sorry / excuse me (lit. forgive me)'],
        ['mwaramutse', 'good morning'],
        ['mwiriwe', 'good afternoon / good evening'],
        ['ijoro ryiza', 'good night'],
        ['inshuti', 'friend'],
        ['njye', 'I / me'],
        ['wowe', 'you (one person)'],
        ['byiza', 'good / nice'],
        ['umugabo', 'man'],
        ['umugore', 'woman'],
        ['umwana', 'child']
      ],
      phrases: [
        ['Amakuru?', 'How are you? (lit. news?)'],
        ['Ni meza, murakoze.', "I'm fine, thank you. (lit. it's good)"],
        ['Witwa nde?', 'What is your name?'],
        ['Nitwa Keza.', 'My name is Keza.'],
        ['Nishimiye kukumenya.', 'Nice to meet you.'],
        ['Simbyumva.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['rimwe', 'one'],
        ['kabiri', 'two'],
        ['gatatu', 'three'],
        ['kane', 'four'],
        ['gatanu', 'five'],
        ['gatandatu', 'six'],
        ['karindwi', 'seven'],
        ['umunani', 'eight'],
        ['icyenda', 'nine'],
        ['icumi', 'ten'],
        ['amazi', 'water'],
        ['ibiryo', 'food'],
        ['umugati', 'bread'],
        ['icyayi', 'tea'],
        ['uyu munsi', 'today'],
        ['ejo', 'tomorrow (also: yesterday)']
      ],
      phrases: [
        ['Ni angahe?', 'How much is it?'],
        ['Ubwiherero buri he?', 'Where is the toilet?'],
        ['Ndashonje.', "I'm hungry."],
        ['Mpa amazi, ndakwinginze.', 'Water, please. (lit. give me water, please)'],
        ['Tuzabonana ejo!', 'See you tomorrow!'],
        ['Biraryoshye!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Keza arashonje', en: 'Keza is hungry', lines: [
      ['Muraho~hello|!|Nitwa~my name is|Keza~Keza|.', 'Hello! My name is Keza.'],
      ['Ndashonje~I am hungry|.', "I'm hungry."],
      ['Mpa~give me|amazi~water|,|ndakwinginze~please|.', 'Give me water, please.'],
      ['Ibiryo~food|biraryoshye~is delicious|!|Murakoze~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
