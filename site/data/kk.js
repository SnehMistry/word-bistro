/* Kazakh — Word Bistro Tasting Menu data file (Cyrillic). Not yet checked by a native speaker.
   Romanisation: simple learner style (ә = ä, ө = ö, ү = ü, ұ = u, ы = y, і = i, қ = q, ғ = gh, ң = ng). */
WordBistro.addLanguage({
  code: 'kk', name: 'Kazakh', native: 'Қазақша', speech: 'kk-KZ', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['сәлеметсіз бе', 'sälemetsiz be', 'hello (polite)'],
        ['сәлем', 'sälem', 'hi (informal)'],
        ['сау болыңыз', 'sau bolyngyz', 'goodbye (polite)'],
        ['рахмет', 'rakhmet', 'thank you'],
        ['өтінемін', 'ötinemin', 'please (lit. I ask)'],
        ['иә', 'iä', 'yes'],
        ['жоқ', 'zhoq', 'no'],
        ['кешіріңіз', 'keshiringiz', 'sorry / excuse me'],
        ['қайырлы таң', 'qayyrly tang', 'good morning'],
        ['қайырлы түн', 'qayyrly tün', 'good night'],
        ['дос', 'dos', 'friend'],
        ['мен', 'men', 'I'],
        ['сіз', 'siz', 'you (polite)'],
        ['жақсы', 'zhaqsy', 'good'],
        ['ер адам', 'er adam', 'man'],
        ['әйел', 'äyel', 'woman']
      ],
      phrases: [
        ['Қалыңыз қалай?', 'Qalyngyz qalay?', 'How are you?'],
        ['Жақсы, рахмет.', 'Zhaqsy, rakhmet.', "I'm fine, thank you."],
        ['Атыңыз кім?', 'Atyngyz kim?', 'What is your name?'],
        ['Менің атым Айгүл.', 'Mening atym Aigül.', 'My name is Aigul.'],
        ['Танысқаныма қуаныштымын.', 'Tanysqanyma quanyshtymyn.', 'Nice to meet you.'],
        ['Түсінбеймін.', 'Tüsinbeymin.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['бір', 'bir', 'one'],
        ['екі', 'yeki', 'two'],
        ['үш', 'üsh', 'three'],
        ['төрт', 'tört', 'four'],
        ['бес', 'bes', 'five'],
        ['алты', 'alty', 'six'],
        ['жеті', 'zheti', 'seven'],
        ['сегіз', 'segiz', 'eight'],
        ['тоғыз', 'toghyz', 'nine'],
        ['он', 'on', 'ten'],
        ['су', 'su', 'water'],
        ['тамақ', 'tamaq', 'food'],
        ['дәмді', 'dämdi', 'delicious'],
        ['нан', 'nan', 'bread'],
        ['шай', 'shai', 'tea'],
        ['бүгін', 'bügin', 'today'],
        ['ертең', 'yerteng', 'tomorrow']
      ],
      phrases: [
        ['Бұл қанша тұрады?', 'Bul qansha turady?', 'How much is it?'],
        ['Дәретхана қайда?', 'Däretkhana qayda?', 'Where is the toilet?'],
        ['Қарным ашты.', 'Qarnym ashty.', "I'm hungry. (lit. my stomach is empty)"],
        ['Су беріңізші.', 'Su beringizshi.', 'Water, please. (lit. please give water)'],
        ['Ертеңге дейін!', 'Yertengge deyin!', 'See you tomorrow! (lit. until tomorrow)'],
        ['Өте дәмді!', 'Öte dämdi!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'Айгүлдің қарны ашты', en: 'Aigul is hungry', lines: [
      ['Сәлем~hi|!|Менің~my|атым~name|Айгүл~Aigul|.', 'Sälem! Mening atym Aigül.', 'Hi! My name is Aigul.'],
      ['Қарным~my stomach|ашты~is empty (= hungry)|.', 'Qarnym ashty.', "I'm hungry."],
      ['Су~water|мен~and|нан~bread|беріңізші~please give|.', 'Su men nan beringizshi.', 'Water and bread, please.'],
      ['Тамақ~the food|өте~very|дәмді~delicious|!|Рахмет~thank you|!', 'Tamaq öte dämdi! Rakhmet!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Kazakh Cyrillic guide',
    intro: [
      'Kazakh is written in the <b>Cyrillic</b> alphabet with nine extra letters for Kazakh sounds. (Kazakhstan is gradually moving to a Latin alphabet.)',
      'Most letters are read like Russian Cyrillic. The extra letters below are the ones to learn first.'
    ],
    sections: [
      { title: 'Kazakh letters', items: [['Ә', 'ä (as in cat)'], ['Ғ', 'gh (throaty g)'], ['Қ', 'q (deep k)'], ['Ң', 'ng'], ['Ө', 'ö'], ['Ұ', 'u (short)'], ['Ү', 'ü'], ['Һ', 'h'], ['І', 'i (short)']] },
      { title: 'Common Cyrillic letters', items: [['А', 'a'], ['Б', 'b'], ['Д', 'd'], ['Е', 'ye / e'], ['Ж', 'zh'], ['З', 'z'], ['Л', 'l'], ['М', 'm'], ['Н', 'n'], ['О', 'o'], ['Р', 'r'], ['С', 's'], ['Т', 't'], ['Ш', 'sh'], ['Ы', 'y (deep i)']] }
    ]
  }
});
