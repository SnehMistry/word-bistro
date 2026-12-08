/* Northern Ndebele — Word Bistro Tasting Menu data file. Zimbabwean orthography. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'nd', name: 'Northern Ndebele', native: 'isiNdebele', speech: 'nd-ZW', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['salibonani', 'hello (lit. we see you; also polite to one person)'],
        ['sawubona', 'hi (to one person; lit. we see you)'],
        ['sala kahle', 'goodbye (said by the one leaving; lit. stay well)'],
        ['hamba kahle', 'go well (goodbye, said to the one leaving)'],
        ['ngiyabonga', 'thank you'],
        ['ngicela', 'please (lit. I request)'],
        ['yebo', 'yes'],
        ['hatshi', 'no'],
        ['uxolo', 'sorry / excuse me'],
        ['umngane', 'friend'],
        ['mina', 'I / me'],
        ['wena', 'you (one person)'],
        ['kuhle', 'good / well'],
        ['indoda', 'man (also: husband)'],
        ['umfazi', 'woman (also: wife)'],
        ['umntwana', 'child']
      ],
      phrases: [
        ['Linjani?', 'How are you? (polite / plural)'],
        ['Ngikhona, ngiyabonga.', "I'm fine, thank you."],
        ['Ibizo lakho ngubani?', 'What is your name?'],
        ['Ibizo lami nguThandiwe.', 'My name is Thandiwe.'],
        ['Angizwisisi.', "I don't understand."],
        ['Ngiyabonga kakhulu!', 'Thank you very much!']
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
        ['isificaminwembili', 'eight'],
        ['isificamunwemunye', 'nine'],
        ['itshumi', 'ten'],
        ['amanzi', 'water'],
        ['ukudla', 'food'],
        ['kumnandi', 'delicious / nice'],
        ['lamuhla', 'today'],
        ['kusasa', 'tomorrow']
      ],
      phrases: [
        ['Yimalini?', 'How much is it?'],
        ['Ngilambile.', "I'm hungry."],
        ['Ngicela amanzi.', 'Water, please. (lit. I ask for water)'],
        ['Sizabonana kusasa!', 'See you tomorrow!'],
        ['Ukudla kumnandi!', "It's delicious! (lit. the food is tasty)"]
      ] }
  ],
  stories: [
    { title: 'UThandiwe ulambile', en: 'Thandiwe is hungry', lines: [
      ['Salibonani~hello|!|Ibizo~name|lami~my|nguThandiwe~is Thandiwe|.', 'Hello! My name is Thandiwe.'],
      ['Ngilambile~I am hungry|.', "I'm hungry."],
      ['Ngicela~I ask for|amanzi~water|.', 'Water, please.'],
      ['Ukudla~food|kumnandi~is delicious|!|Ngiyabonga~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
