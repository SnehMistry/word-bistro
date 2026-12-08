/* Malay (Standard Malay, Malaysia) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ms', name: 'Malay', native: 'Bahasa Melayu', speech: 'ms-MY', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['helo', 'hello'],
        ['selamat tinggal', 'goodbye (to someone staying)'],
        ['selamat jalan', 'goodbye (to someone leaving)'],
        ['terima kasih', 'thank you'],
        ['tolong', 'please (asking for help)'],
        ['sila', 'please (inviting someone)'],
        ['ya', 'yes'],
        ['tidak', 'no / not'],
        ['maaf', 'sorry / excuse me'],
        ['selamat pagi', 'good morning'],
        ['selamat malam', 'good evening / good night'],
        ['kawan', 'friend'],
        ['saya', 'I'],
        ['anda', 'you (polite)'],
        ['awak', 'you (informal)'],
        ['baik', 'good / fine'],
        ['lelaki', 'man'],
        ['perempuan', 'woman']
      ],
      phrases: [
        ['Apa khabar?', 'How are you?'],
        ['Khabar baik, terima kasih.', "I'm fine, thank you."],
        ['Siapa nama anda?', 'What is your name?'],
        ['Nama saya Ahmad.', 'My name is Ahmad.'],
        ['Gembira dapat berkenalan dengan anda.', 'Nice to meet you.'],
        ['Saya tidak faham.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['satu', 'one'],
        ['dua', 'two'],
        ['tiga', 'three'],
        ['empat', 'four'],
        ['lima', 'five'],
        ['enam', 'six'],
        ['tujuh', 'seven'],
        ['lapan', 'eight'],
        ['sembilan', 'nine'],
        ['sepuluh', 'ten'],
        ['air', 'water'],
        ['makanan', 'food'],
        ['sedap', 'delicious'],
        ['nasi', 'rice (cooked)'],
        ['hari ini', 'today'],
        ['esok', 'tomorrow']
      ],
      phrases: [
        ['Berapa harganya?', 'How much is it?'],
        ['Di mana tandas?', 'Where is the toilet?'],
        ['Saya lapar.', "I'm hungry."],
        ['Minta air kosong.', 'Water, please. (plain water)'],
        ['Jumpa esok!', 'See you tomorrow!'],
        ['Sedapnya!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Ahmad lapar', en: 'Ahmad is hungry', lines: [
      ['Helo~hello|!|Nama~name|saya~my|Ahmad~Ahmad|.', 'Hello! My name is Ahmad.'],
      ['Saya~I|lapar~hungry|.', "I'm hungry."],
      ['Minta~may I have|air~water|kosong~plain|.', 'Plain water, please.'],
      ['Makanan~the food|sedap~delicious|!|Terima kasih~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
