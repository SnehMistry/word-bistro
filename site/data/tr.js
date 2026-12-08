/* Turkish — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'tr', name: 'Turkish', native: 'Türkçe', speech: 'tr-TR', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['merhaba', 'hello'],
        ['hoşça kal', 'goodbye (said by the one leaving)'],
        ['güle güle', 'bye (said to the one leaving)'],
        ['teşekkür ederim', 'thank you'],
        ['lütfen', 'please'],
        ['evet', 'yes'],
        ['hayır', 'no'],
        ['özür dilerim', 'sorry'],
        ['affedersiniz', 'excuse me'],
        ['günaydın', 'good morning'],
        ['iyi geceler', 'good night'],
        ['arkadaş', 'friend'],
        ['ben', 'I'],
        ['sen', 'you (informal)'],
        ['siz', 'you (polite / plural)'],
        ['iyi', 'good'],
        ['adam', 'man'],
        ['kadın', 'woman']
      ],
      phrases: [
        ['Nasılsın?', 'How are you?'],
        ['İyiyim, teşekkür ederim.', "I'm fine, thank you."],
        ['Adınız ne?', 'What is your name? (polite)'],
        ['Benim adım Ayşe.', 'My name is Ayşe.'],
        ['Tanıştığımıza memnun oldum.', 'Nice to meet you.'],
        ['Anlamıyorum.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['bir', 'one'],
        ['iki', 'two'],
        ['üç', 'three'],
        ['dört', 'four'],
        ['beş', 'five'],
        ['altı', 'six'],
        ['yedi', 'seven'],
        ['sekiz', 'eight'],
        ['dokuz', 'nine'],
        ['on', 'ten'],
        ['su', 'water'],
        ['yemek', 'food / meal'],
        ['ekmek', 'bread'],
        ['lezzetli', 'delicious'],
        ['bugün', 'today'],
        ['yarın', 'tomorrow']
      ],
      phrases: [
        ['Bu ne kadar?', 'How much is it?'],
        ['Tuvalet nerede?', 'Where is the toilet?'],
        ['Acıktım.', "I'm hungry."],
        ['Su, lütfen.', 'Water, please.'],
        ['Yarın görüşürüz!', 'See you tomorrow!'],
        ['Çok lezzetli!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Ayşe acıktı', en: 'Ayşe is hungry', lines: [
      ['Merhaba~hello|!|Benim~my|adım~my name|Ayşe~Ayşe|.', 'Hello! My name is Ayşe.'],
      ['Acıktım~I am hungry|.', "I'm hungry."],
      ['Su~water|ve~and|ekmek~bread|,|lütfen~please|.', 'Water and bread, please.'],
      ['Yemek~food|çok~very|lezzetli~delicious|!|Teşekkür ederim~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
