/* Maltese — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'mt', name: 'Maltese', native: 'Malti', speech: 'mt-MT', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['bonġu', 'hello / good morning'],
        ['saħħa', 'goodbye / cheers'],
        ['grazzi', 'thank you'],
        ['jekk jogħġbok', 'please'],
        ['iva', 'yes'],
        ['le', 'no'],
        ['skużi', 'sorry / excuse me'],
        ['il-lejl it-tajjeb', 'good night'],
        ['ħabib', 'friend (male)'],
        ['jien', 'I'],
        ['int', 'you'],
        ['tajjeb', 'good'],
        ['raġel', 'man'],
        ['mara', 'woman']
      ],
      phrases: [
        ['Kif inti?', 'How are you?'],
        ['Tajjeb, grazzi.', "I'm fine, thank you."],
        ["X'jismek?", 'What is your name?'],
        ['Jisimni Marija.', 'My name is Marija.'],
        ['Għandi pjaċir.', 'Nice to meet you.'],
        ['Ma nifhimx.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['wieħed', 'one'],
        ['tnejn', 'two'],
        ['tlieta', 'three'],
        ['erbgħa', 'four'],
        ['ħamsa', 'five'],
        ['sitta', 'six'],
        ['sebgħa', 'seven'],
        ['tmienja', 'eight'],
        ['disgħa', 'nine'],
        ['għaxra', 'ten'],
        ['ilma', 'water'],
        ['ikel', 'food'],
        ['bnin', 'delicious / tasty'],
        ['ħobż', 'bread'],
        ['illum', 'today'],
        ['għada', 'tomorrow']
      ],
      phrases: [
        ['Kemm jiswa?', 'How much is it?'],
        ['Fejn hu t-toilet?', 'Where is the toilet?'],
        ['Jiena bil-ġuħ.', "I'm hungry."],
        ['Ilma, jekk jogħġbok.', 'Water, please.'],
        ['Narak għada!', 'See you tomorrow!'],
        ['Bnin ħafna!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'Marija bil-ġuħ', en: 'Marija is hungry', lines: [
      ['Bonġu~hello|!|Jisimni~my name is|Marija~Marija|.', 'Hello! My name is Marija.'],
      ['Jiena~I|bil-ġuħ~hungry|.', "I'm hungry."],
      ['Ilma~water|u~and|ħobż~bread|,|jekk jogħġbok~please|.', 'Water and bread, please.'],
      ['L-ikel~the food|bnin~delicious|ħafna~very|!|Grazzi~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
