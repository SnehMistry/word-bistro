/* Sudanese Arabic — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Right to left. Simple transliteration: ' = ʿayn, kh = throaty "ch" (as in Scottish "loch"), gh = gargled "r",
   doubled vowels = long sounds, doubled consonants = stressed (doubled) sounds. In Sudanese Arabic the letter ق is usually said as "g".
   Where the form changes, we use the form for speaking to (or said by) a man and say so in the English. */
WordBistro.addLanguage({
  code: 'apd', name: 'Sudanese Arabic', native: 'عربي سوداني', speech: 'ar-SD', dir: 'rtl', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['السلام عليكم', "as-salaamu 'alaykum", 'hello (lit. peace be upon you)'],
        ['مع السلامة', "ma'a s-salaama", 'goodbye'],
        ['شكراً', 'shukran', 'thank you'],
        ['لو سمحت', 'law samaht', 'please / excuse me (to a man)'],
        ['أيوه', 'aywa', 'yes'],
        ['لا', 'la', 'no'],
        ['معليش', "ma'alesh", 'sorry / never mind'],
        ['صباح الخير', 'sabaah al-kheir', 'good morning'],
        ['تصبح على خير', "tisbah 'ala kheir", 'good night (to a man)'],
        ['صاحب', 'saahib', 'friend (male)'],
        ['أنا', 'ana', 'I'],
        ['إنت', 'inta', 'you (to a man)'],
        ['إنتي', 'inti', 'you (to a woman)'],
        ['كويس', 'kwayyis', 'good / fine'],
        ['راجل', 'raajil', 'man'],
        ['مرة', 'mara', 'woman']
      ],
      phrases: [
        ['كيف حالك؟', 'kef haalak?', 'How are you? (to a man)'],
        ['كويس، الحمد لله.', 'kwayyis, al-hamdu lillah.', "I'm fine, thank God. (said by a man)"],
        ['اسمك منو؟', 'ismak minu?', 'What is your name? (lit. your name is who?)'],
        ['اسمي محمد.', 'ismi Mohamed.', 'My name is Mohamed.'],
        ['فرصة سعيدة.', "fursa sa'iida.", 'Nice to meet you. (lit. a happy chance)'],
        ['ما فاهم.', 'ma faahim.', "I don't understand. (said by a man)"]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['واحد', 'waahid', 'one'],
        ['اتنين', 'itneen', 'two'],
        ['تلاتة', 'talaata', 'three'],
        ['أربعة', "arba'a", 'four'],
        ['خمسة', 'khamsa', 'five'],
        ['ستة', 'sitta', 'six'],
        ['سبعة', "sab'a", 'seven'],
        ['تمانية', 'tamaanya', 'eight'],
        ['تسعة', "tis'a", 'nine'],
        ['عشرة', "'ashara", 'ten'],
        ['موية', 'moya', 'water'],
        ['أكل', 'akil', 'food'],
        ['سمح', 'samih', 'tasty / nice'],
        ['الليلة', 'al-leila', 'today (Sudanese usage; lit. the night)'],
        ['بكرة', 'bukra', 'tomorrow'],
        ['شاي', 'shaay', 'tea'],
        ['جبنة', 'jabana', 'coffee (traditional Sudanese)']
      ],
      phrases: [
        ['بكم؟', 'bi-kam?', 'How much is it?'],
        ['وين الحمام؟', 'wen al-hammaam?', 'Where is the toilet?'],
        ['أنا جعان.', "ana ja'aan.", "I'm hungry. (said by a man)"],
        ['موية لو سمحت.', 'moya law samaht.', 'Water, please. (to a man)'],
        ['أشوفك بكرة!', 'ashuufak bukra!', "See you tomorrow! (to a man)"],
        ['الأكل سمح!', 'al-akil samih!', "It's delicious! (lit. the food is nice)"]
      ] }
  ],
  stories: [
    { title: 'محمد جعان', en: 'Mohamed is hungry', lines: [
      ['السلام~peace|عليكم~upon you|!|اسمي~my name|محمد~Mohamed|.', "as-salaamu 'alaykum! ismi Mohamed.", 'Hello! My name is Mohamed.'],
      ['أنا~I|جعان~hungry|.', "ana ja'aan.", "I'm hungry."],
      ['موية~water|وأكل~and food|لو سمحت~please|.', 'moya w-akil law samaht.', 'Water and food, please.'],
      ['الأكل~the food|سمح~tasty|،|شكراً~thank you|!', 'al-akil samih, shukran!', 'The food is delicious, thank you!']
    ] }
  ],
  script: {
    title: 'Arabic script guide (Sudanese)',
    intro: [
      'Sudanese Arabic is written in the Arabic alphabet, <b>right to left</b>. Most letters join to the next one, and short vowels are usually <i>not written</i>.',
      'Spoken Sudanese often sounds different from the spelling: <b>ق</b> is usually said "g", and <b>ث</b> and <b>ذ</b> are often said "t/s" and "d/z".'
    ],
    sections: [
      { title: 'Basic letters', items: [
        ['ا', 'alif · a / aa'], ['ب', 'b'], ['ت', 't'], ['ج', 'j'], ['ح', 'h (breathy, from the throat)'], ['خ', 'kh'],
        ['د', 'd'], ['ر', 'r (rolled)'], ['س', 's'], ['ش', 'sh'], ['ع', "' (ʿayn, tight throat sound)"], ['غ', 'gh (gargled r)'], ['ق', 'q (said "g" in Sudan)'],
        ['ك', 'k'], ['ل', 'l'], ['م', 'm'], ['ن', 'n'], ['ه', 'h'], ['و', 'w / u'], ['ي', 'y / i']
      ] }
    ]
  }
});
