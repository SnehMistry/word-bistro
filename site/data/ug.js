/* Uyghur — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Romanisation: Uyghur Latin script (ULY), e.g. x = kh, q = deep k, gh, ng, sh, ch, é, ö, ü. */
WordBistro.addLanguage({
  code: 'ug', name: 'Uyghur', native: 'ئۇيغۇرچە', speech: 'ug-CN', dir: 'rtl', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['ياخشىمۇسىز', 'yaxshimusiz', 'hello (lit. are you well?)'],
        ['ئەسسالامۇ ئەلەيكۇم', 'essalamu eleykum', 'peace be upon you (greeting)'],
        ['خەير خوش', 'xeyr xosh', 'goodbye'],
        ['رەھمەت', 'rehmet', 'thank you'],
        ['ھەئە', 'hee', 'yes'],
        ['ياق', 'yaq', 'no'],
        ['كەچۈرۈڭ', 'kechürüng', 'sorry / excuse me'],
        ['خەيرلىك ئەتىگەن', 'xeyrlik etigen', 'good morning'],
        ['خەيرلىك كەچ', 'xeyrlik kech', 'good evening'],
        ['دوست', 'dost', 'friend'],
        ['مەن', 'men', 'I'],
        ['سىز', 'siz', 'you (polite)'],
        ['سەن', 'sen', 'you (informal)'],
        ['ياخشى', 'yaxshi', 'good'],
        ['ئەر', 'er', 'man'],
        ['ئايال', 'ayal', 'woman']
      ],
      phrases: [
        ['ئەھۋالىڭىز قانداق؟', 'ehwalingiz qandaq?', 'How are you? (lit. how is your state?)'],
        ['ياخشى، رەھمەت.', 'yaxshi, rehmet.', "I'm fine, thank you."],
        ['ئىسمىڭىز نېمە؟', 'ismingiz néme?', 'What is your name?'],
        ['مېنىڭ ئىسمىم ئايگۈل.', 'méning ismim Aygül.', 'My name is Aygül.'],
        ['تونۇشقىنىمدىن خۇشالمەن.', 'tonushqinimdin xushalmen.', 'Nice to meet you. (lit. I am glad to have met you)'],
        ['چۈشەنمىدىم.', 'chüshenmidim.', "I don't understand. (lit. I didn't understand)"]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['بىر', 'bir', 'one'],
        ['ئىككى', 'ikki', 'two'],
        ['ئۈچ', 'üch', 'three'],
        ['تۆت', 'töt', 'four'],
        ['بەش', 'besh', 'five'],
        ['ئالتە', 'alte', 'six'],
        ['يەتتە', 'yette', 'seven'],
        ['سەككىز', 'sekkiz', 'eight'],
        ['توققۇز', 'toqquz', 'nine'],
        ['ئون', 'on', 'ten'],
        ['سۇ', 'su', 'water'],
        ['تاماق', 'tamaq', 'food / meal'],
        ['مەززىلىك', 'mezzilik', 'delicious'],
        ['نان', 'nan', 'bread (naan)'],
        ['چاي', 'chay', 'tea'],
        ['بۈگۈن', 'bügün', 'today'],
        ['ئەتە', 'ete', 'tomorrow']
      ],
      phrases: [
        ['قانچە پۇل؟', 'qanche pul?', 'How much is it? (lit. how much money?)'],
        ['ھاجەتخانا قەيەردە؟', 'hajetxana qeyerde?', 'Where is the toilet?'],
        ['قورسىقىم ئاچتى.', 'qorsiqim achti.', "I'm hungry. (lit. my stomach is empty)"],
        ['ماڭا سۇ بېرىڭ.', 'manga su béring.', 'Water, please. (lit. give me water)'],
        ['ئەتە كۆرۈشەيلى!', 'ete körüsheyli!', "See you tomorrow! (lit. let's see each other tomorrow)"],
        ['بەك مەززىلىك!', 'bek mezzilik!', "It's delicious! (lit. very delicious)"]
      ] }
  ],
  stories: [
    { title: 'ئايگۈلنىڭ قورسىقى ئاچتى', en: 'Aygül is hungry', lines: [
      ['ياخشىمۇسىز~hello|!|مېنىڭ~my|ئىسمىم~name|ئايگۈل~Aygül|.', 'Yaxshimusiz! Méning ismim Aygül.', 'Hello! My name is Aygül.'],
      ['قورسىقىم~my stomach|ئاچتى~is empty|.', 'Qorsiqim achti.', "I'm hungry."],
      ['ماڭا~to me|سۇ~water|بېرىڭ~please give|.', 'Manga su béring.', 'Water, please.'],
      ['تاماق~the food|بەك~very|مەززىلىك~delicious|!|رەھمەت~thank you|!', 'Tamaq bek mezzilik! Rehmet!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Uyghur script guide',
    intro: [
      'Uyghur is written in an <b>Arabic-based script</b>, from <b>right to left</b>. Most letters join to the next one, so their shape changes a little inside a word.',
      'Unlike Arabic or Persian, Uyghur writes <b>every vowel</b>. A word that starts with a vowel begins with the small letter ئ (hamza) in front of it.'
    ],
    sections: [
      { title: 'The eight vowels', items: [['ئا', 'a'], ['ئە', 'e'], ['ئې', 'é'], ['ئى', 'i'], ['ئو', 'o'], ['ئۇ', 'u'], ['ئۆ', 'ö'], ['ئۈ', 'ü']] },
      { title: 'Consonants', items: [['ب', 'b'], ['پ', 'p'], ['ت', 't'], ['ج', 'j'], ['چ', 'ch'], ['خ', 'x (kh)'], ['د', 'd'], ['ر', 'r'], ['ز', 'z'], ['س', 's'], ['ش', 'sh'], ['غ', 'gh'], ['ق', 'q (deep k)'], ['ك', 'k'], ['گ', 'g'], ['ڭ', 'ng'], ['ل', 'l'], ['م', 'm'], ['ن', 'n'], ['ي', 'y']] }
    ]
  }
});
