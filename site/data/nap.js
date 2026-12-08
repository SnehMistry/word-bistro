/* Neapolitan — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'nap', name: 'Neapolitan', native: 'Napulitano', speech: 'it-IT', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['bongiorno', 'hello / good morning'],
        ['arrevederce', 'goodbye'],
        ['grazie', 'thank you'],
        ["pe' piacere", 'please'],
        ['sì', 'yes'],
        ['no', 'no'],
        ['scusate', 'sorry / excuse me'],
        ['bonanotte', 'good night'],
        ['amico', 'friend (male)'],
        ['io', 'I'],
        ['tu', 'you (informal)'],
        ['buono', 'good'],
        ['ommo', 'man'],
        ['femmena', 'woman'],
        ['guaglione', 'boy / lad']
      ],
      phrases: [
        ['Comme staje?', 'How are you?'],
        ['Buono, grazie.', "I'm fine, thank you."],
        ['Comme te chiamme?', 'What is your name?'],
        ['Me chiammo Gennaro.', 'My name is Gennaro.'],
        ['Nun capisco.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['uno', 'one'],
        ['duje', 'two'],
        ['tre', 'three'],
        ['quatto', 'four'],
        ['cinco', 'five'],
        ['seje', 'six'],
        ['sette', 'seven'],
        ['otto', 'eight'],
        ['nove', 'nine'],
        ['diece', 'ten'],
        ['acqua', 'water'],
        ['pane', 'bread'],
        ['pizza', 'pizza'],
        ['ogge', 'today'],
        ['dimane', 'tomorrow']
      ],
      phrases: [
        ['Quanto costa?', 'How much is it?'],
        ['Tengo famma.', "I'm hungry. (lit. I have hunger)"],
        ["Acqua, pe' piacere.", 'Water, please.'],
        ['A dimane!', 'See you tomorrow!'],
        ['È buono assaje!', "It's very good!"]
      ] }
  ],
  stories: [
    { title: 'Gennaro tene famma', en: 'Gennaro is hungry', lines: [
      ['Bongiorno~hello|!|Me chiammo~my name is|Gennaro~Gennaro|.', 'Hello! My name is Gennaro.'],
      ['Tengo~I have|famma~hunger|.', "I'm hungry."],
      ["'Na~a|pizza~pizza|e~and|acqua~water|,|pe' piacere~please|.", 'A pizza and water, please.'],
      ['È~it is|buono~good|assaje~very|!|Grazie~thank you|!', "It's very good! Thank you!"]
    ] }
  ]
});
