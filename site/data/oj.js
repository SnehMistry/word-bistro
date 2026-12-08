/* Ojibwe (Anishinaabemowin, Fiero double-vowel spelling, Southwestern/Minnesota-style forms) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'oj', name: 'Ojibwe', native: 'Anishinaabemowin', speech: '', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['boozhoo', 'hello'],
        ['aaniin', 'hi / how'],
        ['giga-waabamin', 'goodbye (lit. I will see you)'],
        ['miigwech', 'thank you'],
        ["eya'", 'yes'],
        ['gaawiin', 'no'],
        ['niin', 'I / me'],
        ['giin', 'you'],
        ['onizhishin', 'it is good / it is nice'],
        ['inini', 'man'],
        ['ikwe', 'woman'],
        ['abinoojiinh', 'child'],
        ['anishinaabe', 'person / Ojibwe person'],
        ['nookomis', 'my grandmother'],
        ['niijii', 'my friend (between men)']
      ],
      phrases: [
        ['Aaniin ezhinikaazoyan?', 'What is your name?'],
        ['Waabigwan indizhinikaaz.', 'My name is Waabigwan. (lit. I am called Flower)'],
        ['Anishinaabe indaw.', 'I am Anishinaabe.'],
        ['Nimino-ayaa.', "I'm fine. (lit. I am well)"],
        ['Gaawiin nikendanziin.', "I don't know."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['bezhig', 'one'],
        ['niizh', 'two'],
        ['niswi', 'three'],
        ['niiwin', 'four'],
        ['naanan', 'five'],
        ['ingodwaaswi', 'six'],
        ['niizhwaaswi', 'seven'],
        ['nishwaaswi', 'eight'],
        ['zhaangaswi', 'nine'],
        ['midaaswi', 'ten'],
        ['nibi', 'water'],
        ['wiisiniwin', 'food'],
        ['manoomin', 'wild rice'],
        ['bakwezhigan', 'bread / bannock'],
        ['noongom', 'today / now'],
        ['waabang', 'tomorrow']
      ],
      phrases: [
        ['Nibakade.', "I'm hungry."],
        ['Niwiisin.', "I'm eating."],
        ['Niminikwe.', "I'm drinking."],
        ['Minopogwad!', "It's delicious! (lit. it tastes good)"],
        ['Giga-waabamin waabang!', 'See you tomorrow!']
      ] }
  ],
  stories: [
    { title: 'Nibakade', en: "I'm hungry", lines: [
      ['Boozhoo~hello|!|Waabigwan~Waabigwan|indizhinikaaz~I am called|.', 'Hello! My name is Waabigwan.'],
      ['Nibakade~I am hungry|.', "I'm hungry."],
      ['Niwiisin~I am eating|.', "I'm eating."],
      ['Minopogwad~it tastes good|!|Miigwech~thank you|!', "It's delicious! Thank you!"]
    ] }
  ]
});
