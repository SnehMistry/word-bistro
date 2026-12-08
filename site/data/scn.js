/* Sicilian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'scn', name: 'Sicilian', native: 'Sicilianu', speech: 'it-IT', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['ciau', 'hi / bye (informal)'],
        ['salutamu', 'hello (polite)'],
        ['grazzi', 'thank you'],
        ['pi favuri', 'please'],
        ['sì', 'yes'],
        ['no', 'no'],
        ['scusati', 'sorry / excuse me'],
        ['bon jornu', 'good morning / good day'],
        ['bona notti', 'good night'],
        ['amicu', 'friend (male)'],
        ['iu', 'I'],
        ['tu', 'you (informal)'],
        ['bonu', 'good'],
        ['omu', 'man'],
        ['fimmina', 'woman']
      ],
      phrases: [
        ['Comu stai?', 'How are you?'],
        ['Bonu, grazzi.', "I'm fine, thank you."],
        ['Comu ti chiami?', 'What is your name?'],
        ['Mi chiamu Turi.', 'My name is Turi.'],
        ['Nun capisciu.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['unu', 'one'],
        ['dui', 'two'],
        ['tri', 'three'],
        ['quattru', 'four'],
        ['cincu', 'five'],
        ['sei', 'six'],
        ['setti', 'seven'],
        ['ottu', 'eight'],
        ['novi', 'nine'],
        ['deci', 'ten'],
        ['acqua', 'water'],
        ['pani', 'bread'],
        ['arancina', 'arancina (fried rice ball)'],
        ['cannolu', 'cannolo (filled pastry)'],
        ['oggi', 'today'],
        ['dumani', 'tomorrow']
      ],
      phrases: [
        ['Quantu costa?', 'How much is it?'],
        ['Haiu fami.', "I'm hungry. (lit. I have hunger)"],
        ['Acqua, pi favuri.', 'Water, please.'],
        ['A dumani!', 'See you tomorrow!'],
        ['È bonu assai!', "It's very good!"]
      ] }
  ],
  stories: [
    { title: 'Turi havi fami', en: 'Turi is hungry', lines: [
      ['Ciau~hi|!|Mi chiamu~my name is|Turi~Turi|.', 'Hi! My name is Turi.'],
      ['Haiu~I have|fami~hunger|.', "I'm hungry."],
      ['Arancina~an arancina|e~and|acqua~water|,|pi favuri~please|.', 'An arancina and water, please.'],
      ['È~it is|bonu~good|assai~very|!|Grazzi~thank you|!', "It's very good! Thank you!"]
    ] }
  ]
});
