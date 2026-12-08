/* Yiddish — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'yi', name: 'Yiddish', native: 'ייִדיש', speech: 'yi', dir: 'rtl', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['שלום־עליכם', 'sholem-aleykhem', 'hello (lit. peace be upon you)'],
        ['זײַ געזונט', 'zay gezunt', 'goodbye (lit. be healthy)'],
        ['אַ דאַנק', 'a dank', 'thank you'],
        ['זײַ אַזוי גוט', 'zay azoy gut', 'please (lit. be so good)'],
        ['יאָ', 'yo', 'yes'],
        ['ניין', 'neyn', 'no'],
        ['אַנטשולדיק', 'antshuldik', 'sorry / excuse me'],
        ['גוט מאָרגן', 'gut morgn', 'good morning'],
        ['אַ גוטע נאַכט', 'a gute nakht', 'good night'],
        ['פֿרײַנד', 'fraynd', 'friend'],
        ['איך', 'ikh', 'I'],
        ['דו', 'du', 'you (informal)'],
        ['גוט', 'gut', 'good'],
        ['מאַן', 'man', 'man'],
        ['פֿרוי', 'froy', 'woman']
      ],
      phrases: [
        ['ווי גייט עס?', 'Vi geyt es?', 'How are you?'],
        ['גוט, אַ דאַנק.', 'Gut, a dank.', "I'm fine, thank you."],
        ['ווי הייסטו?', 'Vi heystu?', 'What is your name?'],
        ['איך הייס רחל.', 'Ikh heys Rokhl.', 'My name is Rokhl.'],
        ['איך פֿאַרשטיי נישט.', 'Ikh farshtey nisht.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['איינס', 'eyns', 'one'],
        ['צוויי', 'tsvey', 'two'],
        ['דרײַ', 'dray', 'three'],
        ['פֿיר', 'fir', 'four'],
        ['פֿינף', 'finf', 'five'],
        ['זעקס', 'zeks', 'six'],
        ['זיבן', 'zibn', 'seven'],
        ['אַכט', 'akht', 'eight'],
        ['נײַן', 'nayn', 'nine'],
        ['צען', 'tsen', 'ten'],
        ['וואַסער', 'vaser', 'water'],
        ['עסן', 'esn', 'food / to eat'],
        ['געשמאַק', 'geshmak', 'delicious / tasty'],
        ['ברויט', 'broyt', 'bread'],
        ['הײַנט', 'haynt', 'today'],
        ['מאָרגן', 'morgn', 'tomorrow']
      ],
      phrases: [
        ['וויפֿל קאָסט עס?', 'Vifl kost es?', 'How much is it?'],
        ['איך בין הונגעריק.', 'Ikh bin hungerik.', "I'm hungry."],
        ['וואַסער, זײַ אַזוי גוט.', 'Vaser, zay azoy gut.', 'Water, please.'],
        ['ביז מאָרגן!', 'Biz morgn!', 'See you tomorrow!'],
        ['עס איז געשמאַק!', 'Es iz geshmak!', "It's delicious!"],
        ['גוט שבת!', 'Gut shabes!', 'Good Sabbath! (Friday–Saturday greeting)']
      ] }
  ],
  stories: [
    { title: 'רחל איז הונגעריק', en: 'Rokhl is hungry', lines: [
      ['שלום־עליכם~hello|!|איך~I|הייס~am called|רחל~Rokhl|.', 'Sholem-aleykhem! Ikh heys Rokhl.', 'Hello! My name is Rokhl.'],
      ['איך~I|בין~am|הונגעריק~hungry|.', 'Ikh bin hungerik.', "I'm hungry."],
      ['ברויט~bread|און~and|וואַסער~water|,|זײַ אַזוי גוט~please|.', 'Broyt un vaser, zay azoy gut.', 'Bread and water, please.'],
      ['עס~it|איז~is|געשמאַק~delicious|!|אַ דאַנק~thank you|!', 'Es iz geshmak! A dank!', "It's delicious! Thank you!"]
    ] }
  ],
  script: {
    title: 'Yiddish alphabet guide',
    intro: [
      'Yiddish is written in the <b>Hebrew alphabet</b>, from <b>right to left</b>.',
      'Unlike Hebrew, Yiddish writes its vowels as letters: <b>אַ</b> is a, <b>אָ</b> is o, <b>ו</b> is u, <b>י</b> is i and <b>ע</b> is e.'
    ],
    sections: [
      { title: 'Vowel letters', items: [['אַ', 'a'], ['אָ', 'o'], ['ו', 'u'], ['י', 'i / y'], ['ע', 'e'], ['יי', 'ey'], ['ײַ', 'ay'], ['וי', 'oy']] },
      { title: 'Consonants', items: [['ב', 'b'], ['ג', 'g'], ['ד', 'd'], ['ה', 'h'], ['ז', 'z'], ['ט', 't'], ['כ', 'kh'], ['ל', 'l'], ['מ', 'm'], ['נ', 'n'], ['ס', 's'], ['פּ', 'p'], ['פֿ', 'f'], ['צ', 'ts'], ['ק', 'k'], ['ר', 'r'], ['ש', 'sh'], ['ח', 'kh (Hebrew words)']] }
    ]
  }
});
