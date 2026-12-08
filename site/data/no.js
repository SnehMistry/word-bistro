/* Norwegian (Bokmål) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'no', name: 'Norwegian', native: 'Norsk', speech: 'nb-NO', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['hei', 'hello / hi'],
        ['ha det', 'goodbye / bye'],
        ['takk', 'thank you'],
        ['vær så snill', 'please'],
        ['ja', 'yes'],
        ['nei', 'no'],
        ['unnskyld', 'sorry / excuse me'],
        ['god morgen', 'good morning'],
        ['god natt', 'good night'],
        ['venn', 'friend'],
        ['jeg', 'I'],
        ['du', 'you'],
        ['god', 'good'],
        ['mann', 'man'],
        ['kvinne', 'woman']
      ],
      phrases: [
        ['Hvordan har du det?', 'How are you?'],
        ['Bra, takk.', "I'm fine, thank you."],
        ['Hva heter du?', 'What is your name?'],
        ['Jeg heter Lars.', 'My name is Lars.'],
        ['Hyggelig å møte deg.', 'Nice to meet you.'],
        ['Jeg forstår ikke.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['en', 'one'],
        ['to', 'two'],
        ['tre', 'three'],
        ['fire', 'four'],
        ['fem', 'five'],
        ['seks', 'six'],
        ['sju', 'seven'],
        ['åtte', 'eight'],
        ['ni', 'nine'],
        ['ti', 'ten'],
        ['vann', 'water'],
        ['mat', 'food'],
        ['deilig', 'delicious'],
        ['brød', 'bread'],
        ['fisk', 'fish'],
        ['i dag', 'today'],
        ['i morgen', 'tomorrow']
      ],
      phrases: [
        ['Hvor mye koster det?', 'How much is it?'],
        ['Hvor er toalettet?', 'Where is the toilet?'],
        ['Jeg er sulten.', "I'm hungry."],
        ['Vann, takk.', 'Water, please.'],
        ['Vi ses i morgen!', 'See you tomorrow!'],
        ['Det er veldig godt!', "It's delicious! (lit. it's very good)"]
      ] }
  ],
  stories: [
    { title: 'Lars er sulten', en: 'Lars is hungry', lines: [
      ['Hei~hi|!|Jeg~I|heter~am called|Lars~Lars|.', 'Hi! My name is Lars.'],
      ['Jeg~I|er~am|sulten~hungry|.', "I'm hungry."],
      ['Fisk~fish|og~and|vann~water|,|takk~please|.', 'Fish and water, please.'],
      ['Maten~the food|er~is|deilig~delicious|!|Takk~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
