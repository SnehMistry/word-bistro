/* Xitsonga — Word Bistro Tasting Menu data file. South African orthography. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ts', name: 'Xitsonga', native: 'Xitsonga', speech: 'ts-ZA', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['xewani', 'hello / hi'],
        ['avuxeni', 'good morning'],
        ['sala kahle', 'goodbye (said by the one leaving; lit. stay well)'],
        ['famba kahle', 'go well (goodbye, said to the one leaving)'],
        ['inkomu', 'thank you'],
        ['ndza kombela', 'please (lit. I request)'],
        ['ina', 'yes'],
        ['e-e', 'no'],
        ['munghana', 'friend'],
        ['mina', 'I / me'],
        ['wena', 'you (one person)'],
        ['kahle', 'well / nicely'],
        ['wanuna', 'man'],
        ['wansati', 'woman'],
        ["n'wana", 'child']
      ],
      phrases: [
        ['U njhani?', 'How are you?'],
        ['Ndzi hanyile, inkomu.', "I'm fine, thank you."],
        ['Vito ra wena i mani?', 'What is your name?'],
        ['Vito ra mina i Tsakani.', 'My name is Tsakani.'],
        ['A ndzi twisisi.', "I don't understand."],
        ['Inkomu swinene!', 'Thank you very much!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ["n'we", 'one'],
        ['mbirhi', 'two'],
        ['nharhu', 'three'],
        ['mune', 'four'],
        ['ntlhanu', 'five'],
        ['ntsevu', 'six'],
        ['nkombo', 'seven'],
        ['nhungu', 'eight'],
        ['nkaye', 'nine'],
        ['khume', 'ten'],
        ['mati', 'water'],
        ['swakudya', 'food'],
        ['nandziha', 'delicious / tasty'],
        ['namuntlha', 'today'],
        ['mundzuku', 'tomorrow']
      ],
      phrases: [
        ['Ndzi twa ndlala.', "I'm hungry. (lit. I feel hunger)"],
        ['Ndzi kombela mati.', 'Water, please. (lit. I ask for water)'],
        ['Hi ta vonana mundzuku!', 'See you tomorrow!'],
        ['Swa nandziha!', "It's delicious! (of food, swakudya)"]
      ] }
  ],
  stories: [
    { title: 'Tsakani u twa ndlala', en: 'Tsakani is hungry', lines: [
      ['Xewani~hi|!|Vito~name|ra~of|mina~me|i~is|Tsakani~Tsakani|.', 'Hi! My name is Tsakani.'],
      ['Ndzi~I|twa~feel|ndlala~hunger|.', "I'm hungry."],
      ['Ndzi~I|kombela~ask for|mati~water|.', 'Water, please.'],
      ['Swakudya~food|swa~it is|nandziha~delicious|!|Inkomu~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
