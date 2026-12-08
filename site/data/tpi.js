/* Tok Pisin — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'tpi', name: 'Tok Pisin', native: 'Tok Pisin', speech: 'en-PG', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['halo', 'hello'],
        ['gutpela moning', 'good morning'],
        ['gutnait', 'good night'],
        ['lukim yu', 'goodbye / see you'],
        ['tenkyu', 'thank you'],
        ['plis', 'please'],
        ['yes', 'yes'],
        ['nogat', 'no'],
        ['sori', 'sorry'],
        ['pren', 'friend'],
        ['mi', 'I / me'],
        ['yu', 'you'],
        ['gutpela', 'good'],
        ['man', 'man'],
        ['meri', 'woman'],
        ['pikinini', 'child']
      ],
      phrases: [
        ['Yu stap olsem wanem?', 'How are you?'],
        ['Mi stap gut.', "I'm fine."],
        ['Wanem nem bilong yu?', 'What is your name?'],
        ['Nem bilong mi Mary.', 'My name is Mary.'],
        ['Mi no save.', "I don't know."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['wan', 'one'],
        ['tu', 'two'],
        ['tri', 'three'],
        ['foa', 'four'],
        ['faiv', 'five'],
        ['sikis', 'six'],
        ['seven', 'seven'],
        ['et', 'eight'],
        ['nain', 'nine'],
        ['ten', 'ten'],
        ['wara', 'water'],
        ['kaikai', 'food / to eat'],
        ['swit', 'delicious / sweet'],
        ['kaukau', 'sweet potato'],
        ['tude', 'today'],
        ['tumora', 'tomorrow']
      ],
      phrases: [
        ['Em i hamas?', 'How much is it?'],
        ['Toilet i stap we?', 'Where is the toilet?'],
        ['Mi hangre.', "I'm hungry."],
        ['Wara, plis.', 'Water, please.'],
        ['Lukim yu tumora!', 'See you tomorrow!'],
        ['Kaikai i swit!', 'The food is delicious!']
      ] }
  ],
  stories: [
    { title: 'Mary i hangre', en: 'Mary is hungry', lines: [
      ['Halo~hello|!|Nem~name|bilong~of|mi~me|Mary~Mary|.', 'Hello! My name is Mary.'],
      ['Mi~I|hangre~hungry|.', "I'm hungry."],
      ['Kaukau~sweet potato|na~and|wara~water|,|plis~please|.', 'Sweet potato and water, please.'],
      ['Kaikai~the food|i~(is)|swit~delicious|!|Tenkyu~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
