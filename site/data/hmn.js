/* Hmong (White Hmong / Hmoob Dawb, RPA spelling) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'hmn', name: 'Hmong', native: 'Hmoob', speech: 'hmn', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['nyob zoo', 'hello'],
        ['sib ntsib dua', 'goodbye (lit. meet again)'],
        ['ua tsaug', 'thank you'],
        ['thov', 'please / to ask'],
        ['yog', 'yes (lit. it is)'],
        ['tsis yog', 'no (lit. it is not)'],
        ['thov txim', 'sorry / excuse me'],
        ['phooj ywg', 'friend'],
        ['kuv', 'I / me / my'],
        ['koj', 'you / your'],
        ['zoo', 'good / well'],
        ['txiv neej', 'man'],
        ['poj niam', 'woman / wife'],
        ['heev', 'very']
      ],
      phrases: [
        ['Koj nyob li cas?', 'How are you?'],
        ['Kuv nyob zoo, ua tsaug.', "I'm fine, thank you."],
        ['Koj lub npe hu li cas?', 'What is your name?'],
        ['Kuv lub npe hu ua Paj.', 'My name is Paj.'],
        ['Kuv tsis to taub.', "I don't understand."],
        ['Ua tsaug ntau.', 'Thank you very much.']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ib', 'one'],
        ['ob', 'two'],
        ['peb', 'three'],
        ['plaub', 'four'],
        ['tsib', 'five'],
        ['rau', 'six'],
        ['xya', 'seven'],
        ['yim', 'eight'],
        ['cuaj', 'nine'],
        ['kaum', 'ten'],
        ['dej', 'water'],
        ['mov', 'rice / meal'],
        ['zaub mov', 'food'],
        ['qab', 'delicious / tasty'],
        ['hnub no', 'today'],
        ['tag kis', 'tomorrow']
      ],
      phrases: [
        ['Pes tsawg nyiaj?', 'How much is it? (lit. how much money?)'],
        ['Chav dej nyob qhov twg?', 'Where is the toilet? (chav dej = bathroom)'],
        ['Kuv tshaib plab.', "I'm hungry."],
        ['Thov dej.', 'Water, please.'],
        ['Qab heev!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'Paj tshaib plab', en: 'Paj is hungry', lines: [
      ['Nyob zoo~hello|!|Kuv~my|lub~(classifier)|npe~name|hu ua~is called|Paj~Paj|.', 'Hello! My name is Paj.'],
      ['Kuv~I|tshaib plab~am hungry|.', "I'm hungry."],
      ['Thov~please|dej~water|.', 'Water, please.'],
      ['Mov~rice|qab~tasty|heev~very|!|Ua tsaug~thank you|!', 'The rice is very tasty! Thank you!']
    ] }
  ]
});
