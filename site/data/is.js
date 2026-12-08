/* Icelandic — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'is', name: 'Icelandic', native: 'Íslenska', speech: 'is-IS', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['halló', 'hello'],
        ['bless', 'goodbye'],
        ['takk', 'thank you'],
        ['já', 'yes'],
        ['nei', 'no'],
        ['fyrirgefðu', 'sorry / excuse me'],
        ['góðan daginn', 'good morning / good day'],
        ['góða nótt', 'good night'],
        ['vinur', 'friend'],
        ['ég', 'I'],
        ['þú', 'you'],
        ['góður', 'good'],
        ['maður', 'man'],
        ['kona', 'woman']
      ],
      phrases: [
        ['Hvað segirðu?', 'How are you? (lit. what do you say?)'],
        ['Allt gott, takk.', "I'm fine, thank you. (lit. all good)"],
        ['Hvað heitirðu?', 'What is your name?'],
        ['Ég heiti Sigga.', 'My name is Sigga.'],
        ['Gaman að kynnast þér.', 'Nice to meet you.'],
        ['Ég skil ekki.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['einn', 'one'],
        ['tveir', 'two'],
        ['þrír', 'three'],
        ['fjórir', 'four'],
        ['fimm', 'five'],
        ['sex', 'six'],
        ['sjö', 'seven'],
        ['átta', 'eight'],
        ['níu', 'nine'],
        ['tíu', 'ten'],
        ['vatn', 'water'],
        ['matur', 'food'],
        ['ljúffengur', 'delicious'],
        ['brauð', 'bread'],
        ['fiskur', 'fish'],
        ['í dag', 'today'],
        ['á morgun', 'tomorrow']
      ],
      phrases: [
        ['Hvað kostar þetta?', 'How much is it?'],
        ['Hvar er klósettið?', 'Where is the toilet?'],
        ['Ég er svöng.', "I'm hungry. (said by a woman)"],
        ['Vatn, takk.', 'Water, please.'],
        ['Sjáumst á morgun!', 'See you tomorrow!'],
        ['Þetta er mjög gott!', "It's delicious! (lit. this is very good)"]
      ] }
  ],
  stories: [
    { title: 'Sigga er svöng', en: 'Sigga is hungry', lines: [
      ['Halló~hello|!|Ég~I|heiti~am called|Sigga~Sigga|.', 'Hello! My name is Sigga.'],
      ['Ég~I|er~am|svöng~hungry|.', "I'm hungry."],
      ['Fiskur~fish|og~and|vatn~water|,|takk~please|.', 'Fish and water, please.'],
      ['Þetta~this|er~is|mjög~very|gott~good|!|Takk~thank you|!', "It's delicious! Thank you!"]
    ] }
  ]
});
