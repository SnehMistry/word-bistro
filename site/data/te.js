/* Telugu — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Simple romanisation without special symbols (aa = long a, ee = long i, oo = long u; long e/o are not marked).
   Polite forms (మీరు) are used for "you". */
WordBistro.addLanguage({
  code: 'te', name: 'Telugu', native: 'తెలుగు', speech: 'te-IN', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['నమస్కారం', 'namaskaaram', 'hello'],
        ['వెళ్ళొస్తాను', 'vellostaanu', "goodbye (lit. I'll go and come back)"],
        ['ధన్యవాదాలు', 'dhanyavaadaalu', 'thank you'],
        ['దయచేసి', 'dayachesi', 'please'],
        ['అవును', 'avunu', 'yes'],
        ['కాదు', 'kaadu', "no (it isn't)"],
        ['క్షమించండి', 'kshaminchandi', 'sorry / excuse me'],
        ['శుభోదయం', 'shubhodayam', 'good morning'],
        ['శుభ రాత్రి', 'shubha raatri', 'good night'],
        ['స్నేహితుడు', 'snehitudu', 'friend (male)'],
        ['నేను', 'nenu', 'I'],
        ['మీరు', 'meeru', 'you (polite)'],
        ['మంచి', 'manchi', 'good'],
        ['మగవాడు', 'magavaadu', 'man'],
        ['స్త్రీ', 'stree', 'woman'],
        ['అమ్మ', 'amma', 'mother'],
        ['నాన్న', 'naanna', 'father']
      ],
      phrases: [
        ['మీరు ఎలా ఉన్నారు?', 'meeru elaa unnaaru?', 'How are you?'],
        ['నేను బాగున్నాను, ధన్యవాదాలు.', 'nenu baagunnaanu, dhanyavaadaalu.', "I'm fine, thank you."],
        ['మీ పేరు ఏమిటి?', 'mee peru emiti?', 'What is your name?'],
        ['నా పేరు రవి.', 'naa peru Ravi.', 'My name is Ravi.'],
        ['మిమ్మల్ని కలవడం సంతోషం.', 'mimmalni kalavadam santosham.', 'Nice to meet you.'],
        ['నాకు అర్థం కాలేదు.', 'naaku artham kaaledu.', "I don't understand. (lit. I didn't understand)"]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ఒకటి', 'okati', 'one'],
        ['రెండు', 'rendu', 'two'],
        ['మూడు', 'moodu', 'three'],
        ['నాలుగు', 'naalugu', 'four'],
        ['ఐదు', 'aidu', 'five'],
        ['ఆరు', 'aaru', 'six'],
        ['ఏడు', 'edu', 'seven'],
        ['ఎనిమిది', 'enimidi', 'eight'],
        ['తొమ్మిది', 'tommidi', 'nine'],
        ['పది', 'padi', 'ten'],
        ['నీళ్ళు', 'neellu', 'water'],
        ['భోజనం', 'bhojanam', 'food / meal'],
        ['రుచిగా', 'ruchigaa', 'tasty / delicious'],
        ['ఈరోజు', 'eeroju', 'today'],
        ['రేపు', 'repu', 'tomorrow'],
        ['అన్నం', 'annam', 'cooked rice'],
        ['ఆకలి', 'aakali', 'hunger']
      ],
      phrases: [
        ['ఇది ఎంత?', 'idi enta?', 'How much is this?'],
        ['టాయిలెట్ ఎక్కడ ఉంది?', 'toilet ekkada undi?', 'Where is the toilet?'],
        ['నాకు ఆకలిగా ఉంది.', 'naaku aakaligaa undi.', "I'm hungry."],
        ['దయచేసి నీళ్ళు ఇవ్వండి.', 'dayachesi neellu ivvandi.', 'Water, please.'],
        ['రేపు కలుద్దాం!', 'repu kaluddaam!', "See you tomorrow! (lit. let's meet tomorrow)"],
        ['భోజనం చాలా రుచిగా ఉంది!', 'bhojanam chaalaa ruchigaa undi!', 'The food is very tasty!']
      ] }
  ],
  stories: [
    { title: 'రవికి ఆకలి', en: 'Ravi is hungry', lines: [
      ['నమస్కారం~hello|,|నా~my|పేరు~name|రవి~Ravi|.', 'namaskaaram, naa peru Ravi.', 'Hello, my name is Ravi.'],
      ['నాకు~to me|ఆకలిగా~hungry|ఉంది~is|.', 'naaku aakaligaa undi.', "I'm hungry."],
      ['దయచేసి~please|నీళ్ళు~water|ఇవ్వండి~give|.', 'dayachesi neellu ivvandi.', 'Water, please.'],
      ['భోజనం~the food|రుచిగా~tasty|ఉంది~is|,|ధన్యవాదాలు~thank you|!', 'bhojanam ruchigaa undi, dhanyavaadaalu!', 'The food is tasty, thank you!']
    ] }
  ],
  script: {
    title: 'Telugu script guide',
    intro: [
      'Telugu has its own rounded script, read <b>left to right</b>. Many letters have a small tick or "cap" on top.',
      'Each consonant carries a built-in <i>a</i> sound; vowel marks attached to it change the vowel (క ka, కా kaa, కి ki, కు ku). Most Telugu words end in a vowel.'
    ],
    sections: [
      { title: 'Vowels', items: [
        ['అ', 'a'], ['ఆ', 'aa'], ['ఇ', 'i'], ['ఈ', 'ee'], ['ఉ', 'u'], ['ఊ', 'oo'], ['ఎ', 'e (short)'], ['ఏ', 'e (long)'], ['ఐ', 'ai'], ['ఒ', 'o (short)'], ['ఓ', 'o (long)'], ['ఔ', 'au']
      ] },
      { title: 'Basic consonants', items: [
        ['క', 'ka'], ['గ', 'ga'], ['చ', 'cha'], ['జ', 'ja'], ['ట', 'ta (tongue curled back)'], ['డ', 'da (tongue curled back)'],
        ['త', 'ta (soft, tongue on teeth)'], ['ద', 'da (soft, tongue on teeth)'], ['న', 'na'], ['ప', 'pa'], ['బ', 'ba'], ['మ', 'ma'],
        ['య', 'ya'], ['ర', 'ra'], ['ల', 'la'], ['వ', 'va'], ['స', 'sa'], ['హ', 'ha']
      ] }
    ]
  }
});
