/* Zulu — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'zu', name: 'Zulu', native: 'isiZulu', speech: 'zu-ZA', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['sawubona', 'hello (to one person; to several: sanibonani)'],
        ['sala kahle', 'goodbye (said by the one leaving; lit. stay well)'],
        ['hamba kahle', 'go well (goodbye, said to the one leaving)'],
        ['ngiyabonga', 'thank you'],
        ['ngicela', 'please (lit. I ask for)'],
        ['yebo', 'yes'],
        ['cha', 'no'],
        ['uxolo', 'sorry / excuse me'],
        ['lala kahle', 'good night (lit. sleep well)'],
        ['umngane', 'friend'],
        ['mina', 'I / me'],
        ['wena', 'you (one person)'],
        ['kuhle', 'good / nice'],
        ['indoda', 'man'],
        ['owesifazane', 'woman'],
        ['ingane', 'child']
      ],
      phrases: [
        ['Unjani?', 'How are you? (to one person; to several: Ninjani?)'],
        ['Ngiyaphila, ngiyabonga.', "I'm fine, thank you."],
        ['Ubani igama lakho?', 'What is your name?'],
        ['Igama lami nguThandi.', 'My name is Thandi.'],
        ['Ngiyajabula ukukwazi.', 'Nice to meet you.'],
        ['Angiqondi.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['kunye', 'one'],
        ['kubili', 'two'],
        ['kuthathu', 'three'],
        ['kune', 'four'],
        ['kuhlanu', 'five'],
        ['isithupha', 'six'],
        ['isikhombisa', 'seven'],
        ['isishiyagalombili', 'eight'],
        ['isishiyagalolunye', 'nine'],
        ['ishumi', 'ten'],
        ['amanzi', 'water'],
        ['ukudla', 'food'],
        ['mnandi', 'delicious / tasty'],
        ['namuhla', 'today'],
        ['kusasa', 'tomorrow']
      ],
      phrases: [
        ['Kubiza malini?', 'How much is it?'],
        ['Iphi indlu yangasese?', 'Where is the toilet?'],
        ['Ngilambile.', "I'm hungry."],
        ['Ngicela amanzi.', 'Water, please.'],
        ['Sobonana kusasa!', 'See you tomorrow!'],
        ['Kumnandi!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'UThandi ulambile', en: 'Thandi is hungry', lines: [
      ['Sawubona~hello|!|Igama~name|lami~my|nguThandi~is Thandi|.', 'Hello! My name is Thandi.'],
      ['Ngilambile~I am hungry|.', "I'm hungry."],
      ['Ngicela~please (I ask for)|amanzi~water|.', 'Water, please.'],
      ['Ukudla~food|kumnandi~is delicious|!|Ngiyabonga~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
