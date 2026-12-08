/* Wolof — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'wo', name: 'Wolof', native: 'Wolof', speech: 'wo-SN', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['salaam aleekum', 'hello (lit. peace be upon you)'],
        ['maleekum salaam', 'reply to hello (lit. and upon you peace)'],
        ['ba beneen yoon', 'goodbye (lit. until another time)'],
        ['jërëjëf', 'thank you'],
        ['su la neexee', 'please (lit. if it pleases you)'],
        ['waaw', 'yes'],
        ['déedéet', 'no'],
        ['baal ma', 'sorry / excuse me (lit. forgive me)'],
        ['fanaanal jàmm', 'good night (lit. spend the night in peace)'],
        ['xarit', 'friend'],
        ['man', 'I / me'],
        ['yow', 'you (one person)'],
        ['baax', 'good'],
        ['góor', 'man'],
        ['jigéen', 'woman'],
        ['xale', 'child']
      ],
      phrases: [
        ['Na nga def?', 'How are you?'],
        ['Maa ngi fi rekk, jërëjëf.', "I'm fine, thank you. (lit. I'm just here)"],
        ['Naka nga tudd?', 'What is your name?'],
        ['Maa ngi tudd Awa.', 'My name is Awa.'],
        ['Dégguma.', "I don't understand."],
        ['Jàmm nga fanaane?', 'Good morning! (lit. did you spend the night in peace?)']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['benn', 'one'],
        ['ñaar', 'two'],
        ['ñett', 'three'],
        ['ñeent', 'four'],
        ['juróom', 'five'],
        ['juróom benn', 'six (lit. five-one)'],
        ['juróom ñaar', 'seven (lit. five-two)'],
        ['juróom ñett', 'eight (lit. five-three)'],
        ['juróom ñeent', 'nine (lit. five-four)'],
        ['fukk', 'ten'],
        ['ndox', 'water'],
        ['ñam', 'food'],
        ['lekk', 'to eat'],
        ['neex', 'delicious / tasty (lit. to be pleasant)'],
        ['ceeb', 'rice'],
        ['tey', 'today'],
        ['ëllëg', 'tomorrow']
      ],
      phrases: [
        ['Ñaata la?', 'How much is it?'],
        ['Ana wanag wi?', 'Where is the toilet?'],
        ['Dama xiif.', "I'm hungry."],
        ['Dama mar.', "I'm thirsty."],
        ['Ndox, su la neexee.', 'Water, please.'],
        ['Ba ëllëg!', 'See you tomorrow!'],
        ['Dafa neex!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Awa dafa xiif', en: 'Awa is hungry', lines: [
      ['Salaam aleekum~hello|!|Maa~I|ngi~(am)|tudd~named|Awa~Awa|.', 'Hello! My name is Awa.'],
      ['Dama~I (am)|xiif~hungry|.', "I'm hungry."],
      ['Ndox~water|,|su la neexee~please|.', 'Water, please.'],
      ['Ceeb~rice|bi~the|dafa~(it is)|neex~delicious|!|Jërëjëf~thank you|!', 'The rice is delicious! Thank you!']
    ] }
  ]
});
