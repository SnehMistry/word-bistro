/* Swahili — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'sw', name: 'Swahili', native: 'Kiswahili', speech: 'sw-KE', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['jambo', 'hello'],
        ['kwa heri', 'goodbye'],
        ['asante', 'thank you'],
        ['tafadhali', 'please'],
        ['ndiyo', 'yes'],
        ['hapana', 'no'],
        ['samahani', 'sorry / excuse me'],
        ['habari za asubuhi', 'good morning'],
        ['usiku mwema', 'good night'],
        ['karibu', 'welcome'],
        ['rafiki', 'friend'],
        ['mimi', 'I'],
        ['wewe', 'you'],
        ['nzuri', 'good / fine'],
        ['mwanamume', 'man'],
        ['mwanamke', 'woman']
      ],
      phrases: [
        ['Habari yako?', 'How are you?'],
        ['Nzuri, asante.', "I'm fine, thank you."],
        ['Jina lako ni nani?', 'What is your name?'],
        ['Jina langu ni Amina.', 'My name is Amina.'],
        ['Nimefurahi kukutana nawe.', 'Nice to meet you.'],
        ['Sielewi.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['moja', 'one'],
        ['mbili', 'two'],
        ['tatu', 'three'],
        ['nne', 'four'],
        ['tano', 'five'],
        ['sita', 'six'],
        ['saba', 'seven'],
        ['nane', 'eight'],
        ['tisa', 'nine'],
        ['kumi', 'ten'],
        ['maji', 'water'],
        ['chakula', 'food'],
        ['kitamu', 'delicious'],
        ['leo', 'today'],
        ['kesho', 'tomorrow']
      ],
      phrases: [
        ['Bei gani?', 'How much is it?'],
        ['Choo kiko wapi?', 'Where is the toilet?'],
        ['Nina njaa.', "I'm hungry."],
        ['Maji, tafadhali.', 'Water, please.'],
        ['Tutaonana kesho!', 'See you tomorrow!'],
        ['Kitamu sana!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Amina ana njaa', en: 'Amina is hungry', lines: [
      ['Jambo~hello|!|Jina~name|langu~my|ni~is|Amina~Amina|.', 'Hello! My name is Amina.'],
      ['Nina~I have|njaa~hunger|.', "I'm hungry."],
      ['Maji~water|,|tafadhali~please|.', 'Water, please.'],
      ['Chakula~food|ni~is|kitamu~delicious|!|Asante~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
