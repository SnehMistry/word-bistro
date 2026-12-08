/* Hawaiian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'haw', name: 'Hawaiian', native: 'ʻŌlelo Hawaiʻi', speech: 'haw-US', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['aloha', 'hello / goodbye / love'],
        ['a hui hou', 'see you again'],
        ['mahalo', 'thank you'],
        ['ʻoluʻolu', 'please'],
        ['ʻae', 'yes'],
        ['ʻaʻole', 'no'],
        ['kala mai', 'sorry / excuse me'],
        ['aloha kakahiaka', 'good morning'],
        ['aloha ahiahi', 'good evening'],
        ['hoaaloha', 'friend'],
        ['au', 'I'],
        ['ʻoe', 'you'],
        ['maikaʻi', 'good / fine'],
        ['kāne', 'man'],
        ['wahine', 'woman']
      ],
      phrases: [
        ['Pehea ʻoe?', 'How are you?'],
        ['Maikaʻi au, mahalo.', "I'm fine, thank you."],
        ['ʻO wai kou inoa?', 'What is your name?'],
        ['ʻO Leilani koʻu inoa.', 'My name is Leilani.'],
        ['E komo mai!', 'Welcome! (lit. come in)']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ʻekahi', 'one'],
        ['ʻelua', 'two'],
        ['ʻekolu', 'three'],
        ['ʻehā', 'four'],
        ['ʻelima', 'five'],
        ['ʻeono', 'six'],
        ['ʻehiku', 'seven'],
        ['ʻewalu', 'eight'],
        ['ʻeiwa', 'nine'],
        ['ʻumi', 'ten'],
        ['wai', 'water'],
        ['ʻai', 'food / to eat'],
        ['ʻono', 'delicious'],
        ['poi', 'poi (taro paste)'],
        ['i kēia lā', 'today'],
        ['ʻapōpō', 'tomorrow']
      ],
      phrases: [
        ['ʻEhia ke kumukūʻai?', 'How much is it?'],
        ['Pōloli au.', "I'm hungry."],
        ['He wai, ke ʻoluʻolu.', 'Water, please.'],
        ['A hui hou ʻapōpō!', 'See you tomorrow!'],
        ['ʻOno loa!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'Pōloli ʻo Leilani', en: 'Leilani is hungry', lines: [
      ['Aloha~hello|!|ʻO~(name marker)|Leilani~Leilani|koʻu~my|inoa~name|.', 'Hello! My name is Leilani.'],
      ['Pōloli~hungry|au~I|.', "I'm hungry."],
      ['He~some|wai~water|,|ke ʻoluʻolu~please|.', 'Water, please.'],
      ['ʻOno~delicious|loa~very|ka~the|ʻai~food|!|Mahalo~thank you|!', 'The food is very delicious! Thank you!']
    ] }
  ]
});
