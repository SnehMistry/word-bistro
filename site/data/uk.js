/* Ukrainian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Romanisation: Ukrainian national (KMU 2010) style, soft sign (ь) not shown. */
WordBistro.addLanguage({
  code: 'uk', name: 'Ukrainian', native: 'Українська', speech: 'uk-UA', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['привіт', 'pryvit', 'hi (informal)'],
        ['добрий день', 'dobryi den', 'hello / good afternoon'],
        ['до побачення', 'do pobachennia', 'goodbye'],
        ['дякую', 'diakuiu', 'thank you'],
        ['будь ласка', 'bud laska', 'please'],
        ['так', 'tak', 'yes'],
        ['ні', 'ni', 'no'],
        ['вибачте', 'vybachte', 'sorry / excuse me'],
        ['доброго ранку', 'dobroho ranku', 'good morning'],
        ['на добраніч', 'na dobranich', 'good night'],
        ['друг', 'druh', 'friend'],
        ['я', 'ia', 'I'],
        ['ви', 'vy', 'you (polite)'],
        ['добрий', 'dobryi', 'good'],
        ['чоловік', 'cholovik', 'man'],
        ['жінка', 'zhinka', 'woman']
      ],
      phrases: [
        ['Як справи?', 'Yak spravy?', 'How are you?'],
        ['Добре, дякую.', 'Dobre, diakuiu.', "I'm fine, thank you."],
        ['Як вас звати?', 'Yak vas zvaty?', 'What is your name?'],
        ['Мене звати Олена.', 'Mene zvaty Olena.', 'My name is Olena.'],
        ['Приємно познайомитися.', 'Pryiemno poznaiomytysia.', 'Nice to meet you.'],
        ['Я не розумію.', 'Ia ne rozumiiu.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['один', 'odyn', 'one'],
        ['два', 'dva', 'two'],
        ['три', 'try', 'three'],
        ['чотири', 'chotyry', 'four'],
        ["п'ять", 'piat', 'five'],
        ['шість', 'shist', 'six'],
        ['сім', 'sim', 'seven'],
        ['вісім', 'visim', 'eight'],
        ["дев'ять", 'deviat', 'nine'],
        ['десять', 'desiat', 'ten'],
        ['вода', 'voda', 'water'],
        ['їжа', 'yizha', 'food'],
        ['смачний', 'smachnyi', 'delicious'],
        ['хліб', 'khlib', 'bread'],
        ['сьогодні', 'sohodni', 'today'],
        ['завтра', 'zavtra', 'tomorrow']
      ],
      phrases: [
        ['Скільки це коштує?', 'Skilky tse koshtuie?', 'How much is it?'],
        ['Де туалет?', 'De tualet?', 'Where is the toilet?'],
        ['Я хочу їсти.', 'Ia khochu yisty.', "I'm hungry. (lit. I want to eat)"],
        ['Води, будь ласка.', 'Vody, bud laska.', 'Water, please.'],
        ['До завтра!', 'Do zavtra!', 'See you tomorrow!'],
        ['Дуже смачно!', 'Duzhe smachno!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Олена хоче їсти', en: 'Olena is hungry', lines: [
      ['Привіт~hi|!|Мене~me|звати~(they) call|Олена~Olena|.', 'Pryvit! Mene zvaty Olena.', 'Hi! My name is Olena.'],
      ['Я~I|хочу~want|їсти~to eat|.', 'Ia khochu yisty.', "I'm hungry."],
      ['Води~(some) water|і~and|хліба~(some) bread|,|будь ласка~please|.', 'Vody i khliba, bud laska.', 'Water and bread, please.'],
      ['Дуже~very|смачно~tasty|!|Дякую~thank you|!', 'Duzhe smachno! Diakuiu!', "It's delicious! Thank you!"]
    ] }
  ],
  script: {
    title: 'Ukrainian Cyrillic guide',
    intro: [
      'Ukrainian is written in the <b>Cyrillic</b> alphabet (33 letters), left to right, and is read mostly as it is written.',
      'It shares many letters with Russian but has its own: <b>І</b>, <b>Ї</b>, <b>Є</b> and <b>Ґ</b>. Note that Ukrainian <b>Г</b> is a soft <i>h</i>, and <b>И</b> is a short <i>y</i> sound.'
    ],
    sections: [
      { title: 'Letters that look like Latin', items: [['А', 'a'], ['Е', 'e'], ['К', 'k'], ['М', 'm'], ['О', 'o'], ['Т', 't'], ['В', 'v'], ['Н', 'n'], ['Р', 'r (rolled)'], ['С', 's'], ['У', 'u'], ['Х', 'kh'], ['І', 'i']] },
      { title: 'New letters', items: [['Б', 'b'], ['Г', 'h'], ['Ґ', 'g'], ['Д', 'd'], ['Є', 'ye'], ['Ж', 'zh'], ['З', 'z'], ['И', 'y (short i)'], ['Ї', 'yi'], ['Й', 'y'], ['Л', 'l'], ['П', 'p'], ['Ф', 'f'], ['Ц', 'ts'], ['Ч', 'ch'], ['Ш', 'sh'], ['Щ', 'shch'], ['Ь', 'soft sign'], ['Ю', 'yu'], ['Я', 'ya']] }
    ]
  }
});
