/* West Frisian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'fy', name: 'West Frisian', native: 'Frysk', speech: 'fy-NL', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['hoi', 'hi / hello'],
        ['oant sjen', 'goodbye'],
        ['tankewol', 'thank you'],
        ['asjebleaft', 'please'],
        ['ja', 'yes'],
        ['nee', 'no'],
        ['goeie moarn', 'good morning'],
        ['goeie nacht', 'good night'],
        ['freon', 'friend'],
        ['ik', 'I'],
        ['do', 'you (informal)'],
        ['goed', 'good'],
        ['man', 'man'],
        ['frou', 'woman']
      ],
      phrases: [
        ['Hoe giet it?', 'How are you?'],
        ['Goed, tankewol.', "I'm fine, thank you."],
        ['Hoe hjitsto?', 'What is your name?'],
        ['Ik hjit Sjoerd.', 'My name is Sjoerd.'],
        ['Ik begryp it net.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ien', 'one'],
        ['twa', 'two'],
        ['trije', 'three'],
        ['fjouwer', 'four'],
        ['fiif', 'five'],
        ['seis', 'six'],
        ['sân', 'seven'],
        ['acht', 'eight'],
        ['njoggen', 'nine'],
        ['tsien', 'ten'],
        ['wetter', 'water'],
        ['iten', 'food'],
        ['lekker', 'delicious / tasty'],
        ['brea', 'bread'],
        ['hjoed', 'today'],
        ['moarn', 'tomorrow']
      ],
      phrases: [
        ['Hoefolle kostet it?', 'How much is it?'],
        ['Ik ha honger.', "I'm hungry."],
        ['Wetter, asjebleaft.', 'Water, please.'],
        ['Oant moarn!', 'See you tomorrow!'],
        ['It is lekker!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Sjoerd hat honger', en: 'Sjoerd is hungry', lines: [
      ['Hoi~hi|!|Ik~I|hjit~am called|Sjoerd~Sjoerd|.', 'Hi! My name is Sjoerd.'],
      ['Ik~I|ha~have|honger~hunger|.', "I'm hungry."],
      ['Wetter~water|en~and|brea~bread|,|asjebleaft~please|.', 'Water and bread, please.'],
      ['It~the|iten~food|is~is|lekker~delicious|!|Tankewol~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
