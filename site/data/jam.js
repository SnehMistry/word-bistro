/* Jamaican Patois — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'jam', name: 'Jamaican Patois', native: 'Patwa', speech: 'en-JM', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['wah gwaan', "hello / what's up"],
        ['likkle more', 'goodbye / see you later'],
        ['tank yuh', 'thank you'],
        ['beg yuh', 'please (lit. I beg you)'],
        ['yeah man', 'yes'],
        ['nuh', 'no / not'],
        ['mawnin', 'good morning'],
        ['good nite', 'good night'],
        ['bredren', 'friend (male)'],
        ['sistren', 'friend (female)'],
        ['mi', 'I / me'],
        ['yuh', 'you'],
        ['gud', 'good'],
        ['ooman', 'woman'],
        ['pickney', 'child']
      ],
      phrases: [
        ['How yuh do?', 'How are you?'],
        ['Mi deh yah.', "I'm fine. (lit. I'm here)"],
        ['Weh yuh name?', 'What is your name?'],
        ['Mi name Keisha.', 'My name is Keisha.'],
        ['Mi nuh know.', "I don't know."],
        ['Mi nuh undastan.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['wan', 'one'],
        ['two', 'two'],
        ['tree', 'three'],
        ['four', 'four'],
        ['five', 'five'],
        ['six', 'six'],
        ['seven', 'seven'],
        ['eight', 'eight'],
        ['nine', 'nine'],
        ['ten', 'ten'],
        ['wata', 'water'],
        ['food', 'food'],
        ['nyam', 'to eat'],
        ['sweet', 'delicious / tasty'],
        ['patty', 'patty (filled pastry)'],
        ['today', 'today'],
        ['tumaro', 'tomorrow']
      ],
      phrases: [
        ['How much fi dis?', 'How much is it?'],
        ['Mi hungry.', "I'm hungry."],
        ['Wata, beg yuh.', 'Water, please.'],
        ['Likkle more tumaro!', 'See you tomorrow!'],
        ['Di food sweet!', 'The food is delicious!'],
        ['Mi waan nyam.', 'I want to eat.']
      ] }
  ],
  stories: [
    { title: 'Keisha hungry', en: 'Keisha is hungry', lines: [
      ['Wah gwaan~hello|!|Mi~my|name~name|Keisha~Keisha|.', 'Hello! My name is Keisha.'],
      ['Mi~I|hungry~hungry|.', "I'm hungry."],
      ['Patty~a patty|an~and|wata~water|,|beg yuh~please|.', 'A patty and water, please.'],
      ['Di~the|food~food|sweet~delicious|!|Tank yuh~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
