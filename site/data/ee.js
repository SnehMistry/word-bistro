/* Ewe — Word Bistro Tasting Menu data file. Standard (Ghana) orthography. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ee', name: 'Ewe', native: 'Eʋegbe', speech: 'ee-GH', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['woezɔ', 'welcome'],
        ['hede nyuie', 'goodbye (lit. go well)'],
        ['akpe', 'thank you'],
        ['meɖe kuku', 'please'],
        ['ɛ̃', 'yes'],
        ['ao', 'no'],
        ['taflatse', 'sorry / excuse me'],
        ['ŋdi', 'good morning'],
        ['ŋdɔ', 'good afternoon'],
        ['fiẽ', 'good evening'],
        ['xɔlɔ̃', 'friend'],
        ['nye', 'I / me'],
        ['wò', 'you (one person)'],
        ['nyui', 'good'],
        ['ŋutsu', 'man'],
        ['nyɔnu', 'woman'],
        ['ɖevi', 'child']
      ],
      phrases: [
        ['Aleke nèle?', 'How are you?'],
        ['Mele nyuie, akpe.', "I'm fine, thank you."],
        ['Èfɔ a?', 'Did you wake up well? (morning greeting)'],
        ['Ŋkɔwò ɖe?', 'What is your name?'],
        ['Ŋkɔnye enye Kofi.', 'My name is Kofi.'],
        ['Nyemese egɔme o.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ɖeka', 'one'],
        ['eve', 'two'],
        ['etɔ̃', 'three'],
        ['ene', 'four'],
        ['atɔ̃', 'five'],
        ['ade', 'six'],
        ['adre', 'seven'],
        ['enyi', 'eight'],
        ['asieke', 'nine'],
        ['ewo', 'ten'],
        ['tsi', 'water'],
        ['nuɖuɖu', 'food'],
        ['vivi', 'delicious / sweet'],
        ['egbe', 'today'],
        ['etsɔ', 'tomorrow (also: yesterday)']
      ],
      phrases: [
        ['Dɔ le wuyem.', "I'm hungry. (lit. hunger is killing me)"],
        ['Meɖe kuku, na tsi m.', 'Water, please. (lit. please, give me water)'],
        ['Míado go etsɔ!', 'See you tomorrow!'],
        ['Nuɖuɖua vivi!', "It's delicious! (lit. the food is tasty)"]
      ] }
  ],
  stories: [
    { title: 'Kofi kple nuɖuɖu', en: 'Kofi and the food', lines: [
      ['Woezɔ~welcome|!|Ŋkɔnye~my name|enye~is|Kofi~Kofi|.', 'Welcome! My name is Kofi.'],
      ['Dɔ~hunger|le~is|wuyem~killing me|.', "I'm hungry."],
      ['Meɖe~I remove|kuku~hat (please)|,|na~give|tsi~water|m~me|.', 'Please, give me water.'],
      ['Nuɖuɖua~the food|vivi~is tasty|!|Akpe~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
