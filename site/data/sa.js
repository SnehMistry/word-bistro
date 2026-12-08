/* Sanskrit — Word Bistro Tasting Menu data file. Not yet checked by a specialist.
   Classical/standard usage for learners, with everyday greetings as taught in modern spoken Sanskrit
   (namaste, dhanyavādaḥ, punarmilāmaḥ). Romanisation is IAST (ā = long a, ṃ = anusvāra, ḥ = visarga).
   Sentences follow spoken-Sanskrit teaching style, with little sandhi between words. */
WordBistro.addLanguage({
  code: 'sa', name: 'Sanskrit', native: 'संस्कृतम्', speech: 'hi-IN', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['नमस्ते', 'namaste', 'hello'],
        ['पुनर्मिलामः', 'punarmilāmaḥ', "goodbye (lit. we'll meet again)"],
        ['धन्यवादः', 'dhanyavādaḥ', 'thank you'],
        ['कृपया', 'kṛpayā', 'please'],
        ['आम्', 'ām', 'yes'],
        ['न', 'na', 'no / not'],
        ['क्षम्यताम्', 'kṣamyatām', 'sorry (lit. may it be forgiven)'],
        ['सुप्रभातम्', 'suprabhātam', 'good morning'],
        ['शुभरात्रिः', 'śubharātriḥ', 'good night'],
        ['मित्रम्', 'mitram', 'friend'],
        ['अहम्', 'aham', 'I'],
        ['त्वम्', 'tvam', 'you (informal)'],
        ['भवान्', 'bhavān', 'you (polite, to a man)'],
        ['साधु', 'sādhu', 'good / well done'],
        ['नरः', 'naraḥ', 'man'],
        ['नारी', 'nārī', 'woman']
      ],
      phrases: [
        ['भवान् कथम् अस्ति?', 'bhavān katham asti?', 'How are you? (to a man)'],
        ['अहं कुशली, धन्यवादः।', 'ahaṃ kuśalī, dhanyavādaḥ.', "I'm fine, thank you."],
        ['भवतः नाम किम्?', 'bhavataḥ nāma kim?', 'What is your name? (to a man)'],
        ['मम नाम रामः।', 'mama nāma rāmaḥ.', 'My name is Rama.'],
        ['अहं न जानामि।', 'ahaṃ na jānāmi.', "I don't know."],
        ['सत्यमेव जयते।', 'satyam eva jayate.', 'Truth alone triumphs.']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['एकम्', 'ekam', 'one'],
        ['द्वे', 'dve', 'two'],
        ['त्रीणि', 'trīṇi', 'three'],
        ['चत्वारि', 'catvāri', 'four'],
        ['पञ्च', 'pañca', 'five'],
        ['षट्', 'ṣaṭ', 'six'],
        ['सप्त', 'sapta', 'seven'],
        ['अष्ट', 'aṣṭa', 'eight'],
        ['नव', 'nava', 'nine'],
        ['दश', 'daśa', 'ten'],
        ['जलम्', 'jalam', 'water'],
        ['भोजनम्', 'bhojanam', 'food / meal'],
        ['स्वादु', 'svādu', 'delicious / tasty'],
        ['अद्य', 'adya', 'today'],
        ['श्वः', 'śvaḥ', 'tomorrow'],
        ['फलम्', 'phalam', 'fruit'],
        ['दुग्धम्', 'dugdham', 'milk']
      ],
      phrases: [
        ['एतस्य मूल्यं कियत्?', 'etasya mūlyaṃ kiyat?', 'How much is this?'],
        ['अहं बुभुक्षितः अस्मि।', 'ahaṃ bubhukṣitaḥ asmi.', "I'm hungry. (said by a man)"],
        ['कृपया जलं ददातु।', 'kṛpayā jalaṃ dadātu.', 'Water, please. (lit. please give water)'],
        ['श्वः मिलामः!', 'śvaḥ milāmaḥ!', 'See you tomorrow! (lit. we meet tomorrow)'],
        ['भोजनं स्वादु अस्ति!', 'bhojanaṃ svādu asti!', 'The food is delicious!'],
        ['अहं गृहं गच्छामि।', 'ahaṃ gṛhaṃ gacchāmi.', 'I am going home.']
      ] }
  ],
  stories: [
    { title: 'रामः बुभुक्षितः', en: 'Rama is hungry', lines: [
      ['नमस्ते~hello|!|मम~my|नाम~name|रामः~Rama|।', 'namaste! mama nāma rāmaḥ.', 'Hello! My name is Rama.'],
      ['अहं~I|बुभुक्षितः~hungry|अस्मि~am|।', 'ahaṃ bubhukṣitaḥ asmi.', "I'm hungry."],
      ['कृपया~please|जलं~water|ददातु~give|।', 'kṛpayā jalaṃ dadātu.', 'Water, please.'],
      ['भोजनं~the food|स्वादु~delicious|अस्ति~is|।|धन्यवादः~thank you|!', 'bhojanaṃ svādu asti. dhanyavādaḥ!', 'The food is delicious. Thank you!']
    ] }
  ],
  script: {
    title: 'Devanagari script guide',
    intro: [
      'Sanskrit is usually written in <b>Devanagari</b>, read left to right, with letters hanging from a line along the top. The full stop is a vertical bar: <b>।</b>',
      'Each consonant carries a built-in <i>a</i> sound; small marks change the vowel (क ka, का kā, कि ki, की kī), and the stroke ् removes it (क् k).'
    ],
    sections: [
      { title: 'Vowels', items: [
        ['अ', 'a'], ['आ', 'ā (long a)'], ['इ', 'i'], ['ई', 'ī (long i)'], ['उ', 'u'], ['ऊ', 'ū (long u)'], ['ऋ', 'ṛ (vowel r)'],
        ['ए', 'e'], ['ऐ', 'ai'], ['ओ', 'o'], ['औ', 'au'], ['ं', 'ṃ (anusvāra: nasal sound)'], ['ः', 'ḥ (visarga: soft breath h)']
      ] },
      { title: 'Basic consonants', items: [
        ['क', 'ka'], ['ग', 'ga'], ['च', 'ca (as ch in church)'], ['ज', 'ja'], ['ट', 'ṭa (tongue curled back)'], ['त', 'ta (tongue on teeth)'],
        ['द', 'da (tongue on teeth)'], ['न', 'na'], ['प', 'pa'], ['ब', 'ba'], ['भ', 'bha'], ['म', 'ma'], ['य', 'ya'], ['र', 'ra'], ['ल', 'la'],
        ['व', 'va'], ['श', 'śa (sh)'], ['ष', 'ṣa (sh, tongue curled back)'], ['स', 'sa'], ['ह', 'ha']
      ] }
    ]
  }
});
