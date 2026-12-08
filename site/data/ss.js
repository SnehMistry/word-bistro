/* Swazi (siSwati) — Word Bistro Tasting Menu data file. Standard Eswatini orthography. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ss', name: 'Swazi', native: 'siSwati', speech: 'ss-SZ', dir: 'ltr', roman: false, noSpaces: false,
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
        ['ngiyacolisa', 'sorry (lit. I apologise)'],
        ['lala kahle', 'good night (lit. sleep well)'],
        ['umngani', 'friend'],
        ['mine', 'I / me'],
        ['wena', 'you (one person)'],
        ['kuhle', 'good / nice'],
        ['indvodza', 'man'],
        ['umfati', 'woman'],
        ['umntfwana', 'child']
      ],
      phrases: [
        ['Unjani?', 'How are you? (to one person)'],
        ['Ngikhona, ngiyabonga.', "I'm fine, thank you."],
        ['Ngubani libito lakho?', 'What is your name?'],
        ['Libito lami nguThemba.', 'My name is Themba.'],
        ['Ngiyabonga kakhulu!', 'Thank you very much!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['kunye', 'one'],
        ['kubili', 'two'],
        ['kutsatfu', 'three'],
        ['kune', 'four'],
        ['kuhlanu', 'five'],
        ['sitfupha', 'six'],
        ['sikhombisa', 'seven'],
        ['sishiyagalombili', 'eight'],
        ['sishiyagalolunye', 'nine'],
        ['lishumi', 'ten'],
        ['emanti', 'water'],
        ['kudla', 'food'],
        ['mnandzi', 'delicious / tasty'],
        ['lamuhla', 'today'],
        ['kusasa', 'tomorrow']
      ],
      phrases: [
        ['Yimalini?', 'How much is it?'],
        ['Ngilambile.', "I'm hungry."],
        ['Ngicela emanti.', 'Water, please. (lit. I ask for water)'],
        ['Sitawubonana kusasa!', 'See you tomorrow!'],
        ['Kumnandzi!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Themba ulambile', en: 'Themba is hungry', lines: [
      ['Sawubona~hello|!|Libito~name|lami~my|nguThemba~is Themba|.', 'Hello! My name is Themba.'],
      ['Ngilambile~I am hungry|.', "I'm hungry."],
      ['Ngicela~I ask for|emanti~water|.', 'Water, please.'],
      ['Kudla~food|kumnandzi~is delicious|!|Ngiyabonga~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
