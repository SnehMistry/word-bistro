/* Choctaw (Chahta anumpa) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Spelling: the modern spelling used in Choctaw Nation (Oklahoma) teaching, where older (Byington) "v" is written "a" (e.g. achvffa → achaffa / chaffa).
   Ã marks a nasal vowel. Spelling of some words (especially numbers) varies between sources and between Oklahoma and Mississippi Choctaw. */
WordBistro.addLanguage({
  code: 'cho', name: 'Choctaw', native: 'Chahta anumpa', speech: '', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['halito', 'hello'],
        ['yakoke', 'thank you'],
        ['ã', 'yes'],
        ['keyu', 'no'],
        ['chi pisa la chike', 'goodbye (lit. I will see you)'],
        ['achukma', 'good / well'],
        ['ano', 'I / me'],
        ['chishno', 'you (one person)'],
        ['hattak', 'man / person'],
        ['ohoyo', 'woman'],
        ['alla', 'child'],
        ['ofi', 'dog'],
        ['chukka', 'house'],
        ['hashi', 'sun / moon'],
        ['Chahta', 'Choctaw']
      ],
      phrases: [
        ['Halito, chim achukma?', 'Hello, how are you? (lit. are you well?)'],
        ['Ã, am achukma.', "Yes, I'm fine."],
        ['Chi hohchifo yat nanta?', 'What is your name?'],
        ['Sa hohchifo yat Mary.', 'My name is Mary.'],
        ['Chahta sia.', 'I am Choctaw.']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['chaffa', 'one (also achaffa)'],
        ['toklo', 'two'],
        ['tuchina', 'three'],
        ['ushta', 'four'],
        ['talhlapi', 'five'],
        ['hannali', 'six'],
        ['untuklo', 'seven'],
        ['untuchina', 'eight'],
        ['chakkali', 'nine'],
        ['pokoli', 'ten'],
        ['oka', 'water'],
        ['impa', 'to eat / meal'],
        ['champuli', 'tasty / sweet'],
        ['paska', 'bread'],
        ['tanchi', 'corn'],
        ['nipi', 'meat']
      ],
      phrases: [
        ['Sa hopoba.', "I'm hungry."],
        ['Impa sa banna.', 'I want to eat.'],
        ['Oka ishko sa banna.', 'I want to drink water.'],
        ['Paska champuli.', 'The bread is tasty.'],
        ['Chaffa, toklo, tuchina!', 'One, two, three!']
      ] }
  ],
  stories: [
    { title: 'Sa hopoba', en: "I'm hungry", lines: [
      ['Halito~hello|!|Sa~my|hohchifo~name|yat~(subject)|Mary~Mary|.', 'Hello! My name is Mary.'],
      ['Sa~I (am)|hopoba~hungry|.', "I'm hungry."],
      ['Oka~water|ishko~drink|sa~I|banna~want|.', 'I want to drink water.'],
      ['Paska~bread|champuli~tasty|!|Yakoke~thank you|!', 'The bread is tasty! Thank you!']
    ] }
  ]
});
