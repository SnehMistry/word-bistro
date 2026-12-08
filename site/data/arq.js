/* Algerian Arabic (Darja) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Right to left. Simple transliteration: ' = ʿayn, kh = throaty "ch" (as in Scottish "loch"), gh = gargled "r",
   doubled consonants = stressed (doubled) sounds. Short vowels in Darja are often very short or dropped.
   Where the form changes, we use the form for speaking to (or said by) a man and say so in the English. */
WordBistro.addLanguage({
  code: 'arq', name: 'Algerian Arabic', native: 'الدزيرية', speech: 'ar-DZ', dir: 'rtl', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['السلام', 'salam', 'hello (lit. peace)'],
        ['بالسلامة', 'beslama', 'goodbye'],
        ['صحّيت', 'sahhit', 'thank you (lit. bless your health)'],
        ['شكرا', 'shukran', 'thanks'],
        ['يعيشك', "ya'ishek", 'please (to a man)'],
        ['إيه', 'ih', 'yes'],
        ['لا', 'la', 'no'],
        ['سمحلي', 'smahli', 'sorry / excuse me (to a man)'],
        ['صباح الخير', 'sbah l-khir', 'good morning'],
        ['تصبح على خير', "tesbah 'la khir", 'good night (to a man)'],
        ['صاحبي', 'sahbi', 'friend (lit. my friend, male)'],
        ['أنا', 'ana', 'I'],
        ['نتا', 'nta', 'you (to a man)'],
        ['نتي', 'nti', 'you (to a woman)'],
        ['مليح', 'mlih', 'good'],
        ['راجل', 'rajel', 'man'],
        ['مرا', 'mra', 'woman']
      ],
      phrases: [
        ['واش راك؟', 'wash rak?', 'How are you? (to a man)'],
        ['راني لاباس، الحمد لله.', 'rani labas, l-hamdu lillah.', "I'm fine, thank God."],
        ['واش اسمك؟', 'wash ismek?', 'What is your name?'],
        ['اسمي أمين.', 'ismi Amine.', 'My name is Amine.'],
        ['متشرفين.', 'metsharfin.', 'Nice to meet you.'],
        ['ما فهمتش.', 'ma fhamtsh.', "I don't understand. (lit. I didn't understand)"]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['واحد', 'wahed', 'one'],
        ['زوج', 'zuj', 'two'],
        ['تلاتة', 'tlata', 'three'],
        ['أربعة', "arba'a", 'four'],
        ['خمسة', 'khamsa', 'five'],
        ['ستة', 'setta', 'six'],
        ['سبعة', "sab'a", 'seven'],
        ['تمنية', 'tmenya', 'eight'],
        ['تسعة', "tes'a", 'nine'],
        ['عشرة', "'ashra", 'ten'],
        ['الما', 'lma', 'water'],
        ['الماكلة', 'l-makla', 'food'],
        ['بنين', 'bnin', 'delicious / tasty'],
        ['اليوم', 'lyum', 'today'],
        ['غدوا', 'ghedwa', 'tomorrow'],
        ['خبز', 'khobz', 'bread'],
        ['قهوة', 'qahwa', 'coffee'],
        ['بزاف', 'bezzaf', 'a lot / very']
      ],
      phrases: [
        ['بشحال؟', 'beshhal?', 'How much is it?'],
        ['وين الطواليت؟', 'win t-twalet?', 'Where is the toilet?'],
        ['راني جيعان.', "rani ji'an.", "I'm hungry. (said by a man)"],
        ['الما يعيشك.', "lma ya'ishek.", 'Water, please. (to a man)'],
        ['نتلاقاو غدوا!', 'ntlaqaw ghedwa!', "See you tomorrow! (lit. we'll meet tomorrow)"],
        ['بنين بزاف!', 'bnin bezzaf!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'أمين جيعان', en: 'Amine is hungry', lines: [
      ['السلام~hello|!|اسمي~my name|أمين~Amine|.', 'salam! ismi Amine.', 'Hello! My name is Amine.'],
      ['راني~I am|جيعان~hungry|.', "rani ji'an.", "I'm hungry."],
      ['الما~the water|والخبز~and the bread|يعيشك~please|.', "lma w-l-khobz ya'ishek.", 'Water and bread, please.'],
      ['الماكلة~the food|بنينة~tasty|بزاف~very|،|صحّيت~thank you|!', 'l-makla bnina bezzaf, sahhit!', 'The food is delicious, thank you!']
    ] }
  ],
  script: {
    title: 'Arabic script guide (Darja)',
    intro: [
      'Darja is written in the Arabic alphabet, <b>right to left</b>. Most letters join to the next one, and short vowels are usually <i>not written</i>.',
      'Algerians often write the hard "g" sound with the letter <b>ڨ</b>. Darja is also very often written in Latin letters online, with numbers such as 3 for ʿayn.'
    ],
    sections: [
      { title: 'Basic letters', items: [
        ['ا', 'alif · a / aa'], ['ب', 'b'], ['ت', 't'], ['ج', 'j (as in "pleasure")'], ['ح', 'h (breathy, from the throat)'], ['خ', 'kh'],
        ['د', 'd'], ['ر', 'r (rolled)'], ['س', 's'], ['ش', 'sh'], ['ع', "' (ʿayn, tight throat sound)"], ['غ', 'gh (gargled r)'], ['ق', 'q (deep k)'],
        ['ڨ', 'g (Algerian letter)'], ['ك', 'k'], ['ل', 'l'], ['م', 'm'], ['ن', 'n'], ['و', 'w / u'], ['ي', 'y / i']
      ] }
    ]
  }
});
