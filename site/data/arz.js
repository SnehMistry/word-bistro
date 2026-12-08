/* Egyptian Arabic (Masri, Cairo colloquial) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Right to left. Simple transliteration: ' = ʿayn or glottal stop (hamza, and Cairo's spoken qaf),
   aa / ee / oo = long vowels, doubled consonants = stressed (doubled) sounds. ج is said "g" in Egypt.
   Where the form changes, we use the form for speaking to (or said by) a man and say so in the English. */
WordBistro.addLanguage({
  code: 'arz', name: 'Egyptian Arabic', native: 'مصري', speech: 'ar-EG', dir: 'rtl', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['أهلاً', 'ahlan', 'hello'],
        ['مع السلامة', "ma'a s-salaama", 'goodbye'],
        ['شكراً', 'shukran', 'thank you'],
        ['لو سمحت', 'law samaht', 'please / excuse me (to a man)'],
        ['أيوه', 'aywa', 'yes'],
        ['لأ', "la'", 'no'],
        ['آسف', "aasif", 'sorry (said by a man)'],
        ['صباح الخير', 'sabaah el-kheer', 'good morning'],
        ['تصبح على خير', "tesbah 'ala kheer", 'good night (to a man)'],
        ['صاحب', 'saaheb', 'friend (male)'],
        ['أنا', 'ana', 'I'],
        ['إنت', 'enta', 'you (to a man)'],
        ['إنتي', 'enti', 'you (to a woman)'],
        ['كويس', 'kwayyes', 'good'],
        ['تمام', 'tamaam', 'fine / OK'],
        ['راجل', 'raagel', 'man'],
        ['ست', 'sett', 'woman / lady']
      ],
      phrases: [
        ['إزيك؟', 'ezzayak?', 'How are you? (to a man)'],
        ['أنا كويس، شكراً.', 'ana kwayyes, shukran.', "I'm fine, thank you. (said by a man)"],
        ['اسمك إيه؟', 'esmak eh?', 'What is your name? (to a man)'],
        ['اسمي أحمد.', 'esmi Ahmed.', 'My name is Ahmed.'],
        ['فرصة سعيدة.', "forsa sa'eeda.", 'Nice to meet you.'],
        ['مش فاهم.', 'mesh faahem.', "I don't understand. (said by a man)"]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['واحد', 'waahed', 'one'],
        ['اتنين', 'etneen', 'two'],
        ['تلاتة', 'talaata', 'three'],
        ['أربعة', "arba'a", 'four'],
        ['خمسة', 'khamsa', 'five'],
        ['ستة', 'setta', 'six'],
        ['سبعة', "sab'a", 'seven'],
        ['تمانية', 'tamanya', 'eight'],
        ['تسعة', "tes'a", 'nine'],
        ['عشرة', "'ashara", 'ten'],
        ['مية', 'mayya', 'water'],
        ['أكل', 'akl', 'food'],
        ['لذيذ', 'lazeez', 'delicious'],
        ['النهارده', 'en-naharda', 'today'],
        ['بكرة', 'bokra', 'tomorrow'],
        ['عيش', "'eesh", 'bread'],
        ['شاي', 'shaay', 'tea'],
        ['قهوة', "'ahwa", 'coffee']
      ],
      phrases: [
        ['بكام ده؟', 'bekaam da?', 'How much is this?'],
        ['الحمام فين؟', 'el-hammaam feen?', 'Where is the toilet?'],
        ['أنا جعان.', "ana ga'aan.", "I'm hungry. (said by a man)"],
        ['مية لو سمحت.', 'mayya law samaht.', 'Water, please. (to a man)'],
        ['أشوفك بكرة!', 'ashoofak bokra!', 'See you tomorrow! (to a man)'],
        ['الأكل لذيذ!', 'el-akl lazeez!', 'The food is delicious!']
      ] }
  ],
  stories: [
    { title: 'أحمد جعان', en: 'Ahmed is hungry', lines: [
      ['أهلاً~hello|يا~(calling word)|أحمد~Ahmed|!', 'ahlan ya Ahmed!', 'Hello, Ahmed!'],
      ['أنا~I|جعان~hungry|.', "ana ga'aan.", "I'm hungry."],
      ['مية~water|وعيش~and bread|لو~if|سمحت~you allow (= please)|.', "mayya w-'eesh law samaht.", 'Water and bread, please.'],
      ['الأكل~the food|لذيذ~delicious|،|شكراً~thank you|!', 'el-akl lazeez, shukran!', 'The food is delicious, thank you!']
    ] }
  ],
  script: {
    title: 'Arabic script guide (Egyptian)',
    intro: [
      'Egyptian Arabic uses the Arabic alphabet, written <b>right to left</b>. Most letters join to the next one, and short vowels are usually <i>not written</i>.',
      'A few letters sound different in Egypt: <b>ج</b> is a hard "g", and in Cairo <b>ق</b> is usually a catch in the throat (a glottal stop).'
    ],
    sections: [
      { title: 'Basic letters', items: [
        ['ا', 'alif · a / aa'], ['ب', 'b'], ['ت', 't'], ['ج', 'g (in Egypt)'], ['ح', "h (breathy, from the throat)"], ['خ', 'kh'],
        ['د', 'd'], ['ر', 'r (rolled)'], ['س', 's'], ['ش', 'sh'], ['ع', "' (ʿayn, tight throat sound)"], ['ق', "' (glottal stop in Cairo)"],
        ['ك', 'k'], ['ل', 'l'], ['م', 'm'], ['ن', 'n'], ['ه', 'h'], ['و', 'w / oo'], ['ي', 'y / ee']
      ] }
    ]
  }
});
