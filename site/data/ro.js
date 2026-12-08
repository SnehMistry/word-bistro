/* Romanian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ro', name: 'Romanian', native: 'Română', speech: 'ro-RO', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['bună ziua', 'hello / good day'],
        ['salut', 'hi (informal)'],
        ['la revedere', 'goodbye'],
        ['mulțumesc', 'thank you'],
        ['vă rog', 'please (polite)'],
        ['da', 'yes'],
        ['nu', 'no'],
        ['îmi pare rău', 'sorry'],
        ['scuzați-mă', 'excuse me'],
        ['bună dimineața', 'good morning'],
        ['noapte bună', 'good night'],
        ['prieten', 'friend'],
        ['eu', 'I'],
        ['tu', 'you (informal)'],
        ['dumneavoastră', 'you (polite)'],
        ['bun', 'good'],
        ['bărbat', 'man'],
        ['femeie', 'woman']
      ],
      phrases: [
        ['Ce mai faci?', 'How are you?'],
        ['Bine, mulțumesc.', "I'm fine, thank you."],
        ['Cum te cheamă?', 'What is your name?'],
        ['Mă numesc Andrei.', 'My name is Andrei.'],
        ['Îmi pare bine de cunoștință.', 'Nice to meet you.'],
        ['Nu înțeleg.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['unu', 'one'],
        ['doi', 'two'],
        ['trei', 'three'],
        ['patru', 'four'],
        ['cinci', 'five'],
        ['șase', 'six'],
        ['șapte', 'seven'],
        ['opt', 'eight'],
        ['nouă', 'nine'],
        ['zece', 'ten'],
        ['apă', 'water'],
        ['mâncare', 'food'],
        ['delicios', 'delicious'],
        ['pâine', 'bread'],
        ['azi', 'today'],
        ['mâine', 'tomorrow']
      ],
      phrases: [
        ['Cât costă?', 'How much is it?'],
        ['Unde este toaleta?', 'Where is the toilet?'],
        ['Mi-e foame.', "I'm hungry."],
        ['Apă, vă rog.', 'Water, please.'],
        ['Ne vedem mâine!', 'See you tomorrow!'],
        ['Este delicios!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Lui Andrei îi e foame', en: 'Andrei is hungry', lines: [
      ['Salut~hi|!|Mă numesc~my name is|Andrei~Andrei|.', 'Hi! My name is Andrei.'],
      ['Mi-e~to me is|foame~hunger|.', "I'm hungry."],
      ['Apă~water|și~and|pâine~bread|,|vă rog~please|.', 'Water and bread, please.'],
      ['Mâncarea~the food|este~is|delicioasă~delicious|!|Mulțumesc~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
