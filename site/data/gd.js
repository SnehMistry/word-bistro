/* Scottish Gaelic — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'gd', name: 'Scottish Gaelic', native: 'Gàidhlig', speech: 'gd-GB', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['halò', 'hello'],
        ['mar sin leat', 'goodbye'],
        ['tapadh leat', 'thank you'],
        ['mas e do thoil e', 'please'],
        ['tha', 'yes (lit. it is)'],
        ['chan eil', 'no (lit. it is not)'],
        ['tha mi duilich', 'sorry'],
        ['gabh mo leisgeul', 'excuse me'],
        ['madainn mhath', 'good morning'],
        ['oidhche mhath', 'good night'],
        ['caraid', 'friend'],
        ['mi', 'I / me'],
        ['thu', 'you'],
        ['math', 'good'],
        ['fear', 'man'],
        ['boireannach', 'woman']
      ],
      phrases: [
        ['Ciamar a tha thu?', 'How are you?'],
        ['Tha gu math, tapadh leat.', "I'm fine, thank you."],
        ["Dè an t-ainm a th' ort?", 'What is your name?'],
        ['Is mise Eilidh.', 'My name is Eilidh. (lit. I am Eilidh)'],
        ["Chan eil mi a' tuigsinn.", "I don't understand."],
        ['Slàinte mhath!', 'Cheers! (lit. good health)']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['aon', 'one'],
        ['dhà', 'two'],
        ['trì', 'three'],
        ['ceithir', 'four'],
        ['còig', 'five'],
        ['sia', 'six'],
        ['seachd', 'seven'],
        ['ochd', 'eight'],
        ['naoi', 'nine'],
        ['deich', 'ten'],
        ['uisge', 'water'],
        ['biadh', 'food'],
        ['blasta', 'delicious / tasty'],
        ['aran', 'bread'],
        ['tì', 'tea'],
        ['an-diugh', 'today'],
        ['a-màireach', 'tomorrow']
      ],
      phrases: [
        ['Càite a bheil an taigh-beag?', 'Where is the toilet? (lit. the little house)'],
        ['Tha an t-acras orm.', "I'm hungry. (lit. hunger is on me)"],
        ['Uisge, mas e do thoil e.', 'Water, please.'],
        ['Chì mi a-màireach thu!', 'See you tomorrow!'],
        ['Tha e blasta!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Tha an t-acras air Eilidh', en: 'Eilidh is hungry', lines: [
      ['Halò~hello|!|Is~(it) is|mise~me|Eilidh~Eilidh|.', "Hello! I'm Eilidh."],
      ['Tha~is|an t-acras~the hunger|orm~on me|.', "I'm hungry."],
      ['Tì~tea|agus~and|aran~bread|,|mas e do thoil e~please|.', 'Tea and bread, please.'],
      ['Tha~is|am~the|biadh~food|blasta~delicious|!|Tapadh leat~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
