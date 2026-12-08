/* Kannada — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Simple romanisation without special symbols (aa = long a, ee = long i, oo = long u).
   Short and long e/o are both written e and o. Polite forms (ನೀವು) are used for "you". */
WordBistro.addLanguage({
  code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', speech: 'kn-IN', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['ನಮಸ್ಕಾರ', 'namaskaara', 'hello'],
        ['ಹೋಗಿ ಬನ್ನಿ', 'hogi banni', 'goodbye (lit. go and come back)'],
        ['ಧನ್ಯವಾದ', 'dhanyavaada', 'thank you'],
        ['ದಯವಿಟ್ಟು', 'dayavittu', 'please'],
        ['ಹೌದು', 'haudu', 'yes'],
        ['ಇಲ್ಲ', 'illa', 'no'],
        ['ಕ್ಷಮಿಸಿ', 'kshamisi', 'sorry / excuse me'],
        ['ಶುಭೋದಯ', 'shubhodaya', 'good morning'],
        ['ಶುಭ ರಾತ್ರಿ', 'shubha raatri', 'good night'],
        ['ಸ್ನೇಹಿತ', 'snehita', 'friend'],
        ['ನಾನು', 'naanu', 'I'],
        ['ನೀವು', 'neevu', 'you (polite)'],
        ['ಒಳ್ಳೆಯ', 'olleya', 'good'],
        ['ಗಂಡಸು', 'gandasu', 'man'],
        ['ಹೆಂಗಸು', 'hengasu', 'woman']
      ],
      phrases: [
        ['ನೀವು ಹೇಗಿದ್ದೀರಿ?', 'neevu hegiddeeri?', 'How are you?'],
        ['ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ, ಧನ್ಯವಾದ.', 'naanu chennaagiddene, dhanyavaada.', "I'm fine, thank you."],
        ['ನಿಮ್ಮ ಹೆಸರು ಏನು?', 'nimma hesaru enu?', 'What is your name?'],
        ['ನನ್ನ ಹೆಸರು ರಾಜು.', 'nanna hesaru Raaju.', 'My name is Raju.'],
        ['ನಿಮ್ಮನ್ನು ಭೇಟಿಯಾಗಿ ಸಂತೋಷವಾಯಿತು.', 'nimmannu bhetiyaagi santoshavaayitu.', 'Nice to meet you.'],
        ['ನನಗೆ ಅರ್ಥವಾಗುವುದಿಲ್ಲ.', 'nanage arthavaaguvudilla.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ಒಂದು', 'ondu', 'one'],
        ['ಎರಡು', 'eradu', 'two'],
        ['ಮೂರು', 'mooru', 'three'],
        ['ನಾಲ್ಕು', 'naalku', 'four'],
        ['ಐದು', 'aidu', 'five'],
        ['ಆರು', 'aaru', 'six'],
        ['ಏಳು', 'elu', 'seven'],
        ['ಎಂಟು', 'entu', 'eight'],
        ['ಒಂಬತ್ತು', 'ombattu', 'nine'],
        ['ಹತ್ತು', 'hattu', 'ten'],
        ['ನೀರು', 'neeru', 'water'],
        ['ಊಟ', 'oota', 'food / meal'],
        ['ರುಚಿಯಾದ', 'ruchiyaada', 'delicious'],
        ['ಇಂದು', 'indu', 'today'],
        ['ನಾಳೆ', 'naale', 'tomorrow'],
        ['ಕಾಫಿ', 'kaafi', 'coffee']
      ],
      phrases: [
        ['ಇದು ಎಷ್ಟು?', 'idu eshtu?', 'How much is this?'],
        ['ಶೌಚಾಲಯ ಎಲ್ಲಿದೆ?', 'shauchaalaya ellide?', 'Where is the toilet?'],
        ['ನನಗೆ ಹಸಿವಾಗಿದೆ.', 'nanage hasivaagide.', "I'm hungry."],
        ['ದಯವಿಟ್ಟು ನೀರು ಕೊಡಿ.', 'dayavittu neeru kodi.', 'Water, please.'],
        ['ನಾಳೆ ಸಿಗೋಣ!', 'naale sigona!', 'See you tomorrow!'],
        ['ಊಟ ತುಂಬಾ ರುಚಿಯಾಗಿದೆ!', 'oota tumbaa ruchiyaagide!', 'The food is very delicious!']
      ] }
  ],
  stories: [
    { title: 'ರಾಜುಗೆ ಹಸಿವಾಗಿದೆ', en: 'Raju is hungry', lines: [
      ['ನಮಸ್ಕಾರ~hello|,|ನಾನು~I|ರಾಜು~Raju|.', 'namaskaara, naanu Raaju.', "Hello, I'm Raju."],
      ['ನನಗೆ~to me|ಹಸಿವಾಗಿದೆ~hunger has come|.', 'nanage hasivaagide.', "I'm hungry."],
      ['ದಯವಿಟ್ಟು~please|ನೀರು~water|ಕೊಡಿ~give|.', 'dayavittu neeru kodi.', 'Water, please.'],
      ['ಊಟ~the food|ರುಚಿಯಾಗಿದೆ~is delicious|,|ಧನ್ಯವಾದ~thank you|!', 'oota ruchiyaagide, dhanyavaada!', 'The food is delicious, thank you!']
    ] }
  ],
  script: {
    title: 'Kannada script guide',
    intro: [
      'Kannada has its own rounded script, read left to right. It is very close to the Telugu script.',
      'Each consonant carries a built-in <i>a</i> sound; small marks attached to it change the vowel (ಕ ka, ಕಾ kaa, ಕಿ ki, ಕೀ kee).'
    ],
    sections: [
      { title: 'Vowels', items: [
        ['ಅ', 'a'], ['ಆ', 'aa'], ['ಇ', 'i'], ['ಈ', 'ee'], ['ಉ', 'u'], ['ಊ', 'oo'],
        ['ಎ', 'e (short)'], ['ಏ', 'e (long)'], ['ಐ', 'ai'], ['ಒ', 'o (short)'], ['ಓ', 'o (long)'], ['ಔ', 'au']
      ] },
      { title: 'Basic consonants', items: [
        ['ಕ', 'ka'], ['ಖ', 'kha'], ['ಗ', 'ga'], ['ಚ', 'cha'], ['ಜ', 'ja'], ['ಟ', 'ta (tongue curled back)'], ['ಡ', 'da (tongue curled back)'],
        ['ತ', 'ta (soft, tongue on teeth)'], ['ದ', 'da (soft, tongue on teeth)'], ['ನ', 'na'], ['ಪ', 'pa'], ['ಬ', 'ba'], ['ಮ', 'ma'],
        ['ಯ', 'ya'], ['ರ', 'ra'], ['ಲ', 'la'], ['ವ', 'va'], ['ಸ', 'sa'], ['ಹ', 'ha'], ['ಳ', 'la (tongue curled back)']
      ] }
    ]
  }
});
