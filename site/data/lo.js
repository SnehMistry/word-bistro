/* Lao — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Romanisation: simple learner-friendly spelling as commonly used in Laos (no tone marks). Lao has no spaces between words,
   so "/" in phrases marks word-tile breaks (hidden on screen). */
WordBistro.addLanguage({
  code: 'lo', name: 'Lao', native: 'ລາວ', speech: 'lo-LA', dir: 'ltr', roman: true, noSpaces: true,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['ສະບາຍດີ', 'sabaidee', 'hello'],
        ['ລາກ່ອນ', 'la kon', 'goodbye (for a long time)'],
        ['ຂອບໃຈ', 'khop jai', 'thank you'],
        ['ກະລຸນາ', 'kaluna', 'please (formal)'],
        ['ແມ່ນ', 'maen', "yes (lit. that's right)"],
        ['ບໍ່', 'bo', 'no / not'],
        ['ຂໍໂທດ', 'kho thot', 'sorry / excuse me'],
        ['ນອນຫຼັບຝັນດີ', 'non lap fan dee', 'good night (lit. sleep well, sweet dreams)'],
        ['ໝູ່', 'mu', 'friend'],
        ['ຂ້ອຍ', 'khoi', 'I'],
        ['ເຈົ້າ', 'jao', 'you (polite)'],
        ['ດີ', 'dee', 'good'],
        ['ຜູ້ຊາຍ', 'phu sai', 'man'],
        ['ຜູ້ຍິງ', 'phu ying', 'woman']
      ],
      phrases: [
        ['ສະບາຍ/ດີ/ບໍ່', 'sabai dee bo?', 'How are you?'],
        ['ສະບາຍ/ດີ/ຂອບໃຈ', 'sabai dee, khop jai.', "I'm fine, thank you."],
        ['ເຈົ້າ/ຊື່/ຫຍັງ', 'jao seu nyang?', 'What is your name?'],
        ['ຂ້ອຍ/ຊື່/ສົມພອນ', 'khoi seu Somphone.', 'My name is Somphone.'],
        ['ຍິນດີ/ທີ່/ໄດ້/ຮູ້ຈັກ', 'nyin dee thi dai hu jak.', 'Nice to meet you.'],
        ['ຂ້ອຍ/ບໍ່/ເຂົ້າໃຈ', 'khoi bo khao jai.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ໜຶ່ງ', 'neung', 'one'],
        ['ສອງ', 'song', 'two'],
        ['ສາມ', 'sam', 'three'],
        ['ສີ່', 'si', 'four'],
        ['ຫ້າ', 'ha', 'five'],
        ['ຫົກ', 'hok', 'six'],
        ['ເຈັດ', 'jet', 'seven'],
        ['ແປດ', 'paet', 'eight'],
        ['ເກົ້າ', 'kao', 'nine'],
        ['ສິບ', 'sip', 'ten'],
        ['ນ້ຳ', 'nam', 'water'],
        ['ອາຫານ', 'ahan', 'food'],
        ['ແຊບ', 'saep', 'delicious'],
        ['ເຂົ້າ', 'khao', 'rice'],
        ['ມື້ນີ້', 'mu ni', 'today'],
        ['ມື້ອື່ນ', 'mu eun', 'tomorrow']
      ],
      phrases: [
        ['ລາຄາ/ເທົ່າໃດ', 'laka thao dai?', 'How much is it? (lit. what price?)'],
        ['ຫ້ອງນ້ຳ/ຢູ່/ໃສ', 'hong nam yu sai?', 'Where is the toilet?'],
        ['ຂ້ອຍ/ຫິວ/ເຂົ້າ', 'khoi hiu khao.', "I'm hungry. (lit. hungry for rice)"],
        ['ຂໍ/ນ້ຳ/ແດ່', 'kho nam dae.', 'Water, please.'],
        ['ພົບ/ກັນ/ມື້ອື່ນ', 'phop kan mu eun!', 'See you tomorrow!'],
        ['ແຊບ/ຫຼາຍ', 'saep lai!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'ສົມພອນຫິວເຂົ້າ', en: 'Somphone is hungry', lines: [
      ['ສະບາຍດີ~hello|ຂ້ອຍ~I|ຊື່~am named|ສົມພອນ~Somphone', 'Sabaidee. Khoi seu Somphone.', 'Hello. My name is Somphone.'],
      ['ຂ້ອຍ~I|ຫິວ~am hungry|ເຂົ້າ~(for) rice', 'Khoi hiu khao.', "I'm hungry."],
      ['ຂໍ~may I have|ນ້ຳ~water|ແດ່~(please)', 'Kho nam dae.', 'Water, please.'],
      ['ແຊບ~delicious|ຫຼາຍ~very|ຂອບໃຈ~thank you', 'Saep lai. Khop jai.', "It's delicious! Thank you."]
    ] }
  ],
  script: {
    title: 'Lao script guide',
    intro: [
      'Lao is written left to right with <b>consonant letters</b> plus <b>vowel marks</b> that can sit before, after, above or below the consonant. Words are written <b>without spaces</b>; a space marks the end of a phrase or sentence.',
      'Lao has six tones. Tone marks and the class of the consonant together show the tone. The romanisation here does not mark tones, so listen closely.'
    ],
    sections: [
      { title: 'Common consonants', items: [['ກ', 'k (g)'], ['ຂ', 'kh'], ['ຄ', 'kh'], ['ງ', 'ng'], ['ຈ', 'j'], ['ສ', 's'], ['ຊ', 's'], ['ຍ', 'ny'], ['ດ', 'd'], ['ຕ', 't'], ['ທ', 'th'], ['ນ', 'n'], ['ບ', 'b'], ['ປ', 'p'], ['ພ', 'ph'], ['ມ', 'm'], ['ລ', 'l'], ['ວ', 'w'], ['ຫ', 'h'], ['ອ', 'silent (vowel carrier)']] }
    ]
  }
});
