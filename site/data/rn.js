/* Kirundi — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'rn', name: 'Kirundi', native: 'Ikirundi', speech: 'rn-BI', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['amahoro', 'hello (lit. peace)'],
        ['bwakeye', 'good morning'],
        ['mwiriwe', 'good afternoon / good evening'],
        ['gira amahoro', 'goodbye (lit. have peace)'],
        ['urakoze', 'thank you (to one person; to several: murakoze)'],
        ['ego', 'yes'],
        ['oya', 'no'],
        ['mbabarira', 'sorry (lit. forgive me)'],
        ['ijoro ryiza', 'good night'],
        ['umugenzi', 'friend'],
        ['jewe', 'I / me'],
        ['wewe', 'you (one person)'],
        ['neza', 'well / fine'],
        ['umugabo', 'man (also: husband)'],
        ['umugore', 'woman (also: wife)'],
        ['umwana', 'child']
      ],
      phrases: [
        ['Amakuru?', 'How are you? (lit. news?)'],
        ['Ni meza, urakoze.', "I'm fine, thank you. (lit. it's good)"],
        ['Witwa nde?', 'What is your name?'],
        ['Nitwa Keza.', 'My name is Keza.'],
        ['Sinumva.', "I don't understand. (lit. I don't hear)"],
        ['Urakoze cane!', 'Thank you very much!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['rimwe', 'one'],
        ['kabiri', 'two'],
        ['gatatu', 'three'],
        ['kane', 'four'],
        ['gatanu', 'five'],
        ['gatandatu', 'six'],
        ['indwi', 'seven'],
        ['umunani', 'eight'],
        ['icenda', 'nine'],
        ['icumi', 'ten'],
        ['amazi', 'water'],
        ['ibifungurwa', 'food'],
        ['uyu musi', 'today'],
        ['ejo', 'tomorrow (also: yesterday)']
      ],
      phrases: [
        ['Ni angahe?', 'How much is it?'],
        ['Ndashonje.', "I'm hungry."],
        ['Mpa amazi.', 'Give me water.'],
        ['Tuzobonana ejo!', 'See you tomorrow!']
      ] }
  ],
  stories: [
    { title: 'Keza arashonje', en: 'Keza is hungry', lines: [
      ['Amahoro~hello|!|Nitwa~my name is|Keza~Keza|.', 'Hello! My name is Keza.'],
      ['Ndashonje~I am hungry|.', "I'm hungry."],
      ['Mpa~give me|amazi~water|.', 'Give me water.'],
      ['Urakoze~thank you|cane~very much|!', 'Thank you very much!']
    ] }
  ]
});
