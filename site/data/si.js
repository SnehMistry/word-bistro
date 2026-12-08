/* Sinhala — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Romanisation: simple learner-friendly spelling (ae = the vowel in "cat", th/d = soft sounds with tongue on teeth). */
WordBistro.addLanguage({
  code: 'si', name: 'Sinhala', native: 'සිංහල', speech: 'si-LK', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['ආයුබෝවන්', 'ayubowan', 'hello (lit. may you live long)'],
        ['ගිහින් එන්නම්', 'gihin ennam', "goodbye (lit. I'll go and come)"],
        ['ස්තූතියි', 'sthuthiyi', 'thank you'],
        ['කරුණාකර', 'karunakara', 'please'],
        ['ඔව්', 'ow', 'yes'],
        ['නැහැ', 'naehae', 'no'],
        ['සමාවෙන්න', 'samawenna', 'sorry / excuse me'],
        ['සුභ උදෑසනක්', 'subha udaesanak', 'good morning'],
        ['සුභ රාත්‍රියක්', 'subha rathriyak', 'good night'],
        ['යාළුවා', 'yaluwa', 'friend'],
        ['මම', 'mama', 'I'],
        ['ඔබ', 'oba', 'you (polite)'],
        ['හොඳ', 'honda', 'good'],
        ['පිරිමියා', 'pirimiya', 'man'],
        ['ගැහැණිය', 'gaehaeniya', 'woman']
      ],
      phrases: [
        ['ඔබට කොහොමද?', 'obata kohomada?', 'How are you?'],
        ['මම හොඳින්, ස්තූතියි.', 'mama hondin, sthuthiyi.', "I'm fine, thank you."],
        ['ඔබේ නම මොකක්ද?', 'obe nama mokakda?', 'What is your name?'],
        ['මගේ නම නිමල්.', 'mage nama Nimal.', 'My name is Nimal.'],
        ['ඔබව හමුවීම සතුටක්.', 'obawa hamuweema sathutak.', 'Nice to meet you.'],
        ['මට තේරෙන්නේ නැහැ.', 'mata therenne naehae.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['එක', 'eka', 'one'],
        ['දෙක', 'deka', 'two'],
        ['තුන', 'thuna', 'three'],
        ['හතර', 'hathara', 'four'],
        ['පහ', 'paha', 'five'],
        ['හය', 'haya', 'six'],
        ['හත', 'hatha', 'seven'],
        ['අට', 'ata', 'eight'],
        ['නවය', 'nawaya', 'nine'],
        ['දහය', 'dahaya', 'ten'],
        ['වතුර', 'wathura', 'water'],
        ['කෑම', 'kaema', 'food'],
        ['රසයි', 'rasai', "delicious (lit. it's tasty)"],
        ['බත්', 'bath', 'rice (cooked)'],
        ['තේ', 'the', 'tea'],
        ['අද', 'ada', 'today'],
        ['හෙට', 'heta', 'tomorrow']
      ],
      phrases: [
        ['මේක කීයද?', 'meka keeyada?', 'How much is it? (lit. how much is this?)'],
        ['වැසිකිළිය කොහෙද?', 'waesikiliya koheda?', 'Where is the toilet?'],
        ['මට බඩගිනියි.', 'mata badaginiyi.', "I'm hungry."],
        ['වතුර ටිකක් දෙන්න.', 'wathura tikak denna.', 'Water, please. (lit. please give a little water)'],
        ['හෙට හමුවෙමු!', 'heta hamuwemu!', 'See you tomorrow!'],
        ['හරිම රසයි!', 'harima rasai!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'නිමල්ට බඩගිනියි', en: 'Nimal is hungry', lines: [
      ['ආයුබෝවන්~hello|!|මගේ~my|නම~name|නිමල්~Nimal|.', 'Ayubowan! Mage nama Nimal.', 'Hello! My name is Nimal.'],
      ['මට~to me|බඩගිනියි~(there is) hunger|.', 'Mata badaginiyi.', "I'm hungry."],
      ['වතුර~water|ටිකක්~a little|දෙන්න~please give|.', 'Wathura tikak denna.', 'Water, please.'],
      ['කෑම~food|හරිම~very|රසයි~tasty|!|ස්තූතියි~thank you|!', 'Kaema harima rasai! Sthuthiyi!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Sinhala script guide',
    intro: [
      'Sinhala has its own rounded script, read left to right. It is related to the scripts of India.',
      'Each consonant carries a built-in <i>a</i> sound; small marks attached to it change the vowel (ක ka, කා kaa, කි ki, කු ku). The mark <b>්</b> removes the vowel (ක් k).'
    ],
    sections: [
      { title: 'Vowels', items: [
        ['අ', 'a'], ['ආ', 'aa'], ['ඇ', 'ae (as in cat)'], ['ඈ', 'aae (long)'], ['ඉ', 'i'], ['ඊ', 'ee'],
        ['උ', 'u'], ['ඌ', 'oo'], ['එ', 'e'], ['ඒ', 'e (long)'], ['ඔ', 'o'], ['ඕ', 'o (long)']
      ] },
      { title: 'Basic consonants', items: [
        ['ක', 'ka'], ['ග', 'ga'], ['ච', 'cha'], ['ජ', 'ja'], ['ට', 'ta (hard)'], ['ඩ', 'da (hard)'],
        ['ත', 'tha (soft, tongue on teeth)'], ['ද', 'da (soft, tongue on teeth)'], ['න', 'na'], ['ප', 'pa'], ['බ', 'ba'],
        ['ම', 'ma'], ['ය', 'ya'], ['ර', 'ra'], ['ල', 'la'], ['ව', 'wa'], ['ස', 'sa'], ['හ', 'ha']
      ] }
    ]
  }
});
