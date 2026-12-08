/* Indonesian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'id', name: 'Indonesian', native: 'Bahasa Indonesia', speech: 'id-ID', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['halo', 'hello'],
        ['selamat tinggal', 'goodbye (to someone staying)'],
        ['terima kasih', 'thank you'],
        ['tolong', 'please (asking for help)'],
        ['ya', 'yes'],
        ['tidak', 'no / not'],
        ['maaf', 'sorry'],
        ['permisi', 'excuse me'],
        ['selamat pagi', 'good morning'],
        ['selamat malam', 'good evening / good night'],
        ['teman', 'friend'],
        ['saya', 'I'],
        ['Anda', 'you (polite)'],
        ['kamu', 'you (informal)'],
        ['baik', 'good / fine'],
        ['laki-laki', 'man'],
        ['perempuan', 'woman']
      ],
      phrases: [
        ['Apa kabar?', 'How are you?'],
        ['Baik, terima kasih.', "I'm fine, thank you."],
        ['Siapa nama Anda?', 'What is your name?'],
        ['Nama saya Budi.', 'My name is Budi.'],
        ['Senang bertemu dengan Anda.', 'Nice to meet you.'],
        ['Saya tidak mengerti.', "I don't understand."]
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
        ['delapan', 'eight'],
        ['sembilan', 'nine'],
        ['sepuluh', 'ten'],
        ['air', 'water'],
        ['makanan', 'food'],
        ['enak', 'delicious'],
        ['nasi', 'rice (cooked)'],
        ['hari ini', 'today'],
        ['besok', 'tomorrow']
      ],
      phrases: [
        ['Berapa harganya?', 'How much is it?'],
        ['Di mana toilet?', 'Where is the toilet?'],
        ['Saya lapar.', "I'm hungry."],
        ['Minta air putih.', 'Water, please.'],
        ['Sampai jumpa besok!', 'See you tomorrow!'],
        ['Enak sekali!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Budi Lapar', en: 'Budi is hungry', lines: [
      ['Halo~hello|!|Nama~name|saya~my|Budi~Budi|.', 'Hello! My name is Budi.'],
      ['Saya~I|lapar~hungry|.', "I'm hungry."],
      ['Minta~may I have|nasi~rice|dan~and|air~water|.', 'Rice and water, please.'],
      ['Enak~delicious|sekali~very|!|Terima kasih~thank you|!', "It's delicious! Thank you!"]
    ] }
  ]
});
