/* Iraqi Arabic (Baghdadi colloquial) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Right to left. Simple transliteration: ' = ʿayn or glottal stop (hamza), aa / ee / oo = long vowels,
   kh = throaty h, gh = gargled r, th = as in "think", dh = as in "this", ch = as in "church" (written چ), doubled consonants = stressed (doubled) sounds.
   Where the form changes, we use the form for speaking to (or said by) a man and say so in the English. */
WordBistro.addLanguage({
  code: 'acm', name: 'Iraqi Arabic', native: 'عراقي', speech: 'ar-IQ', dir: 'rtl', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['مرحبا', 'marhaba', 'hello'],
        ['السلام عليكم', "is-salaamu 'alaykum", 'peace be upon you (greeting)'],
        ['مع السلامة', "ma'a s-salaama", 'goodbye'],
        ['شكراً', 'shukran', 'thank you'],
        ['من فضلك', 'min fadhlak', 'please (to a man)'],
        ['إي', 'ee', 'yes'],
        ['لا', 'la', 'no'],
        ['آسف', "aasif", 'sorry (said by a man)'],
        ['صباح الخير', 'sabaah il-khayr', 'good morning'],
        ['تصبح على خير', "tisbah 'ala khayr", 'good night (to a man)'],
        ['صديق', 'sadeeq', 'friend'],
        ['آني', 'aani', 'I'],
        ['إنتَ', 'inta', 'you (to a man)'],
        ['إنتي', 'inti', 'you (to a woman)'],
        ['زين', 'zeen', 'good / well'],
        ['رجّال', 'rijjaal', 'man'],
        ['مرة', 'mara', 'woman']
      ],
      phrases: [
        ['شلونك؟', 'shloonak?', 'How are you? (to a man)'],
        ['زين، الحمد لله.', 'zeen, il-hamdu lillaah.', "I'm fine, thank God."],
        ['شنو اسمك؟', 'shinu ismak?', 'What is your name? (to a man)'],
        ['اسمي علي.', "ismi 'Ali.", 'My name is Ali.'],
        ['تشرّفنا.', 'tsharrafna.', 'Nice to meet you.'],
        ['ما فهمت.', 'ma fhamit.', "I don't understand. (lit. I didn't understand)"]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['واحد', 'waahid', 'one'],
        ['ثنين', 'thneen', 'two'],
        ['ثلاثة', 'thlaatha', 'three'],
        ['أربعة', "arba'a", 'four'],
        ['خمسة', 'khamsa', 'five'],
        ['ستة', 'sitta', 'six'],
        ['سبعة', "sab'a", 'seven'],
        ['ثمانية', 'thmaanya', 'eight'],
        ['تسعة', "tis'a", 'nine'],
        ['عشرة', "'ashra", 'ten'],
        ['ماي', 'maay', 'water'],
        ['أكل', 'akil', 'food'],
        ['طيّب', 'tayyib', 'delicious / tasty'],
        ['اليوم', 'il-yoom', 'today'],
        ['باچر', 'baachir', 'tomorrow'],
        ['خبز', 'khubuz', 'bread'],
        ['چاي', 'chaay', 'tea']
      ],
      phrases: [
        ['بيش هذا؟', 'beesh haadha?', 'How much is this?'],
        ['وين الحمّام؟', 'ween il-hammaam?', 'Where is the toilet?'],
        ['آني جوعان.', "aani joo'aan.", "I'm hungry. (said by a man)"],
        ['انطيني ماي، من فضلك.', 'inteeni maay, min fadhlak.', 'Water, please. (lit. give me water, please; to a man)'],
        ['أشوفك باچر!', 'ashoofak baachir!', 'See you tomorrow! (to a man)'],
        ['كلّش طيّب!', 'kullish tayyib!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'علي جوعان', en: 'Ali is hungry', lines: [
      ['مرحبا~hello|!|اسمي~my name|علي~Ali|.', "marhaba! ismi 'Ali.", 'Hello! My name is Ali.'],
      ['آني~I|جوعان~hungry|.', "aani joo'aan.", "I'm hungry."],
      ['انطيني~give me|ماي~water|وخبز~and bread|،|من~from|فضلك~your kindness (= please)|.', 'inteeni maay w-khubuz, min fadhlak.', 'Water and bread, please.'],
      ['الأكل~the food|كلّش~very|طيّب~tasty|،|شكراً~thank you|!', 'il-akil kullish tayyib, shukran!', 'The food is delicious, thank you!']
    ] }
  ],
  script: {
    title: 'Arabic script guide (Iraqi)',
    intro: [
      'Iraqi Arabic uses the Arabic alphabet, written <b>right to left</b>. Most letters join to the next one, and short vowels are usually <i>not written</i>.',
      'Iraqis also use two extra letters from Persian for everyday sounds: <b>چ</b> (ch, as in <i>چاي</i> chaay, tea) and <b>گ</b> (g). Iraqi Arabic keeps the "th" sounds <b>ث</b> and <b>ذ</b>.'
    ],
    sections: [
      { title: 'Basic letters', items: [
        ['ا', 'alif · a / aa'], ['ب', 'b'], ['ت', 't'], ['ث', 'th (as in "think")'], ['ج', 'j'], ['ح', 'h (breathy, from the throat)'], ['خ', 'kh'],
        ['د', 'd'], ['ذ', 'dh (as in "this")'], ['ر', 'r (rolled)'], ['س', 's'], ['ش', 'sh'], ['ع', "' (ʿayn, tight throat sound)"],
        ['ك', 'k'], ['ل', 'l'], ['م', 'm'], ['ن', 'n'], ['ه', 'h'], ['و', 'w / oo / o'], ['ي', 'y / ee / i']
      ] },
      { title: 'Extra Iraqi letters', items: [['چ', 'ch (as in "church")'], ['گ', 'g (as in "go")']] }
    ]
  }
});
