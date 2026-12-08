/* Sepedi (Northern Sotho) — Word Bistro Tasting Menu data file. South African orthography. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'nso', name: 'Sepedi', native: 'Sepedi', speech: 'nso-ZA', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['dumela', 'hello (to one person; to several: dumelang)'],
        ['thobela', 'greetings (respectful hello)'],
        ['sala gabotse', 'goodbye (said by the one leaving; lit. stay well)'],
        ['sepela gabotse', 'go well (goodbye, said to the one leaving)'],
        ['ke a leboga', 'thank you'],
        ['ka kgopelo', 'please'],
        ['ee', 'yes'],
        ['aowa', 'no'],
        ['ntshwarele', 'sorry / excuse me (lit. forgive me)'],
        ['mogwera', 'friend'],
        ['nna', 'I / me'],
        ['wena', 'you (one person)'],
        ['gabotse', 'well / nicely'],
        ['monna', 'man (also: husband)'],
        ['mosadi', 'woman (also: wife)'],
        ['ngwana', 'child']
      ],
      phrases: [
        ['O kae?', 'How are you? (lit. where are you?)'],
        ['Ke gona, ke a leboga.', "I'm fine, thank you."],
        ['Leina la gago ke mang?', 'What is your name?'],
        ['Leina la ka ke Lerato.', 'My name is Lerato.'],
        ['Ga ke kwešiše.', "I don't understand."],
        ['Ke a leboga kudu!', 'Thank you very much!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['tee', 'one'],
        ['pedi', 'two'],
        ['tharo', 'three'],
        ['nne', 'four'],
        ['hlano', 'five'],
        ['tshela', 'six'],
        ['šupa', 'seven'],
        ['seswai', 'eight'],
        ['senyane', 'nine'],
        ['lesome', 'ten'],
        ['meetse', 'water'],
        ['dijo', 'food'],
        ['bose', 'delicious / tasty'],
        ['lehono', 'today'],
        ['gosasa', 'tomorrow']
      ],
      phrases: [
        ['Ke bokae?', 'How much is it?'],
        ['Ke swerwe ke tlala.', "I'm hungry. (lit. I am held by hunger)"],
        ['Ke kgopela meetse.', 'Water, please. (lit. I ask for water)'],
        ['Re tla bonana gosasa!', 'See you tomorrow!'],
        ['Di bose!', "It's delicious! (of food, dijo)"]
      ] }
  ],
  stories: [
    { title: 'Lerato o swerwe ke tlala', en: 'Lerato is hungry', lines: [
      ['Thobela~hello|!|Leina~name|la~of|ka~me|ke~is|Lerato~Lerato|.', 'Hello! My name is Lerato.'],
      ['Ke~I|swerwe~am held|ke~by|tlala~hunger|.', "I'm hungry."],
      ['Ke~I|kgopela~ask for|meetse~water|.', 'Water, please.'],
      ['Dijo~food|di~they (are)|bose~delicious|!|Ke~I|a~(present)|leboga~thank|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
