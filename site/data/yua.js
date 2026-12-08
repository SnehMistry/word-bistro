/* Yucatec Maya — Word Bistro Tasting Menu data file. Spelling: modern standard alphabet (j = h, ' = glottal stop, double vowels = long; tone accents mostly omitted). Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'yua', name: 'Yucatec Maya', native: "Maaya t'aan", speech: 'yua-MX', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ["Dios bo'otik", 'thank you'],
        ["ma'", 'no / not'],
        ["ma'alob", 'good / well'],
        ["ma'alob k'iin", 'good day / good morning'],
        ["ma'alob áak'ab", 'good night'],
        ['teen', 'I / me'],
        ['teech', 'you (one person)'],
        ['xiib', 'man'],
        ["ko'olel", 'woman'],
        ['paal', 'child'],
        ['naj', 'house'],
        ["peek'", 'dog'],
        ["k'iin", 'sun / day'],
        ['nojoch', 'big'],
        ['chan', 'small / little']
      ],
      phrases: [
        ["Ba'ax ka wa'alik?", "Hello! / What's up? (lit. what do you say?)"],
        ['Bix a beel?', 'How are you?'],
        ["Ma'alob, kux teech?", 'Fine, and you?'],
        ["Bix a k'aaba'?", 'What is your name?'],
        ["In k'aaba'e' Juan.", 'My name is Juan.'],
        ["Ma' in wojel.", "I don't know."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['jun', 'one'],
        ["ka'a", 'two'],
        ['óox', 'three'],
        ['kan', 'four'],
        ["jo'", 'five'],
        ['wak', 'six'],
        ['uk', 'seven'],
        ['waxak', 'eight'],
        ['bolon', 'nine'],
        ['lajun', 'ten'],
        ["ja'", 'water'],
        ['janal', 'food / to eat'],
        ["ki'", 'delicious / tasty'],
        ["bejla'e'", 'today / now'],
        ['sáamal', 'tomorrow'],
        ['waaj', 'tortilla'],
        ["ixi'im", 'corn / maize'],
        ["bu'ul", 'beans']
      ],
      phrases: [
        ["Wi'ijen.", "I'm hungry."],
        ["Uk'ajen.", "I'm thirsty."],
        ['Taak in janal.', 'I want to eat.'],
        ['Tak sáamal!', 'See you tomorrow! (lit. until tomorrow)'],
        ["Jach ki'!", "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: "Wi'ijen", en: "I'm hungry", lines: [
      ["Ba'ax ka wa'alik~hello / what's up|!|In~my|k'aaba'e'~name (topic)|Juan~Juan|.", 'Hello! My name is Juan.'],
      ["Wi'ijen~I am hungry|.", "I'm hungry."],
      ['Taak~(I) want|in~I|janal~eat|.', 'I want to eat.'],
      ["Jach~very|ki'~delicious|!|Dios bo'otik~thank you|!", "It's very tasty! Thank you!"]
    ] }
  ]
});
