/* Levantine Arabic (Syrian / Lebanese colloquial, Shami) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Right to left. Simple transliteration: ' = ʿayn or glottal stop (hamza, and the spoken qaf of Damascus and Beirut),
   aa / ee / ou = long vowels, doubled consonants = stressed (doubled) sounds.
   Where the form changes, we use the form for speaking to (or said by) a man and say so in the English. */
WordBistro.addLanguage({
  code: 'apc', name: 'Levantine Arabic', native: 'شامي', speech: 'ar-SY', dir: 'rtl', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['مرحبا', 'marhaba', 'hello'],
        ['مع السلامة', "ma'a s-salaame", 'goodbye'],
        ['شكراً', 'shukran', 'thank you'],
        ['من فضلك', 'min fadlak', 'please (to a man)'],
        ['إي', 'eh', 'yes'],
        ['لأ', "la'", 'no'],
        ['آسف', "aasef", 'sorry (said by a man)'],
        ['صباح الخير', 'sabaah el-kheer', 'good morning'],
        ['تصبح على خير', "tesbah 'ala kheer", 'good night (to a man)'],
        ['صاحب', 'saaheb', 'friend (male)'],
        ['أنا', 'ana', 'I'],
        ['إنت', 'enta', 'you (to a man)'],
        ['إنتِ', 'enti', 'you (to a woman)'],
        ['منيح', 'mneeh', 'good / well'],
        ['رجّال', 'rijjaal', 'man'],
        ['مرا', 'mara', 'woman']
      ],
      phrases: [
        ['كيفك؟', 'kifak?', 'How are you? (to a man)'],
        ['منيح، شكراً.', 'mneeh, shukran.', "I'm fine, thank you. (said by a man)"],
        ['شو اسمك؟', 'shu ismak?', 'What is your name? (to a man)'],
        ['اسمي سامي.', 'ismi Saami.', 'My name is Sami.'],
        ['تشرّفنا.', 'tsharrafna.', 'Nice to meet you.'],
        ['ما فهمت.', 'ma fhemt.', "I don't understand. (lit. I didn't understand)"]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['واحد', 'waahed', 'one'],
        ['تنين', 'tneen', 'two'],
        ['تلاتة', 'tlaate', 'three'],
        ['أربعة', "arba'a", 'four'],
        ['خمسة', 'khamse', 'five'],
        ['ستة', 'sitte', 'six'],
        ['سبعة', "sab'a", 'seven'],
        ['تمانية', 'tmaanye', 'eight'],
        ['تسعة', "tis'a", 'nine'],
        ['عشرة', "'ashra", 'ten'],
        ['مي', 'mayy', 'water'],
        ['أكل', 'akl', 'food'],
        ['طيّب', 'tayyeb', 'delicious / tasty'],
        ['اليوم', 'el-yom', 'today'],
        ['بكرا', 'bukra', 'tomorrow'],
        ['خبز', 'khebz', 'bread'],
        ['شاي', 'shaay', 'tea'],
        ['قهوة', "'ahwe", 'coffee']
      ],
      phrases: [
        ['بقدّيش هاد؟', "b'addeesh haad?", 'How much is this?'],
        ['وين الحمّام؟', 'wein el-hammaam?', 'Where is the toilet?'],
        ['أنا جوعان.', "ana jou'aan.", "I'm hungry. (said by a man)"],
        ['مي من فضلك.', 'mayy min fadlak.', 'Water, please. (to a man)'],
        ['بشوفك بكرا!', 'bshoufak bukra!', 'See you tomorrow! (to a man)'],
        ['كتير طيّب!', 'kteer tayyeb!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'سامي جوعان', en: 'Sami is hungry', lines: [
      ['مرحبا~hello|!|اسمي~my name|سامي~Sami|.', 'marhaba! ismi Saami.', 'Hello! My name is Sami.'],
      ['أنا~I|جوعان~hungry|.', "ana jou'aan.", "I'm hungry."],
      ['مي~water|وخبز~and bread|من~from|فضلك~your kindness (= please)|.', 'mayy w-khebz min fadlak.', 'Water and bread, please.'],
      ['الأكل~the food|كتير~very|طيّب~tasty|،|شكراً~thank you|!', 'el-akl kteer tayyeb, shukran!', 'The food is delicious, thank you!']
    ] }
  ],
  script: {
    title: 'Arabic script guide (Levantine)',
    intro: [
      'Levantine Arabic uses the Arabic alphabet, written <b>right to left</b>. Most letters join to the next one, and short vowels are usually <i>not written</i>.',
      'In Damascus and Beirut, <b>ق</b> is usually said as a catch in the throat (a glottal stop), and <b>ج</b> is a soft "j" as in "pleasure".'
    ],
    sections: [
      { title: 'Basic letters', items: [
        ['ا', 'alif · a / aa'], ['ب', 'b'], ['ت', 't'], ['ج', 'j (soft, as in "pleasure")'], ['ح', 'h (breathy, from the throat)'], ['خ', 'kh'],
        ['د', 'd'], ['ر', 'r (rolled)'], ['س', 's'], ['ش', 'sh'], ['ع', "' (ʿayn, tight throat sound)"], ['ق', "' (glottal stop in the cities)"],
        ['ك', 'k'], ['ل', 'l'], ['م', 'm'], ['ن', 'n'], ['ه', 'h'], ['و', 'w / ou / o'], ['ي', 'y / ee / i']
      ] }
    ]
  }
});
