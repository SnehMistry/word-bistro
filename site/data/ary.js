/* Moroccan Arabic (Darija) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Right to left. Simple transliteration: ' = ʿayn, kh = throaty "ch" (as in Scottish "loch"), gh = gargled "r",
   doubled consonants = stressed (doubled) sounds. Short vowels in Darija are often very short or dropped.
   Where the form changes, we use the form for speaking to (or said by) a man and say so in the English. */
WordBistro.addLanguage({
  code: 'ary', name: 'Moroccan Arabic', native: 'الدارجة', speech: 'ar-MA', dir: 'rtl', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['السلام', 'salam', 'hello (lit. peace)'],
        ['بسلامة', 'bslama', 'goodbye'],
        ['شكرا', 'shukran', 'thank you'],
        ['عافاك', "'afak", 'please (to a man)'],
        ['آه', 'ah', 'yes'],
        ['لا', 'la', 'no'],
        ['واخا', 'wakha', 'okay'],
        ['سمح ليا', 'smeh liya', 'sorry / excuse me (to a man)'],
        ['صباح الخير', 'sbah l-khir', 'good morning'],
        ['تصبح على خير', "tsbeh 'la khir", 'good night (to a man)'],
        ['صاحب', 'sahb', 'friend (male)'],
        ['أنا', 'ana', 'I'],
        ['نتا', 'nta', 'you (to a man)'],
        ['نتي', 'nti', 'you (to a woman)'],
        ['مزيان', 'mzyan', 'good'],
        ['راجل', 'rajel', 'man'],
        ['مرا', 'mra', 'woman']
      ],
      phrases: [
        ['لاباس؟', 'labas?', 'How are you? (lit. no harm?)'],
        ['لاباس، الحمد لله.', 'labas, l-hamdu lillah.', "I'm fine, thank God."],
        ['شنو سميتك؟', 'shnu smiytek?', 'What is your name?'],
        ['سميتي يوسف.', 'smiyti Youssef.', 'My name is Youssef.'],
        ['متشرفين.', 'metsharfin.', 'Nice to meet you.'],
        ['ما فهمتش.', 'ma fhemtsh.', "I don't understand. (lit. I didn't understand)"]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['واحد', 'wahed', 'one'],
        ['جوج', 'juj', 'two'],
        ['تلاتة', 'tlata', 'three'],
        ['ربعة', "rb'a", 'four'],
        ['خمسة', 'khamsa', 'five'],
        ['ستة', 'setta', 'six'],
        ['سبعة', "seb'a", 'seven'],
        ['تمنية', 'tmenya', 'eight'],
        ['تسعة', "tes'a", 'nine'],
        ['عشرة', "'ashra", 'ten'],
        ['الما', 'lma', 'water'],
        ['ماكلة', 'makla', 'food'],
        ['بنين', 'bnin', 'delicious / tasty'],
        ['اليوم', 'lyum', 'today'],
        ['غدا', 'ghedda', 'tomorrow'],
        ['خبز', 'khobz', 'bread'],
        ['أتاي', 'atay', 'tea (mint tea)'],
        ['بزاف', 'bzzaf', 'a lot / very']
      ],
      phrases: [
        ['بشحال؟', 'bshhal?', 'How much is it?'],
        ['فين الطواليط؟', 'fin t-twalit?', 'Where is the toilet?'],
        ['أنا جيعان.', "ana ji'an.", "I'm hungry. (said by a man)"],
        ['الما عافاك.', "lma 'afak.", 'Water, please. (to a man)'],
        ['نتلاقاو غدا!', 'ntlaqaw ghedda!', "See you tomorrow! (lit. we'll meet tomorrow)"],
        ['بنين بزاف!', 'bnin bzzaf!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'يوسف جيعان', en: 'Youssef is hungry', lines: [
      ['السلام~hello|!|سميتي~my name|يوسف~Youssef|.', 'salam! smiyti Youssef.', 'Hello! My name is Youssef.'],
      ['أنا~I|جيعان~hungry|.', "ana ji'an.", "I'm hungry."],
      ['الما~the water|والخبز~and the bread|عافاك~please|.', "lma w-l-khobz 'afak.", 'Water and bread, please.'],
      ['الماكلة~the food|بنينة~tasty|بزاف~very|،|شكرا~thank you|!', 'l-makla bnina bzzaf, shukran!', 'The food is delicious, thank you!']
    ] }
  ],
  script: {
    title: 'Arabic script guide (Darija)',
    intro: [
      'Darija is written in the Arabic alphabet, <b>right to left</b>. Most letters join to the next one, and short vowels are usually <i>not written</i>.',
      'Moroccans often add the letter <b>ڭ</b> for a hard "g" sound. Darija is also very often written in Latin letters online, with numbers such as 3 for ʿayn.'
    ],
    sections: [
      { title: 'Basic letters', items: [
        ['ا', 'alif · a / aa'], ['ب', 'b'], ['ت', 't'], ['ج', 'j (as in "pleasure")'], ['ح', 'h (breathy, from the throat)'], ['خ', 'kh'],
        ['د', 'd'], ['ر', 'r (rolled)'], ['س', 's'], ['ش', 'sh'], ['ع', "' (ʿayn, tight throat sound)"], ['غ', 'gh (gargled r)'], ['ق', 'q (deep k)'],
        ['ك', 'k'], ['ڭ', 'g (Moroccan letter)'], ['ل', 'l'], ['م', 'm'], ['ن', 'n'], ['و', 'w / u'], ['ي', 'y / i']
      ] }
    ]
  }
});
