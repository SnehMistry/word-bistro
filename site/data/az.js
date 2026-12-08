/* Azerbaijani — Word Bistro Tasting Menu data file (Latin alphabet). Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'az', name: 'Azerbaijani', native: 'Azərbaycanca', speech: 'az-AZ', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['salam', 'hello'],
        ['sağ olun', 'goodbye (polite)'],
        ['hələlik', 'bye (informal)'],
        ['təşəkkür edirəm', 'thank you'],
        ['xahiş edirəm', 'please'],
        ['bəli', 'yes'],
        ['yox', 'no'],
        ['bağışlayın', 'sorry / excuse me'],
        ['sabahınız xeyir', 'good morning'],
        ['gecəniz xeyrə qalsın', 'good night'],
        ['dost', 'friend'],
        ['mən', 'I'],
        ['sən', 'you (informal)'],
        ['siz', 'you (polite)'],
        ['yaxşı', 'good'],
        ['kişi', 'man'],
        ['qadın', 'woman']
      ],
      phrases: [
        ['Necəsən?', 'How are you?'],
        ['Yaxşıyam, təşəkkür edirəm.', "I'm fine, thank you."],
        ['Adın nədir?', 'What is your name?'],
        ['Mənim adım Elçindir.', 'My name is Elchin.'],
        ['Tanış olduğuma şadam.', 'Nice to meet you.'],
        ['Başa düşmürəm.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['bir', 'one'],
        ['iki', 'two'],
        ['üç', 'three'],
        ['dörd', 'four'],
        ['beş', 'five'],
        ['altı', 'six'],
        ['yeddi', 'seven'],
        ['səkkiz', 'eight'],
        ['doqquz', 'nine'],
        ['on', 'ten'],
        ['su', 'water'],
        ['yemək', 'food / to eat'],
        ['dadlı', 'delicious / tasty'],
        ['çörək', 'bread'],
        ['çay', 'tea'],
        ['bu gün', 'today'],
        ['sabah', 'tomorrow']
      ],
      phrases: [
        ['Bu neçəyədir?', 'How much is it?'],
        ['Tualet haradadır?', 'Where is the toilet?'],
        ['Acmışam.', "I'm hungry."],
        ['Su, xahiş edirəm.', 'Water, please.'],
        ['Sabaha qədər!', 'See you tomorrow! (lit. until tomorrow)'],
        ['Çox dadlıdır!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Elçin acmışdır', en: 'Elchin is hungry', lines: [
      ['Salam~hello|!|Mənim~my|adım~name|Elçindir~is Elchin|.', 'Hello! My name is Elchin.'],
      ['Acmışam~I am hungry|.', "I'm hungry."],
      ['Su~water|və~and|çörək~bread|,|xahiş edirəm~please|.', 'Water and bread, please.'],
      ['Yemək~the food|çox~very|dadlıdır~is delicious|!|Təşəkkür edirəm~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
