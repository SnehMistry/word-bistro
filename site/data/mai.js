/* Maithili — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'mai', name: 'Maithili', native: 'मैथिली', speech: 'hi-IN', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['प्रणाम', 'pranaam', 'hello (respectful greeting)'],
        ['धन्यवाद', 'dhanyavaad', 'thank you'],
        ['कृपया', 'kripaya', 'please'],
        ['हँ', 'haan', 'yes'],
        ['नहि', 'nahi', 'no / not'],
        ['माफ करू', 'maaph karu', 'sorry / excuse me'],
        ['शुभ प्रभात', 'shubh prabhaat', 'good morning'],
        ['शुभ रात्रि', 'shubh raatri', 'good night'],
        ['मित्र', 'mitra', 'friend'],
        ['हम', 'ham', 'I'],
        ['अहाँ', 'ahaan', 'you (polite)'],
        ['नीक', 'neek', 'good'],
        ['पुरुष', 'purush', 'man'],
        ['स्त्री', 'stree', 'woman']
      ],
      phrases: [
        ['अहाँ केहन छी?', 'ahaan kehan chhi?', 'How are you?'],
        ['हम ठीक छी, धन्यवाद।', 'ham theek chhi, dhanyavaad.', "I'm fine, thank you."],
        ['अहाँक नाम की अछि?', 'ahaank naam ki achhi?', 'What is your name?'],
        ['हमर नाम राम अछि।', 'hamar naam Ram achhi.', 'My name is Ram.'],
        ['अहाँ सँ भेंट कऽ नीक लागल।', 'ahaan san bhent ka neek laagal.', 'Nice to meet you.']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['एक', 'ek', 'one'],
        ['दू', 'du', 'two'],
        ['तीन', 'teen', 'three'],
        ['चारि', 'chaari', 'four'],
        ['पाँच', 'paanch', 'five'],
        ['छह', 'chhah', 'six'],
        ['सात', 'saat', 'seven'],
        ['आठ', 'aath', 'eight'],
        ['नौ', 'nau', 'nine'],
        ['दस', 'das', 'ten'],
        ['पानि', 'paani', 'water'],
        ['भोजन', 'bhojan', 'food / meal'],
        ['स्वादिष्ट', 'svaadisht', 'delicious / tasty'],
        ['भात', 'bhaat', 'cooked rice'],
        ['आइ', 'aai', 'today'],
        ['काल्हि', 'kaalhi', 'tomorrow (also: yesterday)']
      ],
      phrases: [
        ['एकर दाम कतेक अछि?', 'ekar daam katek achhi?', 'How much is it? (lit. what is its price?)'],
        ['शौचालय कतय अछि?', 'shauchaalay katay achhi?', 'Where is the toilet?'],
        ['हमरा भूख लागल अछि।', 'hamra bhookh laagal achhi.', "I'm hungry."],
        ['कृपया पानि दिअ।', 'kripaya paani dia.', 'Water, please.'],
        ['काल्हि भेंट होयत!', 'kaalhi bhent hoyat!', 'See you tomorrow!'],
        ['बहुत स्वादिष्ट अछि!', 'bahut svaadisht achhi!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'रामकेँ भूख लागल अछि', en: 'Ram is hungry', lines: [
      ['प्रणाम~hello|!|हमर~my|नाम~name|राम~Ram|अछि~is|।', 'Pranaam! Hamar naam Ram achhi.', 'Hello! My name is Ram.'],
      ['हमरा~to me|भूख~hunger|लागल~felt|अछि~is|।', 'Hamra bhookh laagal achhi.', "I'm hungry."],
      ['कृपया~please|पानि~water|दिअ~give|।', 'Kripaya paani dia.', 'Water, please.'],
      ['भोजन~the food|बहुत~very|स्वादिष्ट~delicious|अछि~is|!|धन्यवाद~thank you|!', 'Bhojan bahut svaadisht achhi! Dhanyavaad!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Devanagari script guide (Maithili)',
    intro: [
      'Maithili today is written in <b>Devanagari</b>, the same script as Hindi and Nepali, from left to right. (It also has its own older script, <i>Tirhuta</i> or Mithilakshar.)',
      'Each consonant carries a built-in <i>a</i> sound. Vowel marks change that sound: क <i>ka</i>, कि <i>ki</i>, कु <i>ku</i>. The sign ऽ shows a dropped or lengthened vowel, as in कऽ <i>ka</i>.'
    ],
    sections: [
      { title: 'Vowels', items: [['अ', 'a'], ['आ', 'aa'], ['इ', 'i'], ['ई', 'ii'], ['उ', 'u'], ['ऊ', 'uu'], ['ए', 'e'], ['ऐ', 'ai'], ['ओ', 'o'], ['औ', 'au']] },
      { title: 'Some consonants', items: [['क', 'ka'], ['ख', 'kha'], ['ग', 'ga'], ['च', 'cha'], ['छ', 'chha'], ['ज', 'ja'], ['त', 'ta'], ['द', 'da'], ['न', 'na'], ['प', 'pa'], ['ब', 'ba'], ['भ', 'bha'], ['म', 'ma'], ['र', 'ra'], ['ल', 'la'], ['स', 'sa'], ['ह', 'ha']] }
    ]
  }
});
