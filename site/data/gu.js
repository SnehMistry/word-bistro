/* Gujarati — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Simple romanisation without special symbols (aa = long a, ee = long i, oo = long u).
   A light nasal at the end of words (ું) is not written in the romanisation (હું = hu).
   Polite forms (તમે) are used for "you". */
WordBistro.addLanguage({
  code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', speech: 'gu-IN', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['નમસ્તે', 'namaste', 'hello'],
        ['આવજો', 'aavjo', 'goodbye (lit. come again)'],
        ['આભાર', 'aabhaar', 'thank you'],
        ['કૃપા કરીને', 'krupa karine', 'please'],
        ['હા', 'haa', 'yes'],
        ['ના', 'naa', 'no'],
        ['માફ કરજો', 'maaf karjo', 'sorry / excuse me'],
        ['સુપ્રભાત', 'suprabhaat', 'good morning'],
        ['શુભ રાત્રિ', 'shubh raatri', 'good night'],
        ['મિત્ર', 'mitra', 'friend'],
        ['હું', 'hu', 'I'],
        ['તમે', 'tame', 'you (polite)'],
        ['સારું', 'saaru', 'good'],
        ['માણસ', 'maanas', 'man / person'],
        ['સ્ત્રી', 'stree', 'woman']
      ],
      phrases: [
        ['તમે કેમ છો?', 'tame kem chho?', 'How are you?'],
        ['હું મજામાં છું, આભાર.', 'hu majaamaa chhu, aabhaar.', "I'm fine, thank you."],
        ['તમારું નામ શું છે?', 'tamaaru naam shu chhe?', 'What is your name?'],
        ['મારું નામ રાહુલ છે.', 'maaru naam Raahul chhe.', 'My name is Rahul.'],
        ['તમને મળીને આનંદ થયો.', 'tamne maline aanand thayo.', 'Nice to meet you.'],
        ['મને સમજાતું નથી.', 'mane samjaatu nathi.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['એક', 'ek', 'one'],
        ['બે', 'be', 'two'],
        ['ત્રણ', 'tran', 'three'],
        ['ચાર', 'chaar', 'four'],
        ['પાંચ', 'paanch', 'five'],
        ['છ', 'chha', 'six'],
        ['સાત', 'saat', 'seven'],
        ['આઠ', 'aath', 'eight'],
        ['નવ', 'nav', 'nine'],
        ['દસ', 'das', 'ten'],
        ['પાણી', 'paanee', 'water'],
        ['ખાવાનું', 'khaavaanu', 'food'],
        ['સ્વાદિષ્ટ', 'svaadisht', 'delicious'],
        ['આજે', 'aaje', 'today'],
        ['આવતીકાલે', 'aavteekaale', 'tomorrow'],
        ['ચા', 'chaa', 'tea']
      ],
      phrases: [
        ['આ કેટલાનું છે?', 'aa ketlaanu chhe?', 'How much is this?'],
        ['શૌચાલય ક્યાં છે?', 'shauchaalay kyaa chhe?', 'Where is the toilet?'],
        ['મને ભૂખ લાગી છે.', 'mane bhookh laagee chhe.', "I'm hungry."],
        ['કૃપા કરીને પાણી આપો.', 'krupa karine paanee aapo.', 'Water, please.'],
        ['કાલે મળીએ!', 'kaale maliye!', 'See you tomorrow!'],
        ['ખાવાનું સ્વાદિષ્ટ છે!', 'khaavaanu svaadisht chhe!', 'The food is delicious!']
      ] }
  ],
  stories: [
    { title: 'રાહુલને ભૂખ લાગી', en: 'Rahul is hungry', lines: [
      ['નમસ્તે~hello|,|હું~I|રાહુલ~Rahul|છું~am|.', 'namaste, hu Raahul chhu.', "Hello, I'm Rahul."],
      ['મને~to me|ભૂખ~hunger|લાગી~has come|છે~is|.', 'mane bhookh laagee chhe.', "I'm hungry."],
      ['કૃપા~kindness|કરીને~doing (= please)|પાણી~water|આપો~give|.', 'krupa karine paanee aapo.', 'Water, please.'],
      ['ખાવાનું~the food|સ્વાદિષ્ટ~delicious|છે~is|,|આભાર~thank you|!', 'khaavaanu svaadisht chhe, aabhaar!', 'The food is delicious, thank you!']
    ] }
  ],
  script: {
    title: 'Gujarati script guide',
    intro: [
      'Gujarati has its own script, closely related to Devanagari but <b>without the line along the top</b>. It is read left to right.',
      'Each consonant carries a built-in <i>a</i> sound; small marks around it change the vowel (ક ka, કા kaa, કિ ki, કી kee).'
    ],
    sections: [
      { title: 'Vowels', items: [
        ['અ', 'a'], ['આ', 'aa'], ['ઇ', 'i'], ['ઈ', 'ee'], ['ઉ', 'u'], ['ઊ', 'oo'], ['એ', 'e'], ['ઐ', 'ai'], ['ઓ', 'o'], ['ઔ', 'au']
      ] },
      { title: 'Basic consonants', items: [
        ['ક', 'ka'], ['ખ', 'kha'], ['ગ', 'ga'], ['ચ', 'cha'], ['જ', 'ja'], ['ટ', 'ta (tongue curled back)'], ['ડ', 'da (tongue curled back)'],
        ['ત', 'ta (soft, tongue on teeth)'], ['દ', 'da (soft, tongue on teeth)'], ['ન', 'na'], ['પ', 'pa'], ['બ', 'ba'], ['મ', 'ma'],
        ['ય', 'ya'], ['ર', 'ra'], ['લ', 'la'], ['વ', 'va'], ['સ', 'sa'], ['હ', 'ha'], ['ળ', 'la (tongue curled back)']
      ] }
    ]
  }
});
