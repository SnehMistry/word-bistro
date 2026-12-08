/* Kikuyu — Word Bistro Tasting Menu data file. Standard Gĩkũyũ orthography. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ki', name: 'Kikuyu', native: 'Gĩkũyũ', speech: 'ki-KE', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['tigwo na wega', 'goodbye (said by the one leaving; lit. stay well)'],
        ['thiĩ na wega', 'go well (goodbye, said to the one leaving)'],
        ['nĩ ngatho', 'thank you'],
        ['ndagũthaitha', 'please (lit. I beg you)'],
        ['ĩĩ', 'yes'],
        ['aca', 'no'],
        ['mũrata', 'friend'],
        ['niĩ', 'I / me'],
        ['wee', 'you (one person)'],
        ['mwega', 'good (of a person)'],
        ['mũndũ mũrũme', 'man'],
        ['mũtumia', 'woman (also: wife)'],
        ['mwana', 'child'],
        ['mũndũ', 'person']
      ],
      phrases: [
        ['Wĩ mwega?', 'How are you? (lit. are you well?)'],
        ['Ndĩ mwega, nĩ ngatho.', "I'm fine, thank you."],
        ['Ũhoro waku?', 'What is your news? (greeting)'],
        ['Wĩtagwo atĩa?', 'What is your name? (lit. what are you called?)'],
        ['Njĩtagwo Wanjiru.', 'My name is Wanjiru. (lit. I am called Wanjiru)'],
        ['Wanjiru nĩ mũrata wakwa.', 'Wanjiru is my friend.']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ĩmwe', 'one'],
        ['igĩrĩ', 'two'],
        ['ithatũ', 'three'],
        ['inya', 'four'],
        ['ithano', 'five'],
        ['ithathatũ', 'six'],
        ['mũgwanja', 'seven'],
        ['inyanya', 'eight'],
        ['kenda', 'nine'],
        ['ikũmi', 'ten'],
        ['maaĩ', 'water'],
        ['irio', 'food'],
        ['mbeca', 'money'],
        ['ũmũthĩ', 'today'],
        ['rũciũ', 'tomorrow']
      ],
      phrases: [
        ['Ndĩ mũhũtu.', "I'm hungry."],
        ['Ndĩrenda maaĩ.', 'I want water.'],
        ['Nĩ ngatho mũno!', 'Thank you very much!'],
        ['Nĩ mbeca cigana?', 'How much is it? (lit. how much money?)']
      ] }
  ],
  stories: [
    { title: 'Wanjiru', en: 'Wanjiru', lines: [
      ['Njĩtagwo~I am called|Wanjiru~Wanjiru|.', 'My name is Wanjiru.'],
      ['Ndĩ~I am|mũhũtu~hungry|.', "I'm hungry."],
      ['Ndĩrenda~I want|maaĩ~water|na~and|irio~food|.', 'I want water and food.'],
      ['Nĩ~it is|ngatho~thanks|mũno~very|!', 'Thank you very much!']
    ] }
  ]
});
