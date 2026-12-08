/* Russian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Romanisation: simple BGN/PCGN style, soft sign (ь) not shown. */
WordBistro.addLanguage({
  code: 'ru', name: 'Russian', native: 'Русский', speech: 'ru-RU', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['здравствуйте', 'zdravstvuyte', 'hello (polite)'],
        ['привет', 'privet', 'hi (informal)'],
        ['до свидания', 'do svidaniya', 'goodbye'],
        ['спасибо', 'spasibo', 'thank you'],
        ['пожалуйста', 'pozhaluysta', 'please'],
        ['да', 'da', 'yes'],
        ['нет', 'net', 'no'],
        ['извините', 'izvinite', 'sorry / excuse me'],
        ['доброе утро', 'dobroye utro', 'good morning'],
        ['спокойной ночи', 'spokoynoy nochi', 'good night'],
        ['друг', 'drug', 'friend'],
        ['я', 'ya', 'I'],
        ['вы', 'vy', 'you (polite)'],
        ['хороший', 'khoroshiy', 'good'],
        ['мужчина', 'muzhchina', 'man'],
        ['женщина', 'zhenshchina', 'woman']
      ],
      phrases: [
        ['Как дела?', 'Kak dela?', 'How are you?'],
        ['Хорошо, спасибо.', 'Khorosho, spasibo.', "I'm fine, thank you."],
        ['Как вас зовут?', 'Kak vas zovut?', 'What is your name?'],
        ['Меня зовут Иван.', 'Menya zovut Ivan.', 'My name is Ivan.'],
        ['Очень приятно.', 'Ochen priyatno.', 'Nice to meet you.'],
        ['Я не понимаю.', 'Ya ne ponimayu.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['один', 'odin', 'one'],
        ['два', 'dva', 'two'],
        ['три', 'tri', 'three'],
        ['четыре', 'chetyre', 'four'],
        ['пять', 'pyat', 'five'],
        ['шесть', 'shest', 'six'],
        ['семь', 'sem', 'seven'],
        ['восемь', 'vosem', 'eight'],
        ['девять', 'devyat', 'nine'],
        ['десять', 'desyat', 'ten'],
        ['вода', 'voda', 'water'],
        ['еда', 'yeda', 'food'],
        ['вкусный', 'vkusnyy', 'delicious'],
        ['сегодня', 'segodnya', 'today'],
        ['завтра', 'zavtra', 'tomorrow']
      ],
      phrases: [
        ['Сколько это стоит?', 'Skolko eto stoit?', 'How much is it?'],
        ['Где туалет?', 'Gde tualet?', 'Where is the toilet?'],
        ['Я хочу есть.', 'Ya khochu yest.', "I'm hungry. (lit. I want to eat)"],
        ['Воды, пожалуйста.', 'Vody, pozhaluysta.', 'Water, please.'],
        ['До завтра!', 'Do zavtra!', 'See you tomorrow!'],
        ['Очень вкусно!', 'Ochen vkusno!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Иван хочет есть', en: 'Ivan is hungry', lines: [
      ['Привет~hi|!|Меня~me|зовут~(they) call|Иван~Ivan|.', 'Privet! Menya zovut Ivan.', 'Hi! My name is Ivan.'],
      ['Я~I|хочу~want|есть~to eat|.', 'Ya khochu yest.', "I'm hungry."],
      ['Воды~(some) water|,|пожалуйста~please|.', 'Vody, pozhaluysta.', 'Water, please.'],
      ['Очень~very|вкусно~tasty|!|Спасибо~thank you|!', 'Ochen vkusno! Spasibo!', "It's delicious! Thank you!"]
    ] }
  ],
  script: {
    title: 'Cyrillic script guide',
    intro: [
      'Russian is written in the <b>Cyrillic</b> alphabet, left to right. It has 33 letters, and words are mostly read the way they are written.',
      'Watch out for <i>false friends</i>: some letters look like Latin ones but sound different. <b>В</b> is <i>v</i>, <b>Н</b> is <i>n</i>, <b>Р</b> is <i>r</i>, <b>С</b> is <i>s</i>.'
    ],
    sections: [
      { title: 'Letters that look like Latin', items: [['А', 'a'], ['Е', 'ye / e'], ['К', 'k'], ['М', 'm'], ['О', 'o'], ['Т', 't'], ['В', 'v'], ['Н', 'n'], ['Р', 'r (rolled)'], ['С', 's'], ['У', 'u'], ['Х', 'kh']] },
      { title: 'New letters', items: [['Б', 'b'], ['Г', 'g'], ['Д', 'd'], ['Ж', 'zh'], ['З', 'z'], ['И', 'i'], ['Й', 'y (short)'], ['Л', 'l'], ['П', 'p'], ['Ф', 'f'], ['Ц', 'ts'], ['Ч', 'ch'], ['Ш', 'sh'], ['Щ', 'shch'], ['Ы', 'y (deep i)'], ['Ь', 'soft sign (softens the letter before it)'], ['Э', 'e'], ['Ю', 'yu'], ['Я', 'ya']] }
    ]
  }
});
