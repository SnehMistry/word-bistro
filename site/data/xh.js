/* Xhosa — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'xh', name: 'Xhosa', native: 'isiXhosa', speech: 'xh-ZA', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['molo', 'hello (to one person; to several: molweni)'],
        ['sala kakuhle', 'goodbye (said by the one leaving; lit. stay well)'],
        ['hamba kakuhle', 'go well (goodbye, said to the one leaving)'],
        ['enkosi', 'thank you'],
        ['nceda', 'please'],
        ['ewe', 'yes'],
        ['hayi', 'no'],
        ['uxolo', 'sorry / excuse me'],
        ['lala kakuhle', 'good night (lit. sleep well)'],
        ['umhlobo', 'friend'],
        ['mna', 'I / me'],
        ['wena', 'you (one person)'],
        ['kulungile', 'okay / all right'],
        ['indoda', 'man'],
        ['umfazi', 'woman'],
        ['umntwana', 'child']
      ],
      phrases: [
        ['Unjani?', 'How are you? (to one person; to several: Ninjani?)'],
        ['Ndiphilile, enkosi.', "I'm fine, thank you."],
        ['Ngubani igama lakho?', 'What is your name?'],
        ['Igama lam nguThemba.', 'My name is Themba.'],
        ['Ndiyavuya ukukwazi.', 'Nice to meet you.'],
        ['Andiqondi.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['inye', 'one'],
        ['zimbini', 'two'],
        ['zintathu', 'three'],
        ['zine', 'four'],
        ['zintlanu', 'five'],
        ['zintandathu', 'six'],
        ['sixhenxe', 'seven'],
        ['sibhozo', 'eight'],
        ['lithoba', 'nine'],
        ['lishumi', 'ten'],
        ['amanzi', 'water'],
        ['ukutya', 'food'],
        ['mnandi', 'delicious / tasty'],
        ['namhlanje', 'today'],
        ['ngomso', 'tomorrow']
      ],
      phrases: [
        ['Yimalini?', 'How much is it?'],
        ['Iphi indlu yangasese?', 'Where is the toilet?'],
        ['Ndilambile.', "I'm hungry."],
        ['Ndicela amanzi.', 'Water, please.'],
        ['Sobonana ngomso!', 'See you tomorrow!'],
        ['Kumnandi!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'UThemba ulambile', en: 'Themba is hungry', lines: [
      ['Molo~hello|!|Igama~name|lam~my|nguThemba~is Themba|.', 'Hello! My name is Themba.'],
      ['Ndilambile~I am hungry|.', "I'm hungry."],
      ['Ndicela~please (I ask for)|amanzi~water|.', 'Water, please.'],
      ['Ukutya~food|kumnandi~is delicious|!|Enkosi~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
