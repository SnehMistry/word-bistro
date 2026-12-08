/* Hakka (Sixian, as spoken and taught in Taiwan) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Traditional characters following the Taiwan Ministry of Education recommended forms (e.g. 毋 "not", 个 "of"), except for "I" (see below).
   Romanisation: Pha̍k-fa-sṳ (the church romanisation), with tone marks:
   â = rising, à = low, á = falling, a (no mark) = high,
   ak = short low (no mark), a̍k = short high. ch = ts, chh = ts with a puff of air, ng = as in "sing", ṳ = a buzzing "z"-like vowel.
   Written without spaces, so "/" in phrases marks word-tile breaks (hidden on screen). 
   "I" is written 我 here (read ngài). The official Taiwan MOE character 𠊎 is rare and many fonts cannot show it. */
WordBistro.addLanguage({
  code: 'hak', name: 'Hakka', native: '客家話', speech: 'hak', dir: 'ltr', roman: true, noSpaces: true,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['你好', 'ngì hó', 'hello'],
        ['再見', 'chai-kien', 'goodbye'],
        ['恁仔細', 'án-chṳ́-se', 'thank you'],
        ['請', 'chhiáng', 'please'],
        ['係', 'he', 'yes (lit. is)'],
        ['毋係', 'm̀ he', 'no (lit. is not)'],
        ['對毋住', 'tui m̀ chhu', 'sorry'],
        ['恁早', 'án-chó', 'good morning (lit. so early)'],
        ['朋友', 'phèn-yû', 'friend'],
        ['我', 'ngài', 'I / me'],
        ['你', 'ngì', 'you'],
        ['佢', 'kì', 'he / she'],
        ['好', 'hó', 'good']
      ],
      phrases: [
        ['你/好/無？', 'ngì hó mò?', 'How are you? (lit. are you well or not?)'],
        ['我/當好，/恁仔細。', 'ngài tông hó, án-chṳ́-se.', "I'm fine, thank you. (lit. I'm very well)"],
        ['你/安到/麼个/名？', 'ngì ôn-to má-ke miàng?', 'What is your name? (lit. you are called what name?)'],
        ['我/安到/阿明。', 'ngài ôn-to Â-mìn.', 'My name is A-min.'],
        ['你/食飽/吂？', 'ngì sṳ̍t-páu màng?', 'Have you eaten? (a friendly greeting)'],
        ['我/毋知。', 'ngài m̀ tî.', "I don't know."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['一', 'yit', 'one'],
        ['二', 'ngi', 'two'],
        ['三', 'sâm', 'three'],
        ['四', 'si', 'four'],
        ['五', 'ńg', 'five'],
        ['六', 'liuk', 'six'],
        ['七', 'chhit', 'seven'],
        ['八', 'pat', 'eight'],
        ['九', 'kiú', 'nine'],
        ['十', 'sṳ̍p', 'ten'],
        ['水', 'súi', 'water'],
        ['飯', 'fan', 'rice / meal'],
        ['食', 'sṳ̍t', 'to eat'],
        ['好食', 'hó-sṳ̍t', 'delicious'],
        ['茶', 'chhà', 'tea'],
        ['錢', 'chhièn', 'money'],
        ['今晡日', 'kîm-pû-ngit', 'today'],
        ['天光日', 'thiên-kông-ngit', 'tomorrow']
      ],
      phrases: [
        ['幾多/錢？', 'kí-tô chhièn?', 'How much is it? (lit. how much money?)'],
        ['我/肚飢。', 'ngài tú-kî.', "I'm hungry."],
        ['請/你/分/我/水。', 'chhiáng ngì pûn ngài súi.', 'Water, please. (lit. please give me water)'],
        ['當/好食！', 'tông hó-sṳ̍t!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: '阿明肚飢', en: 'A-min is hungry', lines: [
      ['你好~hello|！|我~I|安到~am called|阿明~A-min|。', 'Ngì hó! Ngài ôn-to Â-mìn.', 'Hello! My name is A-min.'],
      ['我~I|肚飢~am hungry|。', 'Ngài tú-kî.', "I'm hungry."],
      ['請~please|你~you|分~give|我~me|水~water|。', 'Chhiáng ngì pûn ngài súi.', 'Water, please.'],
      ['當~very|好食~delicious|！|恁仔細~thank you|！', 'Tông hó-sṳ̍t! Án-chṳ́-se!', "It's delicious! Thank you!"]
    ] }
  ],
  script: {
    title: 'Characters & Pha̍k-fa-sṳ guide',
    intro: [
      'Hakka is written in <b>Traditional Chinese characters</b>. Each character is one syllable, and there are no spaces between words. Some characters are special to Hakka, like <b>我</b> (I), <b>佢</b> (he / she) and <b>毋</b> (not).',
      '<b>Pha̍k-fa-sṳ</b> spells each syllable in Latin letters, with a <b>tone mark</b> on the vowel. Syllables ending in -p, -t or -k are short "checked" tones.'
    ],
    sections: [
      { title: 'The tones', items: [
        ['三', 'sâm · rising (three)'],
        ['人', 'ngìn · low (person)'],
        ['好', 'hó · falling (good)'],
        ['四', 'si · high (four)'],
        ['七', 'chhit · short low (seven)'],
        ['食', 'sṳ̍t · short high (eat)']
      ] },
      { title: 'First characters', items: [
        ['我', 'ngài · I'], ['你', 'ngì · you'], ['佢', 'kì · he / she'], ['毋', 'm̀ · not'],
        ['人', 'ngìn · person'], ['水', 'súi · water'], ['食', 'sṳ̍t · eat'], ['飯', 'fan · rice / meal'],
        ['好', 'hó · good'], ['日', 'ngit · sun / day'], ['茶', 'chhà · tea'], ['錢', 'chhièn · money']
      ] }
    ]
  }
});
