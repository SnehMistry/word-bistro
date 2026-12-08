/* Georgian — Word Bistro Tasting Menu data file (Georgian script). Not yet checked by a native speaker.
   Romanisation: simplified national system without apostrophes (ejective k', t', p', ts', ch', q' written k, t, p, ts, ch, q). */
WordBistro.addLanguage({
  code: 'ka', name: 'Georgian', native: 'ქართული', speech: 'ka-GE', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['გამარჯობა', 'gamarjoba', 'hello'],
        ['ნახვამდის', 'nakhvamdis', 'goodbye'],
        ['მადლობა', 'madloba', 'thank you'],
        ['თუ შეიძლება', 'tu sheidzleba', 'please (lit. if possible)'],
        ['დიახ', 'diakh', 'yes (polite)'],
        ['კი', 'ki', 'yes (informal)'],
        ['არა', 'ara', 'no'],
        ['ბოდიში', 'bodishi', 'sorry / excuse me'],
        ['დილა მშვიდობისა', 'dila mshvidobisa', 'good morning'],
        ['ღამე მშვიდობისა', 'ghame mshvidobisa', 'good night'],
        ['მეგობარი', 'megobari', 'friend'],
        ['მე', 'me', 'I'],
        ['თქვენ', 'tkven', 'you (polite)'],
        ['შენ', 'shen', 'you (informal)'],
        ['კარგი', 'kargi', 'good'],
        ['კაცი', 'katsi', 'man'],
        ['ქალი', 'kali', 'woman']
      ],
      phrases: [
        ['როგორ ხართ?', 'Rogor khart?', 'How are you?'],
        ['კარგად, გმადლობთ.', 'Kargad, gmadlobt.', "I'm fine, thank you."],
        ['რა გქვიათ?', 'Ra gkviat?', 'What is your name? (lit. what are you called)'],
        ['მე მქვია ნინო.', 'Me mkvia Nino.', 'My name is Nino.'],
        ['სასიამოვნოა თქვენი გაცნობა.', 'Sasiamovnoa tkveni gatsnoba.', 'Nice to meet you.'],
        ['არ მესმის.', 'Ar mesmis.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ერთი', 'erti', 'one'],
        ['ორი', 'ori', 'two'],
        ['სამი', 'sami', 'three'],
        ['ოთხი', 'otkhi', 'four'],
        ['ხუთი', 'khuti', 'five'],
        ['ექვსი', 'ekvsi', 'six'],
        ['შვიდი', 'shvidi', 'seven'],
        ['რვა', 'rva', 'eight'],
        ['ცხრა', 'tskhra', 'nine'],
        ['ათი', 'ati', 'ten'],
        ['წყალი', 'tsqali', 'water'],
        ['საჭმელი', 'sachmeli', 'food'],
        ['გემრიელი', 'gemrieli', 'delicious / tasty'],
        ['პური', 'puri', 'bread'],
        ['ჩაი', 'chai', 'tea'],
        ['ღვინო', 'ghvino', 'wine'],
        ['დღეს', 'dghes', 'today'],
        ['ხვალ', 'khval', 'tomorrow']
      ],
      phrases: [
        ['რა ღირს?', 'Ra ghirs?', 'How much is it?'],
        ['სად არის ტუალეტი?', 'Sad aris tualeti?', 'Where is the toilet?'],
        ['მშია.', 'Mshia.', "I'm hungry."],
        ['წყალი, თუ შეიძლება.', 'Tsqali, tu sheidzleba.', 'Water, please.'],
        ['ხვალამდე!', 'Khvalamde!', 'See you tomorrow! (lit. until tomorrow)'],
        ['ძალიან გემრიელია!', 'Dzalian gemrielia!', "It's delicious! (lit. it is very tasty)"]
      ] }
  ],
  stories: [
    { title: 'ნინოს შია', en: 'Nino is hungry', lines: [
      ['გამარჯობა~hello|!|მე~I|მქვია~am called|ნინო~Nino|.', 'Gamarjoba! Me mkvia Nino.', 'Hello! My name is Nino.'],
      ['მშია~I am hungry|.', 'Mshia.', "I'm hungry."],
      ['წყალი~water|და~and|პური~bread|,|თუ~if|შეიძლება~possible (= please)|.', 'Tsqali da puri, tu sheidzleba.', 'Water and bread, please.'],
      ['საჭმელი~the food|ძალიან~very|გემრიელია~is tasty|!|მადლობა~thank you|!', 'Sachmeli dzalian gemrielia! Madloba!', 'The food is very tasty! Thank you!']
    ] }
  ],
  script: {
    title: 'Georgian alphabet guide',
    intro: [
      'Georgian is written in its own <b>Mkhedruli</b> alphabet of 33 letters, written left to right. There are no capital letters.',
      'Each letter has one sound, so words are read just as they are written. Some letters are <i>ejectives</i>: said with a short pop of air from the throat.'
    ],
    sections: [
      { title: 'Common letters', items: [['ა', 'a'], ['ბ', 'b'], ['გ', 'g'], ['დ', 'd'], ['ე', 'e'], ['ვ', 'v'], ['ზ', 'z'], ['ი', 'i'], ['ლ', 'l'], ['მ', 'm'], ['ნ', 'n'], ['ო', 'o'], ['რ', 'r'], ['ს', 's'], ['უ', 'u'], ['ჰ', 'h']] },
      { title: 'Sounds to learn', items: [['თ', 't'], ['ტ', "t' (ejective)"], ['ქ', 'k'], ['კ', "k' (ejective)"], ['ფ', 'p'], ['პ', "p' (ejective)"], ['ყ', "q' (deep ejective k)"], ['ღ', 'gh (throaty)'], ['ხ', 'kh (as in loch)'], ['შ', 'sh'], ['ჩ', 'ch'], ['ჭ', "ch' (ejective)"], ['ც', 'ts'], ['წ', "ts' (ejective)"], ['ძ', 'dz'], ['ჯ', 'j'], ['ჟ', 'zh']] }
    ]
  }
});
