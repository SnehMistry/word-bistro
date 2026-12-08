/* Swedish — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'sv', name: 'Swedish', native: 'Svenska', speech: 'sv-SE', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['hej', 'hello / hi'],
        ['hej då', 'goodbye'],
        ['tack', 'thank you'],
        ['snälla', 'please (when asking a favour)'],
        ['ja', 'yes'],
        ['nej', 'no'],
        ['förlåt', 'sorry'],
        ['ursäkta', 'excuse me'],
        ['god morgon', 'good morning'],
        ['god natt', 'good night'],
        ['vän', 'friend'],
        ['jag', 'I'],
        ['du', 'you'],
        ['bra', 'good / fine'],
        ['man', 'man'],
        ['kvinna', 'woman']
      ],
      phrases: [
        ['Hur mår du?', 'How are you?'],
        ['Bra, tack.', "I'm fine, thank you."],
        ['Vad heter du?', 'What is your name?'],
        ['Jag heter Erik.', 'My name is Erik.'],
        ['Trevligt att träffas.', 'Nice to meet you.'],
        ['Jag förstår inte.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ett', 'one'],
        ['två', 'two'],
        ['tre', 'three'],
        ['fyra', 'four'],
        ['fem', 'five'],
        ['sex', 'six'],
        ['sju', 'seven'],
        ['åtta', 'eight'],
        ['nio', 'nine'],
        ['tio', 'ten'],
        ['vatten', 'water'],
        ['mat', 'food'],
        ['god', 'delicious / tasty'],
        ['bröd', 'bread'],
        ['kaffe', 'coffee'],
        ['idag', 'today'],
        ['imorgon', 'tomorrow']
      ],
      phrases: [
        ['Hur mycket kostar det?', 'How much is it?'],
        ['Var är toaletten?', 'Where is the toilet?'],
        ['Jag är hungrig.', "I'm hungry."],
        ['Vatten, tack.', 'Water, please.'],
        ['Vi ses imorgon!', 'See you tomorrow!'],
        ['Det är jättegott!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Erik är hungrig', en: 'Erik is hungry', lines: [
      ['Hej~hi|!|Jag~I|heter~am called|Erik~Erik|.', 'Hi! My name is Erik.'],
      ['Jag~I|är~am|hungrig~hungry|.', "I'm hungry."],
      ['Kaffe~coffee|och~and|bröd~bread|,|tack~please|.', 'Coffee and bread, please.'],
      ['Maten~the food|är~is|god~delicious|!|Tack~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
