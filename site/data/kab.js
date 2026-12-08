/* Kabyle — Word Bistro Tasting Menu data file. Standard Kabyle Latin orthography
   (ɛ, ɣ, ḥ, č, ḍ, ẓ...). Where a form changes for a man or a woman, the form used
   with a man is given and the English says so. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'kab', name: 'Kabyle', native: 'Taqbaylit', speech: 'kab-DZ', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['azul', 'hello'],
        ['ar tufat', 'goodbye (lit. until we meet again)'],
        ['tanemmirt', 'thank you'],
        ['ttxil-k', 'please (to a man; to a woman: ttxil-m)'],
        ['ih', 'yes'],
        ['ala', 'no (also: uhu)'],
        ['sbaḥ lxir', 'good morning'],
        ['ameddakel', 'friend'],
        ['nekk', 'I / me'],
        ['kečč', 'you (to a man)'],
        ['kemm', 'you (to a woman)'],
        ['yelha', 'good / nice (lit. it is good)'],
        ['argaz', 'man'],
        ['tameṭṭut', 'woman'],
        ['aqcic', 'boy'],
        ['taqcict', 'girl']
      ],
      phrases: [
        ['Amek telliḍ?', 'How are you?'],
        ['Labas, tanemmirt.', "I'm fine, thank you."],
        ['Amek ism-ik?', 'What is your name? (to a man; to a woman: ism-im)'],
        ['Nekk d Lunis.', "I'm Lounis. (lit. me, Lounis)"],
        ['Ur fhimeɣ ara.', "I don't understand."],
        ['Tanemmirt aṭas!', 'Thank you very much!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['yiwen', 'one'],
        ['sin', 'two'],
        ['kraḍ', 'three'],
        ['kkuẓ', 'four'],
        ['semmus', 'five'],
        ['sḍis', 'six'],
        ['sa', 'seven'],
        ['tam', 'eight'],
        ['tẓa', 'nine'],
        ['mraw', 'ten'],
        ['aman', 'water'],
        ['učči', 'food'],
        ['aɣrum', 'bread'],
        ['seksu', 'couscous'],
        ['ass-a', 'today'],
        ['azekka', 'tomorrow'],
        ['axxam', 'house / home']
      ],
      phrases: [
        ['Acḥal?', 'How much is it?'],
        ['Lluẓeɣ.', "I'm hungry."],
        ['Aman, ttxil-k.', 'Water, please. (to a man)'],
        ['Ar azekka!', 'See you tomorrow! (lit. until tomorrow)'],
        ['Učči yelha!', "The food is good! (it's delicious)"]
      ] }
  ],
  stories: [
    { title: 'Lunis yelluẓ', en: 'Lounis is hungry', lines: [
      ['Azul~hello|!|Nekk~me|d~(it is)|Lunis~Lounis|.', "Hello! I'm Lounis."],
      ['Lluẓeɣ~I am hungry|.', "I'm hungry."],
      ['Aman~water|,|ttxil-k~please|.', 'Water, please.'],
      ['Učči~food|yelha~is good|!|Tanemmirt~thank you|!', 'The food is good! Thank you!']
    ] }
  ]
});
