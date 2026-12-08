/* Nigerian Pidgin (Naijá) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Numbers are written with their everyday English spellings, as most Pidgin writers do. */
WordBistro.addLanguage({
  code: 'pcm', name: 'Nigerian Pidgin', native: 'Naijá', speech: 'en-NG', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['How far', "hello / what's up (lit. how far)"],
        ['Waka well', 'goodbye (lit. walk well)'],
        ['Tank you', 'thank you'],
        ['Abeg', 'please'],
        ['Yes', 'yes'],
        ['No', 'no'],
        ['No vex', "sorry (lit. don't be angry)"],
        ['Good morning', 'good morning'],
        ['Good night', 'good night'],
        ['Padi', 'friend'],
        ['I', 'I'],
        ['You', 'you (one person)'],
        ['Una', 'you (plural)'],
        ['Fine', 'good / fine'],
        ['Man', 'man'],
        ['Woman', 'woman'],
        ['Pikin', 'child'],
        ['Oga', 'boss / sir']
      ],
      phrases: [
        ['How you dey?', 'How are you?'],
        ['I dey fine, tank you.', "I'm fine, thank you."],
        ['Wetin be your name?', 'What is your name?'],
        ['My name na Chidi.', 'My name is Chidi.'],
        ['I dey happy to meet you.', 'Nice to meet you.'],
        ['I no understand.', "I don't understand."],
        ['Wetin dey happen?', "What's happening?"]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['One', 'one'],
        ['Two', 'two'],
        ['Three', 'three'],
        ['Four', 'four'],
        ['Five', 'five'],
        ['Six', 'six'],
        ['Seven', 'seven'],
        ['Eight', 'eight'],
        ['Nine', 'nine'],
        ['Ten', 'ten'],
        ['Water', 'water'],
        ['Chop', 'food / to eat'],
        ['Sweet', 'delicious / tasty'],
        ['Today', 'today'],
        ['Tomorrow', 'tomorrow'],
        ['Wahala', 'trouble / problem'],
        ['Well well', 'very much / properly']
      ],
      phrases: [
        ['How much be dis one?', 'How much is this?'],
        ['Where toilet dey?', 'Where is the toilet?'],
        ['Hunger dey catch me.', "I'm hungry."],
        ['Abeg, give me water.', 'Water, please.'],
        ['We go see tomorrow!', 'See you tomorrow!'],
        ['Dis chop sweet well well!', 'This food is really delicious!'],
        ['No wahala.', 'No problem.']
      ] }
  ],
  stories: [
    { title: 'Hunger dey catch Chidi', en: 'Chidi is hungry', lines: [
      ['How~how|far~far (= hello)|,|Chidi~Chidi|!', 'Hello, Chidi!'],
      ['Hunger~hunger|dey~is|catch~catching|me~me|.', "I'm hungry."],
      ['Abeg~please|,|give~give|me~me|water~water|.', 'Water, please.'],
      ['Dis~this|chop~food|sweet~is delicious|well~well|well~well (= very much)|!|Tank~thank|you~you|!', 'This food is really delicious! Thank you!']
    ] }
  ]
});
