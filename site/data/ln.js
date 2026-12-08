/* Lingala — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ln', name: 'Lingala', native: 'Lingála', speech: 'ln-CD', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['mbote', 'hello'],
        ['kende malamu', 'goodbye (lit. go well)'],
        ['melesi', 'thank you'],
        ['nabondeli', 'please (lit. I beg you)'],
        ['iyo', 'yes'],
        ['te', 'no / not'],
        ['limbisa ngai', 'sorry (lit. forgive me)'],
        ['moninga', 'friend'],
        ['ngai', 'I / me'],
        ['yo', 'you'],
        ['malamu', 'good / well'],
        ['mobali', 'man (also husband)'],
        ['mwasi', 'woman (also wife)'],
        ['mwana', 'child']
      ],
      phrases: [
        ['Boni?', 'How are you?'],
        ['Nazali malamu, melesi.', "I'm fine, thank you."],
        ['Kombo na yo nani?', 'What is your name?'],
        ['Kombo na ngai Fiston.', 'My name is Fiston.'],
        ['Nasepeli koyeba yo.', 'Nice to meet you.'],
        ['Nasosoli te.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['moko', 'one'],
        ['mibale', 'two'],
        ['misato', 'three'],
        ['minei', 'four'],
        ['mitano', 'five'],
        ['motoba', 'six'],
        ['nsambo', 'seven'],
        ['mwambe', 'eight'],
        ['libwa', 'nine'],
        ['zomi', 'ten'],
        ['mai', 'water'],
        ['bilei', 'food'],
        ['elengi', 'delicious / tasty'],
        ['lelo', 'today'],
        ['lobi', 'tomorrow (also yesterday)']
      ],
      phrases: [
        ['Ntalo boni?', 'How much is it?'],
        ['Nazali na nzala.', "I'm hungry."],
        ['Pesa ngai mai, nabondeli.', 'Water, please.'],
        ['Tokomonana lobi!', 'See you tomorrow!'],
        ['Ezali elengi!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Fiston azali na nzala', en: 'Fiston is hungry', lines: [
      ['Mbote~hello|!|Kombo~name|na~of|ngai~me|Fiston~Fiston|.', 'Hello! My name is Fiston.'],
      ['Nazali~I am|na~with|nzala~hunger|.', "I'm hungry."],
      ['Pesa~give|ngai~me|mai~water|,|nabondeli~please|.', 'Give me water, please.'],
      ['Bilei~food|ezali~is|elengi~delicious|!|Melesi~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
