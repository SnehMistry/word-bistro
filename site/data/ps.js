/* Pashto — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Romanisation: simple learner-friendly transliteration; ښ is written "kh" (Kabul/eastern "x", Kandahar "sh"). */
WordBistro.addLanguage({
  code: 'ps', name: 'Pashto', native: 'پښتو', speech: 'ps-AF', dir: 'rtl', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['سلام', 'salaam', 'hello'],
        ['د خدای په امان', 'da khuday pa amaan', 'goodbye (lit. in the care of God)'],
        ['مننه', 'manana', 'thank you'],
        ['مهرباني وکړئ', 'mehrabaani wakrai', 'please'],
        ['هو', 'ho', 'yes'],
        ['نه', 'na', 'no'],
        ['بښنه غواړم', 'bakhana ghwaaram', 'sorry (lit. I ask forgiveness)'],
        ['سهار مو پخیر', 'sahaar mo pakhair', 'good morning'],
        ['شپه مو پخیر', 'shpa mo pakhair', 'good night'],
        ['ملګری', 'malgaray', 'friend'],
        ['زه', 'za', 'I'],
        ['ته', 'ta', 'you (informal)'],
        ['تاسو', 'taaso', 'you (polite / plural)'],
        ['ښه', 'kha', 'good'],
        ['سړی', 'saray', 'man'],
        ['ښځه', 'khaza', 'woman']
      ],
      phrases: [
        ['ستاسو حال څنګه دی؟', 'staaso haal tsanga day?', 'How are you? (lit. how is your condition?)'],
        ['زه ښه یم، مننه.', 'za kha yam, manana.', "I'm fine, thank you."],
        ['ستاسو نوم څه دی؟', 'staaso noom tsa day?', 'What is your name?'],
        ['زما نوم احمد دی.', 'zmaa noom Ahmad day.', 'My name is Ahmad.'],
        ['ستړي مه شئ!', 'staray ma shai!', 'May you not be tired! (common greeting)'],
        ['زه نه پوهېږم.', 'za na pohegam.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['یو', 'yaw', 'one'],
        ['دوه', 'dwa', 'two'],
        ['درې', 'dre', 'three'],
        ['څلور', 'tsalor', 'four'],
        ['پنځه', 'pinza', 'five'],
        ['شپږ', 'shpag', 'six'],
        ['اووه', 'owa', 'seven'],
        ['اته', 'ata', 'eight'],
        ['نهه', 'naha', 'nine'],
        ['لس', 'las', 'ten'],
        ['اوبه', 'oba', 'water'],
        ['خواړه', 'khwaara', 'food'],
        ['ډوډۍ', 'dodai', 'bread / meal'],
        ['خوندور', 'khwandawar', 'delicious'],
        ['چای', 'chaay', 'tea'],
        ['نن', 'nan', 'today'],
        ['سبا', 'sabaa', 'tomorrow']
      ],
      phrases: [
        ['دا په څو دی؟', 'daa pa tso day?', 'How much is it?'],
        ['تشناب چېرته دی؟', 'tashnaab cherta day?', 'Where is the toilet?'],
        ['زه وږی یم.', 'za wagay yam.', "I'm hungry. (man speaking)"],
        ['مهرباني وکړئ، اوبه راکړئ.', 'mehrabaani wakrai, oba raakrai.', 'Water, please. (lit. please give me water)'],
        ['سبا به سره ووینو!', 'sabaa ba sara wowino!', 'See you tomorrow!'],
        ['ډېر خوندور دی!', 'der khwandawar day!', "It's delicious! (lit. it's very tasty)"]
      ] }
  ],
  stories: [
    { title: 'احمد وږی دی', en: 'Ahmad is hungry', lines: [
      ['سلام~hello|!|زما~my|نوم~name|احمد~Ahmad|دی~is|.', 'Salaam! Zmaa noom Ahmad day.', 'Hello! My name is Ahmad.'],
      ['زه~I|وږی~hungry|یم~am|.', 'Za wagay yam.', "I'm hungry."],
      ['مهرباني وکړئ~please|،|اوبه~water|راکړئ~give me|.', 'Mehrabaani wakrai, oba raakrai.', 'Please give me water.'],
      ['خواړه~the food|ډېر~very|خوندور~delicious|دي~are|!|مننه~thank you|!', 'Khwaara der khwandawar di! Manana!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Pashto script guide',
    intro: [
      'Pashto is written in the <b>Arabic script</b> from <b>right to left</b>, with extra letters for sounds that Arabic and Persian do not have. Most letters join to the next one, so their shape changes a little inside a word.',
      'Short vowels are usually not written. Long vowels use ا (aa), و (o / oo / w) and ی (i / y); Pashto also has ې (e) and ۍ (ai) at the end of words.'
    ],
    sections: [
      { title: 'Common letters', items: [['ا', 'a / aa'], ['ب', 'b'], ['پ', 'p'], ['ت', 't'], ['ج', 'j'], ['چ', 'ch'], ['خ', 'kh'], ['د', 'd'], ['ر', 'r'], ['ز', 'z'], ['س', 's'], ['ش', 'sh'], ['ل', 'l'], ['م', 'm'], ['ن', 'n'], ['و', 'w / o / oo'], ['ه', 'h / a'], ['ی', 'y / i']] },
      { title: 'Pashto-specific letters', items: [['ټ', 'ṭ (t with the tongue curled back)'], ['ډ', 'ḍ (d with the tongue curled back, as in ډوډۍ dodai)'], ['ړ', 'ṛ (flapped r, as in خواړه khwaara)'], ['ڼ', 'ṇ (n with the tongue curled back)'], ['ښ', 'kh / x / sh, by dialect (as in ښه kha)'], ['ږ', 'g / zh, by dialect (as in شپږ shpag)'], ['ځ', 'dz / z (as in پنځه pinza)'], ['څ', 'ts / s (as in څلور tsalor)'], ['ګ', 'g (as in ملګری malgaray)'], ['ې', 'e (as in درې dre)'], ['ۍ', 'ai at the end of a word']] }
    ]
  }
});
