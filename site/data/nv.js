/* Navajo (Diné bizaad, standard Navajo orthography) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'nv', name: 'Navajo', native: 'Diné bizaad', speech: '', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ["yá'át'ééh", 'hello (lit. it is good)'],
        ["hágoónee'", 'goodbye'],
        ["ahéhee'", 'thank you'],
        ["aoo'", 'yes'],
        ['dooda', 'no'],
        ["yá'át'ééh abíní", 'good morning'],
        ['shí', 'I / me'],
        ['ni', 'you'],
        ['nizhóní', 'beautiful / pretty'],
        ['hastiin', 'man / Mr.'],
        ['asdzání', 'woman'],
        ['ashkii', 'boy'],
        ["at'ééd", 'girl'],
        ['diné', 'people / the Navajo'],
        ['shimá', 'my mother'],
        ['hooghan', 'hogan / home']
      ],
      phrases: [
        ['Haash yinilyé?', 'What is your name? (lit. what are you called?)'],
        ['Shí éí Kai yinishyé.', 'My name is Kai. (lit. I am called Kai)'],
        ['Shí éí Diné nishłį́.', 'I am Navajo.'],
        ['Doo shił bééhózin da.', "I don't know."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ["t'ááłá'í", 'one'],
        ['naaki', 'two'],
        ["táá'", 'three'],
        ["dį́į́'", 'four'],
        ["ashdla'", 'five'],
        ['hastą́ą́', 'six'],
        ["tsosts'id", 'seven'],
        ['tseebíí', 'eight'],
        ["náhást'éí", 'nine'],
        ['neeznáá', 'ten'],
        ['tó', 'water'],
        ["ch'iyáán", 'food'],
        ['bááh', 'bread'],
        ["naadą́ą́'", 'corn'],
        ['díí jį́', 'today'],
        ['yiską́ągo', 'tomorrow'],
        ["k'ad", 'now']
      ],
      phrases: [
        ['Dichin nishłį́.', "I'm hungry. (lit. I am hunger)"],
        ["Dibáá' nishłį́.", "I'm thirsty."],
        ['Tó nisin.', 'I want water.'],
        ["Ch'iyáán nisin.", 'I want food.'],
        ['Tó yishdlą́.', "I'm drinking water."],
        ['Łikan!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Dichin nishłį́', en: "I'm hungry", lines: [
      ["Yá'át'ééh~hello|!|Shí~I|éí~(topic)|Kai~Kai|yinishyé~I am called|.", 'Hello! My name is Kai.'],
      ['Dichin~hunger|nishłį́~I am|.', "I'm hungry."],
      ['Tó~water|nisin~I want|.', 'I want water.'],
      ["Ch'iyáán~food|łikan~(is) delicious|!|Ahéhee'~thank you|!", 'The food is delicious! Thank you!']
    ] }
  ]
});
