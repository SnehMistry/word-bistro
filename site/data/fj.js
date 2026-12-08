/* Fijian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'fj', name: 'Fijian', native: 'Na Vosa Vakaviti', speech: 'fj-FJ', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['bula', 'hello (lit. life)'],
        ['moce', 'goodbye / good night'],
        ['vinaka', 'thank you / good'],
        ['yalo vinaka', 'please'],
        ['io', 'yes'],
        ['sega', 'no'],
        ['yadra', 'good morning'],
        ['itokani', 'friend'],
        ['au', 'I'],
        ['iko', 'you (one person)'],
        ['tagane', 'man'],
        ['yalewa', 'woman']
      ],
      phrases: [
        ['Ni sa bula!', 'Hello! (polite)'],
        ['O vakacava tiko?', 'How are you?'],
        ['Au bula vinaka.', "I'm fine."],
        ['O cei na yacamu?', 'What is your name?'],
        ['O Mere na yacaqu.', 'My name is Mere.'],
        ['Vinaka vakalevu!', 'Thank you very much!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['dua', 'one'],
        ['rua', 'two'],
        ['tolu', 'three'],
        ['va', 'four'],
        ['lima', 'five'],
        ['ono', 'six'],
        ['vitu', 'seven'],
        ['walu', 'eight'],
        ['ciwa', 'nine'],
        ['tini', 'ten'],
        ['wai', 'water'],
        ['kakana', 'food'],
        ['kana', 'to eat'],
        ['ika', 'fish'],
        ['dalo', 'taro'],
        ['nikua', 'today'],
        ['nimataka', 'tomorrow']
      ],
      phrases: [
        ['E vica?', 'How much is it?'],
        ['Au via kana.', "I'm hungry. (lit. I want to eat)"],
        ['Wai, yalo vinaka.', 'Water, please.'],
        ['Sota tale!', 'See you again!']
      ] }
  ],
  stories: [
    { title: 'Sa via kana o Mere', en: 'Mere is hungry', lines: [
      ['Bula~hello|!|O~(marker)|Mere~Mere|na~the|yacaqu~my name|.', 'Hello! My name is Mere.'],
      ['Au~I|via~want|kana~to eat|.', "I'm hungry."],
      ['Ika~fish|kei~and|na~the|wai~water|,|yalo vinaka~please|.', 'Fish and water, please.'],
      ['Vinaka~thank you|vakalevu~very much|!', 'Thank you very much!']
    ] }
  ]
});
