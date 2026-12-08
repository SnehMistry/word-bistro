/* Bambara — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'bm', name: 'Bambara', native: 'Bamanankan', speech: 'bm-ML', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['i ni ce', 'hello / thank you (lit. you and thanks)'],
        ['i ni sɔgɔma', 'good morning'],
        ['i ni tile', 'good afternoon'],
        ['i ni wula', 'good evening'],
        ["k'an bɛn", 'goodbye (lit. until we meet)'],
        ["k'an si", "good night (lit. let's spend the night)"],
        ['hakɛto', 'sorry / excuse me / please'],
        ['awɔ', 'yes'],
        ['ayi', 'no'],
        ['teri', 'friend'],
        ['ne', 'I / me'],
        ['e', 'you (one person)'],
        ['cɛ', 'man'],
        ['muso', 'woman'],
        ['den', 'child']
      ],
      phrases: [
        ['I ka kɛnɛ wa?', 'How are you? (lit. are you healthy?)'],
        ['Tɔɔrɔ si tɛ.', "I'm fine. (lit. there's no problem)"],
        ['I tɔgɔ ye di?', 'What is your name?'],
        ['N tɔgɔ ye Fanta ye.', 'My name is Fanta.'],
        ['N ma faamu.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['kelen', 'one'],
        ['fila', 'two'],
        ['saba', 'three'],
        ['naani', 'four'],
        ['duuru', 'five'],
        ['wɔɔrɔ', 'six'],
        ['wolonwula', 'seven'],
        ['segin', 'eight'],
        ['kɔnɔntɔn', 'nine'],
        ['tan', 'ten'],
        ['ji', 'water'],
        ['dumuni', 'food'],
        ['malo', 'rice'],
        ['bi', 'today'],
        ['sini', 'tomorrow']
      ],
      phrases: [
        ['Joli don?', 'How much is it?'],
        ['Kɔngɔ bɛ n na.', "I'm hungry."],
        ['Hakɛto, ji di n ma.', 'Water, please. (lit. please, give me water)'],
        ["K'an bɛn sini!", 'See you tomorrow!'],
        ['A ka di!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Kɔngɔ bɛ Fanta la', en: 'Fanta is hungry', lines: [
      ['I ni sɔgɔma~good morning|!|N~my|tɔgɔ~name|ye~is|Fanta~Fanta|ye~(is)|.', 'Good morning! My name is Fanta.'],
      ['Kɔngɔ~hunger|bɛ~is|n~me|na~(on)|.', "I'm hungry."],
      ['Hakɛto~please|,|ji~water|di~give|n~me|ma~(to)|.', 'Please give me water.'],
      ['Dumuni~food|ka di~is delicious|!|I ni ce~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
