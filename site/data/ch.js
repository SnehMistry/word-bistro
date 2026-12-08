/* Chamorro — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ch', name: 'Chamorro', native: "Finu' CHamoru", speech: 'ch-GU', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['håfa adai', 'hello'],
        ['adios', 'goodbye'],
        ["si Yu'os ma'åse'", 'thank you'],
        ['pot fabot', 'please'],
        ['hunggan', 'yes'],
        ["ahe'", 'no'],
        ["dispensa yo'", 'sorry / excuse me'],
        ['abok', 'friend'],
        ['guåhu', 'I / me'],
        ['hågu', 'you'],
        ['maolek', 'good'],
        ['låhi', 'man'],
        ["palao'an", 'woman']
      ],
      phrases: [
        ['Håfa tatatmanu hao?', 'How are you?'],
        ["Maolek ha', si Yu'os ma'åse'.", "I'm fine, thank you."],
        ["Håyi na'ån-mu?", 'What is your name?'],
        ["Si Maria yo'.", "I'm Maria."],
        ['Ti hu komprende.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['unu', 'one'],
        ['dos', 'two'],
        ['tres', 'three'],
        ['kuåttro', 'four'],
        ['sinko', 'five'],
        ['sais', 'six'],
        ['siette', 'seven'],
        ['ocho', 'eight'],
        ['nuebi', 'nine'],
        ['dies', 'ten'],
        ['hånom', 'water'],
        ["nengkanno'", 'food'],
        ['mangge', 'delicious'],
        ['guihan', 'fish'],
        ["hineksa'", 'rice (cooked)'],
        ["på'go", 'now / today'],
        ["agupa'", 'tomorrow']
      ],
      phrases: [
        ['Kuånto?', 'How much is it?'],
        ["Ñålang yo'.", "I'm hungry."],
        ["Hånom, pot fabot.", 'Water, please.'],
        ['Gof mangge!', "It's very delicious!"],
        ["Esta agupa'!", 'See you tomorrow! (lit. until tomorrow)']
      ] }
  ],
  stories: [
    { title: "Ñålang si Maria", en: 'Maria is hungry', lines: [
      ["Håfa adai~hello|!|Si~(name marker)|Maria~Maria|yo'~I (am)|.", "Hello! I'm Maria."],
      ["Ñålang~hungry|yo'~I (am)|.", "I'm hungry."],
      ['Hånom~water|,|pot fabot~please|.', 'Water, please.'],
      ["Gof~very|mangge~delicious|!|Si Yu'os ma'åse'~thank you|!", "It's very delicious! Thank you!"]
    ] }
  ]
});
