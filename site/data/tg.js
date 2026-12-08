/* Tajik — Word Bistro Tasting Menu data file (Cyrillic). Not yet checked by a native speaker.
   Romanisation: simple learner style (ӣ = ī, ӯ = ū, ҳ = h, ҷ = j, қ = q, ғ = gh, х = kh). */
WordBistro.addLanguage({
  code: 'tg', name: 'Tajik', native: 'Тоҷикӣ', speech: 'tg-TJ', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['салом', 'salom', 'hello'],
        ['хайр', 'khayr', 'goodbye'],
        ['ташаккур', 'tashakkur', 'thank you'],
        ['лутфан', 'lutfan', 'please'],
        ['ҳа', 'ha', 'yes'],
        ['не', 'ne', 'no'],
        ['бубахшед', 'bubakhshed', 'sorry / excuse me'],
        ['субҳ ба хайр', 'subh ba khayr', 'good morning'],
        ['шаб ба хайр', 'shab ba khayr', 'good night'],
        ['дӯст', 'dūst', 'friend'],
        ['ман', 'man', 'I'],
        ['шумо', 'shumo', 'you (polite)'],
        ['ту', 'tu', 'you (informal)'],
        ['хуб', 'khub', 'good / fine'],
        ['мард', 'mard', 'man'],
        ['зан', 'zan', 'woman']
      ],
      phrases: [
        ['Шумо чӣ хел?', 'Shumo chī khel?', 'How are you?'],
        ['Хуб, ташаккур.', 'Khub, tashakkur.', "I'm fine, thank you."],
        ['Номи шумо чист?', 'Nomi shumo chist?', 'What is your name?'],
        ['Номи ман Фарзона аст.', 'Nomi man Farzona ast.', 'My name is Farzona.'],
        ['Аз шиносоӣ бо шумо шодам.', 'Az shinosoī bo shumo shodam.', 'Nice to meet you.'],
        ['Ман намефаҳмам.', 'Man namefahmam.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['як', 'yak', 'one'],
        ['ду', 'du', 'two'],
        ['се', 'se', 'three'],
        ['чор', 'chor', 'four'],
        ['панҷ', 'panj', 'five'],
        ['шаш', 'shash', 'six'],
        ['ҳафт', 'haft', 'seven'],
        ['ҳашт', 'hasht', 'eight'],
        ['нӯҳ', 'nūh', 'nine'],
        ['даҳ', 'dah', 'ten'],
        ['об', 'ob', 'water'],
        ['хӯрок', 'khūrok', 'food'],
        ['болаззат', 'bolazzat', 'delicious / tasty'],
        ['нон', 'non', 'bread'],
        ['чой', 'choy', 'tea'],
        ['имрӯз', 'imrūz', 'today'],
        ['фардо', 'fardo', 'tomorrow']
      ],
      phrases: [
        ['Ин чанд пул аст?', 'In chand pul ast?', 'How much is it?'],
        ['Ҳоҷатхона дар куҷост?', 'Hojatkhona dar kujost?', 'Where is the toilet?'],
        ['Ман гурусна ҳастам.', 'Man gurusna hastam.', "I'm hungry."],
        ['Об, лутфан.', 'Ob, lutfan.', 'Water, please.'],
        ['То фардо!', 'To fardo!', 'See you tomorrow! (lit. until tomorrow)'],
        ['Хеле болаззат аст!', 'Khele bolazzat ast!', "It's delicious! (lit. it is very tasty)"]
      ] }
  ],
  stories: [
    { title: 'Фарзона гурусна аст', en: 'Farzona is hungry', lines: [
      ['Салом~hello|!|Номи~the name of|ман~me (= my name)|Фарзона~Farzona|аст~is|.', 'Salom! Nomi man Farzona ast.', 'Hello! My name is Farzona.'],
      ['Ман~I|гурусна~hungry|ҳастам~am|.', 'Man gurusna hastam.', "I'm hungry."],
      ['Об~water|ва~and|нон~bread|,|лутфан~please|.', 'Ob va non, lutfan.', 'Water and bread, please.'],
      ['Хӯрок~the food|хеле~very|болаззат~tasty|аст~is|!|Ташаккур~thank you|!', 'Khūrok khele bolazzat ast! Tashakkur!', 'The food is very tasty! Thank you!']
    ] }
  ],
  script: {
    title: 'Tajik Cyrillic guide',
    intro: [
      'Tajik is a form of <b>Persian</b> written in the <b>Cyrillic</b> alphabet, with six extra letters for Persian sounds.',
      'Most letters are read like Russian Cyrillic. The extra letters below are the ones to learn first.'
    ],
    sections: [
      { title: 'Tajik letters', items: [['Ғ ғ', 'gh (throaty g)'], ['Ӣ ӣ', 'ī (stressed i at word end)'], ['Қ қ', 'q (deep k)'], ['Ӯ ӯ', 'ū (between o and u)'], ['Ҳ ҳ', 'h'], ['Ҷ ҷ', 'j']] },
      { title: 'Common Cyrillic letters', items: [['А а', 'a'], ['Б б', 'b'], ['Д д', 'd'], ['Е е', 'e / ye'], ['З з', 'z'], ['И и', 'i'], ['Л л', 'l'], ['М м', 'm'], ['Н н', 'n'], ['О о', 'o'], ['Р р', 'r'], ['С с', 's'], ['Т т', 't'], ['У у', 'u'], ['Х х', 'kh (as in loch)'], ['Ч ч', 'ch'], ['Ш ш', 'sh']] }
    ]
  }
});
