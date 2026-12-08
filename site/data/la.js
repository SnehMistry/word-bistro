/* Latin (Classical) — Word Bistro Tasting Menu data file. Not yet checked by a specialist.
   Everyday greetings use the forms found in Roman writing (salve, vale, gratias tibi ago). */
WordBistro.addLanguage({
  code: 'la', name: 'Latin', native: 'Latina', speech: 'it-IT', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['salve', 'hello (to one person)'],
        ['salvete', 'hello (to several people)'],
        ['vale', 'goodbye'],
        ['gratias tibi ago', 'thank you'],
        ['quaeso', 'please'],
        ['ita', 'yes (lit. so)'],
        ['minime', 'no (lit. not at all)'],
        ['ignosce mihi', 'sorry (lit. forgive me)'],
        ['amicus', 'friend (male)'],
        ['amica', 'friend (female)'],
        ['ego', 'I'],
        ['tu', 'you'],
        ['bonus', 'good'],
        ['vir', 'man'],
        ['femina', 'woman']
      ],
      phrases: [
        ['Quid agis?', 'How are you?'],
        ['Bene, gratias.', "I'm fine, thank you."],
        ['Quid est nomen tibi?', 'What is your name?'],
        ['Nomen mihi est Marcus.', 'My name is Marcus.'],
        ['Non intellego.', "I don't understand."],
        ['Ubi est culina?', 'Where is the kitchen?']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['unus', 'one'],
        ['duo', 'two'],
        ['tres', 'three'],
        ['quattuor', 'four'],
        ['quinque', 'five'],
        ['sex', 'six'],
        ['septem', 'seven'],
        ['octo', 'eight'],
        ['novem', 'nine'],
        ['decem', 'ten'],
        ['aqua', 'water'],
        ['cibus', 'food'],
        ['panis', 'bread'],
        ['vinum', 'wine'],
        ['hodie', 'today'],
        ['cras', 'tomorrow']
      ],
      phrases: [
        ['Quanti constat?', 'How much is it?'],
        ['Esurio.', "I'm hungry."],
        ['Aquam, quaeso.', 'Water, please.'],
        ['Cras te videbo!', 'See you tomorrow! (lit. I will see you tomorrow)'],
        ['Cibus bonus est!', "The food is good!"],
        ['Carpe diem!', 'Seize the day!']
      ] }
  ],
  stories: [
    { title: 'Marcus esurit', en: 'Marcus is hungry', lines: [
      ['Salve~hello|!|Nomen~name|mihi~to me|est~is|Marcus~Marcus|.', 'Hello! My name is Marcus.'],
      ['Esurio~I am hungry|.', "I'm hungry."],
      ['Panem~bread|et~and|aquam~water|,|quaeso~please|.', 'Bread and water, please.'],
      ['Cibus~the food|bonus~good|est~is|!|Gratias~thanks|!', 'The food is good! Thanks!']
    ] }
  ]
});
