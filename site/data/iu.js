/* Inuktitut (Eastern Canadian, syllabics with standard Roman orthography) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Numbers six to nine are left out: they vary a lot between dialects (and English numbers are often used). */
WordBistro.addLanguage({
  code: 'iu', name: 'Inuktitut', native: 'ᐃᓄᒃᑎᑐᑦ', speech: '', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['ᐊᐃ', 'ai', 'hello'],
        ['ᑕᕝᕙᐅᕗᑎᑦ', 'tavvauvutit', 'goodbye (to one person)'],
        ['ᖁᔭᓐᓇᒦᒃ', 'qujannamiik', 'thank you'],
        ['ᐃᓛᓕ', 'ilaali', "you're welcome"],
        ['ᐄ', 'ii', 'yes'],
        ['ᐋᒃᑲ', 'aakka', 'no'],
        ['ᐅᓪᓛᒃᑯᑦ', 'ullaakkut', 'good morning'],
        ['ᐅᓐᓄᓴᒃᑯᑦ', 'unnusakkut', 'good afternoon / good evening'],
        ['ᐅᕙᖓ', 'uvanga', 'I / me'],
        ['ᐃᕝᕕᑦ', 'ivvit', 'you (one person)'],
        ['ᐱᐅᔪᖅ', 'piujuq', 'good'],
        ['ᐊᖑᑦ', 'angut', 'man'],
        ['ᐊᕐᓇᖅ', 'arnaq', 'woman'],
        ['ᐃᓄᒃ', 'inuk', 'person'],
        ['ᐃᓪᓗ', 'illu', 'house']
      ],
      phrases: [
        ['ᖃᓄᐃᑉᐱᑦ?', 'qanuippit?', 'How are you?'],
        ['ᖃᓄᐃᙱᑦᑐᖓ.', 'qanuinngittunga.', "I'm fine. (lit. nothing is wrong with me)"],
        ['ᑭᓇᐅᕕᑦ?', 'kinauvit?', 'What is your name? (lit. who are you?)'],
        ['ᐅᕙᖓ ᓇᐅᔭ.', 'uvanga Nauja.', 'I am Nauja.'],
        ['ᑐᑭᓯᙱᑦᑐᖓ.', 'tukisinngittunga.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ᐊᑕᐅᓯᖅ', 'atausiq', 'one'],
        ['ᒪᕐᕉᒃ', 'marruuk', 'two'],
        ['ᐱᖓᓱᑦ', 'pingasut', 'three'],
        ['ᓯᑕᒪᑦ', 'sitamat', 'four'],
        ['ᑕᓪᓕᒪᑦ', 'tallimat', 'five'],
        ['ᖁᓕᑦ', 'qulit', 'ten'],
        ['ᐃᒥᖅ', 'imiq', 'water (to drink)'],
        ['ᓂᕿ', 'niqi', 'food / meat'],
        ['ᒪᒪᖅᑐᖅ', 'mamaqtuq', 'delicious / tasty'],
        ['ᐅᓪᓗᒥ', 'ullumi', 'today'],
        ['ᖃᐅᑉᐸᑦ', 'qauppat', 'tomorrow'],
        ['ᒫᓐᓇ', 'maanna', 'now'],
        ['ᑏ', 'tii', 'tea'],
        ['ᐸᓚᐅᒑᖅ', 'palaugaaq', 'bannock'],
        ['ᐃᖃᓗᒃ', 'iqaluk', 'fish / Arctic char'],
        ['ᑐᒃᑐ', 'tuktu', 'caribou']
      ],
      phrases: [
        ['ᑳᔪᖓ.', 'kaajunga.', "I'm hungry."],
        ['ᓂᕆᕈᒪᔪᖓ.', 'nirirumajunga.', 'I want to eat.'],
        ['ᐃᒥᕈᒪᔪᖓ.', 'imirumajunga.', 'I want to drink.'],
        ['ᐃᒥᖅᑐᖓ.', 'imiqtunga.', "I'm drinking."],
        ['ᓂᕿ ᒪᒪᖅᑐᖅ!', 'niqi mamaqtuq!', 'The food is delicious!']
      ] }
  ],
  stories: [
    { title: 'ᓇᐅᔭ', en: 'Nauja', lines: [
      ['ᐊᐃ~hello|!|ᐅᕙᖓ~I|ᓇᐅᔭ~Nauja|.', 'Ai! Uvanga Nauja.', 'Hello! I am Nauja.'],
      ['ᑳᔪᖓ~I am hungry|.', 'Kaajunga.', "I'm hungry."],
      ['ᓂᕆᕈᒪᔪᖓ~I want to eat|.', 'Nirirumajunga.', 'I want to eat.'],
      ['ᓂᕿ~food|ᒪᒪᖅᑐᖅ~is delicious|!|ᖁᔭᓐᓇᒦᒃ~thank you|!', 'Niqi mamaqtuq! Qujannamiik!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Inuktitut syllabics guide',
    intro: [
      'Inuktitut in Nunavut and Nunavik is written in <b>Canadian syllabics</b> (<i>qaniujaaqpait</i>). Each symbol is a <b>syllable</b>, and its <b>direction</b> shows the vowel: the same shape turned one way is <i>i</i>, another way <i>u</i>, another <i>a</i>.',
      'A small raised symbol is a consonant with no vowel (at the end of a syllable). A dot on top makes the vowel <b>long</b>, e.g. ᐃ <i>i</i> → ᐄ <i>ii</i>.'
    ],
    sections: [
      { title: 'Vowels and the turning rule (p-row)', items: [['ᐃ', 'i'], ['ᐅ', 'u'], ['ᐊ', 'a'], ['ᐄ', 'ii (long)'], ['ᐱ', 'pi'], ['ᐳ', 'pu'], ['ᐸ', 'pa'], ['ᑉ', 'p (no vowel)']] },
      { title: 'Some common syllables', items: [['ᑎ', 'ti'], ['ᑐ', 'tu'], ['ᑕ', 'ta'], ['ᑭ', 'ki'], ['ᑯ', 'ku'], ['ᑲ', 'ka'], ['ᒥ', 'mi'], ['ᒪ', 'ma'], ['ᓂ', 'ni'], ['ᓇ', 'na'], ['ᓯ', 'si'], ['ᓴ', 'sa'], ['ᓗ', 'lu'], ['ᔪ', 'ju'], ['ᕙ', 'va'], ['ᖃ', 'qa'], ['ᖓ', 'nga'], ['ᒃ', 'k (no vowel)']] }
    ]
  }
});
