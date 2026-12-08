/* Uzbek — Word Bistro Tasting Menu data file (Latin alphabet). Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'uz', name: 'Uzbek', native: 'Oʻzbekcha', speech: 'uz-UZ', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['salom', 'hello'],
        ['xayr', 'goodbye'],
        ['rahmat', 'thank you'],
        ['iltimos', 'please'],
        ['ha', 'yes'],
        ['yoʻq', 'no'],
        ['kechirasiz', 'sorry / excuse me'],
        ['xayrli tong', 'good morning'],
        ['xayrli tun', 'good night'],
        ['doʻst', 'friend'],
        ['men', 'I'],
        ['siz', 'you (polite)'],
        ['sen', 'you (informal)'],
        ['yaxshi', 'good / fine'],
        ['erkak', 'man'],
        ['ayol', 'woman']
      ],
      phrases: [
        ['Qalaysiz?', 'How are you?'],
        ['Yaxshi, rahmat.', "I'm fine, thank you."],
        ['Ismingiz nima?', 'What is your name?'],
        ['Mening ismim Aziz.', 'My name is Aziz.'],
        ['Tanishganimdan xursandman.', 'Nice to meet you.'],
        ['Tushunmadim.', "I don't understand. (lit. I didn't understand)"]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['bir', 'one'],
        ['ikki', 'two'],
        ['uch', 'three'],
        ['toʻrt', 'four'],
        ['besh', 'five'],
        ['olti', 'six'],
        ['yetti', 'seven'],
        ['sakkiz', 'eight'],
        ['toʻqqiz', 'nine'],
        ['oʻn', 'ten'],
        ['suv', 'water'],
        ['ovqat', 'food'],
        ['mazali', 'delicious'],
        ['non', 'bread'],
        ['choy', 'tea'],
        ['bugun', 'today'],
        ['ertaga', 'tomorrow']
      ],
      phrases: [
        ['Bu qancha turadi?', 'How much is it?'],
        ['Hojatxona qayerda?', 'Where is the toilet?'],
        ['Qornim och.', "I'm hungry. (lit. my stomach is empty)"],
        ['Suv bering, iltimos.', 'Water, please.'],
        ['Ertaga koʻrishguncha!', 'See you tomorrow!'],
        ['Juda mazali!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Azizning qorni och', en: 'Aziz is hungry', lines: [
      ['Salom~hello|!|Mening~my|ismim~name|Aziz~Aziz|.', 'Hello! My name is Aziz.'],
      ['Qornim~my stomach|och~empty (= hungry)|.', "I'm hungry."],
      ['Suv~water|va~and|non~bread|bering~give|,|iltimos~please|.', 'Water and bread, please.'],
      ['Ovqat~the food|juda~very|mazali~delicious|!|Rahmat~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
