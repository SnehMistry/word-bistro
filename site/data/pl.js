/* Polish — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Informal "ty" is used for "you" in phrases; adjectives after "jestem" change with the speaker's gender. */
WordBistro.addLanguage({
  code: 'pl', name: 'Polish', native: 'Polski', speech: 'pl-PL', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['cześć', 'hello / hi (informal)'],
        ['dzień dobry', 'good morning / good day'],
        ['do widzenia', 'goodbye'],
        ['dziękuję', 'thank you'],
        ['proszę', 'please'],
        ['tak', 'yes'],
        ['nie', 'no'],
        ['przepraszam', 'sorry / excuse me'],
        ['dobranoc', 'good night'],
        ['przyjaciel', 'friend (male)'],
        ['przyjaciółka', 'friend (female)'],
        ['ja', 'I'],
        ['ty', 'you (informal)'],
        ['dobry', 'good'],
        ['mężczyzna', 'man'],
        ['kobieta', 'woman']
      ],
      phrases: [
        ['Jak się masz?', 'How are you?'],
        ['Dobrze, dziękuję.', "I'm fine, thank you."],
        ['Jak masz na imię?', 'What is your name?'],
        ['Mam na imię Anna.', 'My name is Anna.'],
        ['Miło cię poznać.', 'Nice to meet you.'],
        ['Nie rozumiem.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['jeden', 'one'],
        ['dwa', 'two'],
        ['trzy', 'three'],
        ['cztery', 'four'],
        ['pięć', 'five'],
        ['sześć', 'six'],
        ['siedem', 'seven'],
        ['osiem', 'eight'],
        ['dziewięć', 'nine'],
        ['dziesięć', 'ten'],
        ['woda', 'water'],
        ['jedzenie', 'food'],
        ['pyszny', 'delicious'],
        ['dzisiaj', 'today'],
        ['jutro', 'tomorrow'],
        ['herbata', 'tea'],
        ['chleb', 'bread']
      ],
      phrases: [
        ['Ile to kosztuje?', 'How much does it cost?'],
        ['Gdzie jest toaleta?', 'Where is the toilet?'],
        ['Jestem głodny.', "I'm hungry. (a woman says: Jestem głodna.)"],
        ['Wodę, proszę.', 'Water, please.'],
        ['Do jutra!', 'See you tomorrow!'],
        ['To jest pyszne!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Anna jest głodna', en: 'Anna is hungry', lines: [
      ['Cześć~hi|!|Mam~I have|na~as|imię~name|Anna~Anna|.', 'Hi! My name is Anna.'],
      ['Jestem~I am|głodna~hungry (female)|.', "I'm hungry."],
      ['Wodę~water|,|proszę~please|.', 'Water, please.'],
      ['Jedzenie~the food|jest~is|pyszne~delicious|!|Dziękuję~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
