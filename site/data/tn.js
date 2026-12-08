/* Setswana — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'tn', name: 'Setswana', native: 'Setswana', speech: 'tn-BW', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['dumela', 'hello (to one person; to several: dumelang)'],
        ['sala sentle', 'goodbye (said by the one leaving; lit. stay well)'],
        ['tsamaya sentle', 'go well (goodbye, said to the one leaving)'],
        ['ke a leboga', 'thank you'],
        ['tswee-tswee', 'please'],
        ['ee', 'yes'],
        ['nnyaa', 'no'],
        ['intshwarele', 'sorry / excuse me (lit. forgive me)'],
        ['robala sentle', 'good night (lit. sleep well)'],
        ['tsala', 'friend'],
        ['nna', 'I / me'],
        ['wena', 'you (one person)'],
        ['lona', 'you (plural)'],
        ['sentle', 'well / nicely'],
        ['rra', 'sir (respectful address to a man)'],
        ['mma', 'madam (respectful address to a woman)'],
        ['monna', 'man (also: husband)'],
        ['mosadi', 'woman (also: wife)'],
        ['ngwana', 'child']
      ],
      phrases: [
        ['O tsogile jang?', 'Good morning! (lit. how did you wake up?)'],
        ['O kae?', 'How are you? (lit. where are you?)'],
        ['Ke teng, ke a leboga.', "I'm fine, thank you."],
        ['Leina la gago ke mang?', 'What is your name?'],
        ['Leina la me ke Kagiso.', 'My name is Kagiso.'],
        ['Ga ke tlhaloganye.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['nngwe', 'one'],
        ['pedi', 'two'],
        ['tharo', 'three'],
        ['nne', 'four'],
        ['tlhano', 'five'],
        ['thataro', 'six'],
        ['supa', 'seven'],
        ['robedi', 'eight'],
        ['robongwe', 'nine'],
        ['lesome', 'ten'],
        ['metsi', 'water'],
        ['dijo', 'food'],
        ['monate', 'delicious / nice'],
        ['gompieno', 'today'],
        ['ka moso', 'tomorrow']
      ],
      phrases: [
        ['Ke bokae?', 'How much is it?'],
        ['Ke tshwerwe ke tlala.', "I'm hungry. (lit. I'm held by hunger)"],
        ['Ke kopa metsi.', 'Water, please. (lit. I ask for water)'],
        ['Re tla bonana ka moso!', 'See you tomorrow!'],
        ['Di monate!', "It's delicious! (of food, dijo)"]
      ] }
  ],
  stories: [
    { title: 'Kagiso o tshwerwe ke tlala', en: 'Kagiso is hungry', lines: [
      ['Dumela~hello|!|Leina~name|la~of|me~me|ke~is|Kagiso~Kagiso|.', 'Hello! My name is Kagiso.'],
      ['Ke~I|tshwerwe~am held|ke~by|tlala~hunger|.', "I'm hungry."],
      ['Ke~I|kopa~ask for|metsi~water|.', 'Water, please.'],
      ['Dijo~food|di~they (are)|monate~delicious|!|Ke~I|a~(present)|leboga~thank|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
