/* Punjabi (Gurmukhi) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', speech: 'pa-IN', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ', 'sat sri akaal', 'hello'],
        ['ਅਲਵਿਦਾ', 'alvida', 'goodbye'],
        ['ਧੰਨਵਾਦ', 'dhannvaad', 'thank you'],
        ['ਕਿਰਪਾ ਕਰਕੇ', 'kirpa karke', 'please'],
        ['ਹਾਂ', 'haan', 'yes'],
        ['ਨਹੀਂ', 'nahin', 'no / not'],
        ['ਮਾਫ਼ ਕਰਨਾ', 'maaf karna', 'sorry / excuse me'],
        ['ਸ਼ੁਭ ਸਵੇਰ', 'shubh saver', 'good morning'],
        ['ਸ਼ੁਭ ਰਾਤ', 'shubh raat', 'good night'],
        ['ਦੋਸਤ', 'dost', 'friend'],
        ['ਮੈਂ', 'main', 'I'],
        ['ਤੁਸੀਂ', 'tusin', 'you (polite)'],
        ['ਚੰਗਾ', 'changa', 'good'],
        ['ਆਦਮੀ', 'aadmi', 'man'],
        ['ਔਰਤ', 'aurat', 'woman']
      ],
      phrases: [
        ['ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ?', 'tusin kiven ho?', 'How are you?'],
        ['ਮੈਂ ਠੀਕ ਹਾਂ, ਧੰਨਵਾਦ।', 'main theek haan, dhannvaad.', "I'm fine, thank you."],
        ['ਤੁਹਾਡਾ ਨਾਮ ਕੀ ਹੈ?', 'tuhada naam ki hai?', 'What is your name?'],
        ['ਮੇਰਾ ਨਾਮ ਹਰਪ੍ਰੀਤ ਹੈ।', 'mera naam Harpreet hai.', 'My name is Harpreet.'],
        ['ਤੁਹਾਨੂੰ ਮਿਲ ਕੇ ਖੁਸ਼ੀ ਹੋਈ।', 'tuhanu mil ke khushi hoi.', 'Nice to meet you.'],
        ['ਮੈਨੂੰ ਸਮਝ ਨਹੀਂ ਆਈ।', 'mainu samajh nahin aayi.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ਇੱਕ', 'ikk', 'one'],
        ['ਦੋ', 'do', 'two'],
        ['ਤਿੰਨ', 'tinn', 'three'],
        ['ਚਾਰ', 'chaar', 'four'],
        ['ਪੰਜ', 'panj', 'five'],
        ['ਛੇ', 'chhe', 'six'],
        ['ਸੱਤ', 'satt', 'seven'],
        ['ਅੱਠ', 'atth', 'eight'],
        ['ਨੌਂ', 'naun', 'nine'],
        ['ਦਸ', 'das', 'ten'],
        ['ਪਾਣੀ', 'paani', 'water'],
        ['ਖਾਣਾ', 'khaana', 'food'],
        ['ਸੁਆਦੀ', 'suaadi', 'delicious'],
        ['ਅੱਜ', 'ajj', 'today'],
        ['ਕੱਲ੍ਹ', 'kall', 'tomorrow (also: yesterday)']
      ],
      phrases: [
        ['ਇਹ ਕਿੰਨੇ ਦਾ ਹੈ?', 'ih kinne da hai?', 'How much is it?'],
        ['ਟਾਇਲਟ ਕਿੱਥੇ ਹੈ?', 'toilet kitthe hai?', 'Where is the toilet?'],
        ['ਮੈਨੂੰ ਭੁੱਖ ਲੱਗੀ ਹੈ।', 'mainu bhukkh laggi hai.', "I'm hungry."],
        ['ਕਿਰਪਾ ਕਰਕੇ ਪਾਣੀ ਦਿਓ।', 'kirpa karke paani dio.', 'Water, please.'],
        ['ਕੱਲ੍ਹ ਮਿਲਾਂਗੇ!', 'kall milaange!', 'See you tomorrow!'],
        ['ਬਹੁਤ ਸੁਆਦੀ ਹੈ!', 'bahut suaadi hai!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'ਹਰਪ੍ਰੀਤ ਨੂੰ ਭੁੱਖ ਲੱਗੀ ਹੈ', en: 'Harpreet is hungry', lines: [
      ['ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ~hello|!|ਮੇਰਾ~my|ਨਾਮ~name|ਹਰਪ੍ਰੀਤ~Harpreet|ਹੈ~is|।', 'Sat sri akaal! Mera naam Harpreet hai.', 'Hello! My name is Harpreet.'],
      ['ਮੈਨੂੰ~to me|ਭੁੱਖ~hunger|ਲੱਗੀ ਹੈ~is felt|।', 'Mainu bhukkh laggi hai.', "I'm hungry."],
      ['ਕਿਰਪਾ ਕਰਕੇ~please|ਪਾਣੀ~water|ਦਿਓ~give|।', 'Kirpa karke paani dio.', 'Water, please.'],
      ['ਖਾਣਾ~the food|ਬਹੁਤ~very|ਸੁਆਦੀ~delicious|ਹੈ~is|!|ਧੰਨਵਾਦ~thank you|!', 'Khaana bahut suaadi hai! Dhannvaad!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Gurmukhi script guide',
    intro: [
      'Punjabi in India is written in <b>Gurmukhi</b>, left to right. Letters hang from a line across the top.',
      'Every consonant already contains a short "a" sound: ਕ is <i>ka</i>. Other vowels are small marks added to the letter: ਕਾ <i>kaa</i>, ਕਿ <i>ki</i>. A small ੱ (<i>addak</i>) doubles the next consonant: ਸੱਤ <i>satt</i>.'
    ],
    sections: [
      { title: 'Consonants', items: [['ਕ', 'ka'], ['ਖ', 'kha'], ['ਗ', 'ga'], ['ਚ', 'cha'], ['ਛ', 'chha'], ['ਜ', 'ja'], ['ਟ', 'ta (hard)'], ['ਡ', 'da (hard)'], ['ਤ', 'ta (soft)'], ['ਦ', 'da (soft)'], ['ਨ', 'na'], ['ਪ', 'pa'], ['ਬ', 'ba'], ['ਭ', 'bha'], ['ਮ', 'ma'], ['ਰ', 'ra'], ['ਲ', 'la'], ['ਵ', 'va'], ['ਸ', 'sa'], ['ਹ', 'ha']] },
      { title: 'Vowel marks on ਕ', items: [['ਕ', 'ka'], ['ਕਾ', 'kaa'], ['ਕਿ', 'ki'], ['ਕੀ', 'kee'], ['ਕੁ', 'ku'], ['ਕੂ', 'koo'], ['ਕੇ', 'ke'], ['ਕੈ', 'kai'], ['ਕੋ', 'ko'], ['ਕੌ', 'kau']] }
    ]
  }
});
