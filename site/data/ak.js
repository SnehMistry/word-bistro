/* Twi (Akan, Asante) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ak', name: 'Twi', native: 'Twi', speech: 'ak-GH', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['akwaaba', 'welcome'],
        ['maakye', 'good morning'],
        ['maaha', 'good afternoon'],
        ['maadwo', 'good evening'],
        ['nante yie', 'goodbye (lit. walk well)'],
        ['da yie', 'good night (lit. sleep well)'],
        ['medaase', 'thank you'],
        ['mepa wo kyɛw', 'please'],
        ['aane', 'yes'],
        ['daabi', 'no'],
        ['kafra', 'sorry / excuse me'],
        ['adamfo', 'friend'],
        ['me', 'I / me'],
        ['wo', 'you (one person)'],
        ['papa', 'good'],
        ['ɔbarima', 'man'],
        ['ɔbaa', 'woman'],
        ['abofra', 'child']
      ],
      phrases: [
        ['Wo ho te sɛn?', 'How are you?'],
        ['Me ho yɛ, medaase.', "I'm fine, thank you."],
        ['Wo din de sɛn?', 'What is your name?'],
        ['Me din de Kofi.', 'My name is Kofi.'],
        ['Mente aseɛ.', "I don't understand."],
        ['Akwaaba!', 'Welcome!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['baako', 'one'],
        ['mmienu', 'two'],
        ['mmiɛnsa', 'three'],
        ['ɛnan', 'four'],
        ['enum', 'five'],
        ['nsia', 'six'],
        ['nson', 'seven'],
        ['nwɔtwe', 'eight'],
        ['nkron', 'nine'],
        ['du', 'ten'],
        ['nsuo', 'water'],
        ['aduane', 'food'],
        ['nkwan', 'soup'],
        ['ɛnnɛ', 'today'],
        ['ɔkyena', 'tomorrow']
      ],
      phrases: [
        ['Ɛyɛ sɛn?', 'How much is it?'],
        ['Tiafi wɔ he?', 'Where is the toilet?'],
        ['Ɛkɔm de me.', "I'm hungry."],
        ['Mepa wo kyɛw, ma me nsuo.', 'Water, please. (lit. please, give me water)'],
        ['Yɛbɛhyia ɔkyena!', 'See you tomorrow! (lit. we will meet tomorrow)'],
        ['Ɛyɛ dɛ!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Ɛkɔm de Kofi', en: 'Kofi is hungry', lines: [
      ['Maakye~good morning|!|Me~my|din~name|de~is|Kofi~Kofi|.', 'Good morning! My name is Kofi.'],
      ['Ɛkɔm~hunger|de~holds|me~me|.', "I'm hungry."],
      ['Mepa wo kyɛw~please|,|ma~give|me~me|nsuo~water|.', 'Please give me water.'],
      ['Aduane~food|no~the|yɛ~is|dɛ~sweet (delicious)|!|Medaase~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
