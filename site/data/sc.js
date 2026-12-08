/* Sardinian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'sc', name: 'Sardinian', native: 'Sardu', speech: 'sc-IT', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['salude', 'hello'],
        ['adiosu', 'goodbye'],
        ['gràtzias', 'thank you'],
        ['pro praghere', 'please'],
        ['eja', 'yes'],
        ['nono', 'no'],
        ['iscusa', 'sorry / excuse me'],
        ['bona die', 'good morning / good day'],
        ['bona note', 'good night'],
        ['amigu', 'friend (male)'],
        ['deo', 'I'],
        ['tue', 'you (informal)'],
        ['bonu', 'good'],
        ['òmine', 'man'],
        ['fèmina', 'woman']
      ],
      phrases: [
        ['Comente ses?', 'How are you?'],
        ['Bene, gràtzias.', "I'm fine, thank you."],
        ['Comente ti naras?', 'What is your name?'],
        ['Mi naro Bachisio.', 'My name is Bachisio.'],
        ['No cumprendo.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['unu', 'one'],
        ['duos', 'two'],
        ['tres', 'three'],
        ['bator', 'four'],
        ['chimbe', 'five'],
        ['ses', 'six'],
        ['sete', 'seven'],
        ['oto', 'eight'],
        ['noe', 'nine'],
        ['deghe', 'ten'],
        ['abba', 'water'],
        ['pane', 'bread'],
        ['casu', 'cheese'],
        ['binu', 'wine'],
        ['oe', 'today'],
        ['cras', 'tomorrow']
      ],
      phrases: [
        ['Cantu costat?', 'How much is it?'],
        ['Tèngio fàmine.', "I'm hungry. (lit. I have hunger)"],
        ['Abba, pro praghere.', 'Water, please.'],
        ['A cras!', 'See you tomorrow!'],
        ['Est bonu meda!', "It's very good!"]
      ] }
  ],
  stories: [
    { title: 'Bachisio tenet fàmine', en: 'Bachisio is hungry', lines: [
      ['Salude~hello|!|Mi naro~my name is|Bachisio~Bachisio|.', 'Hello! My name is Bachisio.'],
      ['Tèngio~I have|fàmine~hunger|.', "I'm hungry."],
      ['Pane~bread|e~and|casu~cheese|,|pro praghere~please|.', 'Bread and cheese, please.'],
      ['Est~it is|bonu~good|meda~very|!|Gràtzias~thank you|!', "It's very good! Thank you!"]
    ] }
  ]
});
