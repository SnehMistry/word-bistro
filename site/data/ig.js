/* Igbo — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ig', name: 'Igbo', native: 'Asụsụ Igbo', speech: 'ig-NG', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['ndewo', 'hello'],
        ['ka ọ dị', 'goodbye (lit. until later)'],
        ['daalụ', 'thank you'],
        ['biko', 'please'],
        ['ee', 'yes'],
        ['mba', 'no'],
        ['ndo', 'sorry'],
        ['ụtụtụ ọma', 'good morning'],
        ['ka chi fọ', 'good night (lit. till dawn)'],
        ['enyi', 'friend'],
        ['mụ', 'I / me'],
        ['gị', 'you'],
        ['ọma', 'good'],
        ['nwoke', 'man'],
        ['nwaanyị', 'woman'],
        ['nwa', 'child']
      ],
      phrases: [
        ['Kedụ ka ị mere?', 'How are you?'],
        ['Adị m mma, daalụ.', "I'm fine, thank you."],
        ['Kedụ aha gị?', 'What is your name?'],
        ['Aha m bụ Chiamaka.', 'My name is Chiamaka.'],
        ['Aghọtaghị m.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['otu', 'one'],
        ['abụọ', 'two'],
        ['atọ', 'three'],
        ['anọ', 'four'],
        ['ise', 'five'],
        ['isii', 'six'],
        ['asaa', 'seven'],
        ['asatọ', 'eight'],
        ['itoolu', 'nine'],
        ['iri', 'ten'],
        ['mmiri', 'water'],
        ['nri', 'food'],
        ['ụtọ', 'delicious / sweet'],
        ['taa', 'today'],
        ['echi', 'tomorrow']
      ],
      phrases: [
        ['Ego ole?', 'How much is it?'],
        ['Agụụ na-agụ m.', "I'm hungry."],
        ['Biko, nye m mmiri.', 'Water, please. (lit. please give me water)'],
        ['Ka ọ dị echi!', 'See you tomorrow!'],
        ['Ọ tọrọ ụtọ!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Agụụ na-agụ Chiamaka', en: 'Chiamaka is hungry', lines: [
      ['Ndewo~hello|!|Aha~name|m~my|bụ~is|Chiamaka~Chiamaka|.', 'Hello! My name is Chiamaka.'],
      ['Agụụ~hunger|na-agụ~is biting|m~me|.', "I'm hungry."],
      ['Biko~please|,|nye~give|m~me|mmiri~water|.', 'Please give me water.'],
      ['Nri~food|tọrọ~tastes|ụtọ~sweet|!|Daalụ~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
