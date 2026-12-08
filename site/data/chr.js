/* Cherokee (Tsalagi, syllabary with common phonetic romanisation) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'chr', name: 'Cherokee', native: 'ᏣᎳᎩ', speech: '', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['ᎣᏏᏲ', 'osiyo', 'hello'],
        ['ᏙᎾᏓᎪᎲᎢ', 'donadagohvi', 'goodbye (lit. until we meet again)'],
        ['ᏩᏙ', 'wado', 'thank you'],
        ['ᎥᎥ', 'vv', 'yes'],
        ['ᎥᏝ', 'vtla', 'no'],
        ['ᎣᏍᏓ', 'osda', 'good'],
        ['ᎣᏍᏓ ᏑᎾᎴᎢ', 'osda sunalei', 'good morning'],
        ['ᎣᏍᏓ ᏒᏃᏱ', 'osda svnoyi', 'good night'],
        ['ᎣᎩᎾᎵᎢ', 'oginalii', 'my friend'],
        ['ᎠᏴ', 'ayv', 'I / me'],
        ['ᏂᎯ', 'nihi', 'you'],
        ['ᎠᏍᎦᏯ', 'asgaya', 'man'],
        ['ᎠᎨᏯ', 'ageya', 'woman'],
        ['ᏣᎳᎩ', 'tsalagi', 'Cherokee']
      ],
      phrases: [
        ['ᏙᎯᏧ?', 'dohitsu?', 'How are you?'],
        ['ᎣᏏᏉ, ᏂᎯᎾ?', 'osigwo, nihina?', "I'm fine, and you?"],
        ['ᎦᏙ ᏕᏣᏙᎥ?', 'gado detsadov?', 'What is your name?'],
        ['ᎹᎵ ᏓᏆᏙᎥ.', 'Mali dagwadov.', 'My name is Mali (Mary).'],
        ['ᎣᏏᏲ, ᎣᎩᎾᎵᎢ!', 'osiyo, oginalii!', 'Hello, my friend!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ᏌᏊ', 'sagwu', 'one'],
        ['ᏔᎵ', 'tali', 'two'],
        ['ᏦᎢ', 'tsoi', 'three'],
        ['ᏅᎩ', 'nvgi', 'four'],
        ['ᎯᏍᎩ', 'hisgi', 'five'],
        ['ᏑᏓᎵ', 'sudali', 'six'],
        ['ᎦᎵᏉᎩ', 'galigwogi', 'seven'],
        ['ᏧᏁᎳ', 'tsunela', 'eight'],
        ['ᏐᏁᎳ', 'sonela', 'nine'],
        ['ᏍᎪᎯ', 'sgohi', 'ten'],
        ['ᎠᎹ', 'ama', 'water'],
        ['ᎠᎵᏍᏓᏴᏗ', 'alisdayvdi', 'food'],
        ['ᎦᏚ', 'gadu', 'bread'],
        ['ᏚᏯ', 'tuya', 'beans'],
        ['ᏎᎷ', 'selu', 'corn'],
        ['ᎪᎯ ᎢᎦ', 'gohi iga', 'today'],
        ['ᏑᎾᎴᎢ', 'sunalei', 'tomorrow / morning']
      ],
      phrases: [
        ['ᎠᎩᏲᏏ.', 'agiyosi.', "I'm hungry."],
        ['ᎦᎵᏍᏓᏴᎭ.', 'galisdayvha.', "I'm eating."],
        ['ᎠᎹ ᎦᏗᏔᏍᎦ.', 'ama gaditasga.', "I'm drinking water."],
        ['ᎠᎹ ᎠᏆᏚᎵ.', 'ama agwaduli.', 'I want water.'],
        ['ᎦᏚ ᎠᏆᏚᎵ.', 'gadu agwaduli.', 'I want bread.']
      ] }
  ],
  stories: [
    { title: 'ᎹᎵ', en: 'Mali', lines: [
      ['ᎣᏏᏲ~hello|!|ᎹᎵ~Mali|ᏓᏆᏙᎥ~I am called|.', 'Osiyo! Mali dagwadov.', 'Hello! My name is Mali.'],
      ['ᎠᎩᏲᏏ~I am hungry|.', 'Agiyosi.', "I'm hungry."],
      ['ᎠᎹ~water|ᎠᏆᏚᎵ~I want|.', 'Ama agwaduli.', 'I want water.'],
      ['ᎦᏚ~bread|ᎣᏍᏓ~good|!|ᏩᏙ~thank you|!', 'Gadu osda! Wado!', 'The bread is good! Thank you!']
    ] }
  ],
  script: {
    title: 'Cherokee syllabary guide',
    intro: [
      'Cherokee is written in the <b>syllabary</b> created by <b>Sequoyah</b> in the 1820s. Each of its 85 symbols stands for a whole <b>syllable</b> (a consonant plus a vowel), or for a vowel on its own.',
      'There are six vowels: <i>a, e, i, o, u</i> and <i>v</i>, a nasal vowel like the "u" in <i>but</i> said through the nose. The lone symbol Ꮝ is the only plain consonant, <i>s</i>.'
    ],
    sections: [
      { title: 'The six vowels', items: [['Ꭰ', 'a'], ['Ꭱ', 'e'], ['Ꭲ', 'i'], ['Ꭳ', 'o'], ['Ꭴ', 'u'], ['Ꭵ', 'v (nasal uh)']] },
      { title: 'Some common syllables', items: [['Ꭶ', 'ga'], ['Ꭽ', 'ha'], ['Ꮃ', 'la'], ['Ꮉ', 'ma'], ['Ꮎ', 'na'], ['Ꮖ', 'gwa'], ['Ꮜ', 'sa'], ['Ꮝ', 's'], ['Ꮣ', 'da'], ['Ꮤ', 'ta'], ['Ꮳ', 'tsa'], ['Ꮹ', 'wa'], ['Ꮿ', 'ya'], ['Ꮩ', 'do'], ['Ꮟ', 'si'], ['Ᏺ', 'yo']] }
    ]
  }
});
