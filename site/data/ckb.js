/* Central Kurdish (Sorani) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Right to left. Romanisation follows the Kurdish Latin (Hawar-style) alphabet:
   c = j (as in "jam"), ç = ch, ş = sh, j = zh (as in "pleasure"), x = throaty "kh", ê = ay (as in "say"), î = ee, û = oo, e = short e/a.
   Simplified: the heavy l (ڵ) is written ł and the rolled r (ڕ) as plain r. */
WordBistro.addLanguage({
  code: 'ckb', name: 'Kurdish (Sorani)', native: 'کوردی', speech: 'ckb-IQ', dir: 'rtl', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['سڵاو', 'silaw', 'hello'],
        ['خوا حافیز', 'xwa hafiz', 'goodbye'],
        ['سوپاس', 'supas', 'thank you'],
        ['تکایە', 'tikaye', 'please'],
        ['بەڵێ', 'bełê', 'yes'],
        ['نەخێر', 'nexêr', 'no'],
        ['ببورە', 'bibure', 'sorry / excuse me'],
        ['بەیانی باش', 'beyanî baş', 'good morning'],
        ['شەو باش', 'şew baş', 'good night'],
        ['هاوڕێ', 'hawrê', 'friend'],
        ['من', 'min', 'I'],
        ['تۆ', 'to', 'you'],
        ['باش', 'baş', 'good'],
        ['پیاو', 'piyaw', 'man'],
        ['ئافرەت', 'afret', 'woman'],
        ['زۆر', 'zor', 'very / a lot']
      ],
      phrases: [
        ['چۆنی؟', 'çonî?', 'How are you?'],
        ['باشم، سوپاس.', 'başim, supas.', "I'm fine, thank you."],
        ['ناوت چییە؟', 'nawit çiye?', 'What is your name?'],
        ['ناوم ئازادە.', 'nawim Azade.', 'My name is Azad.'],
        ['خۆشحاڵم بە ناسینت.', 'xoşhałim be nasînit.', 'Nice to meet you.'],
        ['تێناگەم.', 'tênagem.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['یەک', 'yek', 'one'],
        ['دوو', 'dû', 'two'],
        ['سێ', 'sê', 'three'],
        ['چوار', 'çwar', 'four'],
        ['پێنج', 'pênc', 'five'],
        ['شەش', 'şeş', 'six'],
        ['حەوت', 'hewt', 'seven'],
        ['هەشت', 'heşt', 'eight'],
        ['نۆ', 'no', 'nine'],
        ['دە', 'de', 'ten'],
        ['ئاو', 'aw', 'water'],
        ['خواردن', 'xwardin', 'food'],
        ['بەتام', 'betam', 'delicious / tasty'],
        ['ئەمڕۆ', 'emro', 'today'],
        ['سبەینێ', 'sibeynê', 'tomorrow'],
        ['نان', 'nan', 'bread'],
        ['چا', 'ça', 'tea']
      ],
      phrases: [
        ['بە چەندە؟', 'be çende?', 'How much is it?'],
        ['تەوالێت لە کوێیە؟', 'tewalêt le kwêye?', 'Where is the toilet?'],
        ['برسیمە.', 'birsîme.', "I'm hungry."],
        ['ئاو، تکایە.', 'aw, tikaye.', 'Water, please.'],
        ['سبەینێ دەتبینمەوە!', 'sibeynê detbînmewe!', "See you tomorrow! (lit. I'll see you again tomorrow)"],
        ['زۆر بەتامە!', 'zor betame!', "It's delicious! (lit. it's very tasty)"]
      ] }
  ],
  stories: [
    { title: 'ئازاد برسییەتی', en: 'Azad is hungry', lines: [
      ['سڵاو~hello|!|ناوم~my name|ئازادە~is Azad|.', 'silaw! nawim Azade.', 'Hello! My name is Azad.'],
      ['برسیمە~I am hungry|.', 'birsîme.', "I'm hungry."],
      ['ئاو~water|و~and|نان~bread|،|تکایە~please|.', 'aw û nan, tikaye.', 'Water and bread, please.'],
      ['خواردنەکە~the food|زۆر~very|بەتامە~is tasty|،|سوپاس~thank you|!', 'xwardineke zor betame, supas!', 'The food is delicious, thank you!']
    ] }
  ],
  script: {
    title: 'Sorani script guide',
    intro: [
      'Sorani is written in a version of the Arabic alphabet, <b>right to left</b>. Most letters join to the next one.',
      'Unlike Arabic, Sorani <b>writes its vowels</b> as letters (for example <b>ە</b> e, <b>ێ</b> ê, <b>ۆ</b> o), and adds letters such as <b>پ</b> p, <b>چ</b> ç, <b>گ</b> g, <b>ڤ</b> v, <b>ڵ</b> ł and <b>ڕ</b> rr.'
    ],
    sections: [
      { title: 'Vowels', items: [
        ['ا', 'a (long)'], ['ە', 'e'], ['ێ', 'ê (as in "say")'], ['ی', 'î / y'], ['ۆ', 'o'], ['و', 'u / w'], ['وو', 'û (long oo)'], ['ئ', 'silent vowel holder at the start of a word']
      ] },
      { title: 'Basic consonants', items: [
        ['ب', 'b'], ['پ', 'p'], ['ت', 't'], ['ج', 'c (j as in "jam")'], ['چ', 'ç (ch)'], ['خ', 'x (throaty kh)'], ['د', 'd'], ['ر', 'r'], ['ڕ', 'rr (rolled r)'],
        ['ز', 'z'], ['ژ', 'j (as in "pleasure")'], ['س', 's'], ['ش', 'ş (sh)'], ['ک', 'k'], ['گ', 'g'], ['ل', 'l'], ['ڵ', 'ł (heavy l)'], ['م', 'm'], ['ن', 'n'], ['ه', 'h']
      ] }
    ]
  }
});
