/* Tetum (Tetun Dili, standard INL spelling) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'tet', name: 'Tetum', native: 'Tetun', speech: 'tet-TL', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['bondia', 'good morning / hello'],
        ['botarde', 'good afternoon'],
        ['bonoite', 'good evening / good night'],
        ['obrigadu', 'thank you (said by a man)'],
        ['obrigada', 'thank you (said by a woman)'],
        ['favór ida', 'please'],
        ['sin', 'yes'],
        ['lae', 'no'],
        ['deskulpa', 'sorry / excuse me'],
        ['belun', 'friend'],
        ["ha'u", 'I / me'],
        ['ita', 'you (polite)'],
        ['ó', 'you (informal)'],
        ["di'ak", 'good / well'],
        ['mane', 'man'],
        ['feto', 'woman']
      ],
      phrases: [
        ["Ita di'ak ka lae?", 'How are you? (lit. are you well or not?)'],
        ["Ha'u di'ak, obrigadu.", "I'm fine, thank you."],
        ['Ita-nia naran saida?', 'What is your name?'],
        ["Ha'u-nia naran Maria.", 'My name is Maria.'],
        ["Ha'u la komprende.", "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ida', 'one'],
        ['rua', 'two'],
        ['tolu', 'three'],
        ['haat', 'four'],
        ['lima', 'five'],
        ['neen', 'six'],
        ['hitu', 'seven'],
        ['ualu', 'eight'],
        ['sia', 'nine'],
        ['sanulu', 'ten'],
        ['bee', 'water'],
        ['hahán', 'food'],
        ['gostu', 'delicious / tasty'],
        ['ohin', 'today'],
        ['aban', 'tomorrow']
      ],
      phrases: [
        ['Folin hira?', 'How much is it? (lit. price how much?)'],
        ["Sentina iha ne'ebé?", 'Where is the toilet?'],
        ["Ha'u hamlaha.", "I'm hungry."],
        ['Bee, favór ida.', 'Water, please.'],
        ['Até aban!', 'See you tomorrow!'],
        ["Hahán ne'e gostu!", 'This food is delicious!']
      ] }
  ],
  stories: [
    { title: 'Maria hamlaha', en: 'Maria is hungry', lines: [
      ["Bondia~good morning|!|Ha'u-nia~my|naran~name|Maria~Maria|.", 'Good morning! My name is Maria.'],
      ["Ha'u~I|hamlaha~am hungry|.", "I'm hungry."],
      ['Bee~water|,|favór ida~please|.', 'Water, please.'],
      ["Hahán~food|ne'e~this|gostu~delicious|!|Obrigada~thank you|!", 'This food is delicious! Thank you!']
    ] }
  ]
});
