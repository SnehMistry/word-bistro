/* Sesotho — Word Bistro Tasting Menu data file. South African orthography. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'st', name: 'Sesotho', native: 'Sesotho', speech: 'st-ZA', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['dumela', 'hello (to one person; to several: dumelang)'],
        ['sala hantle', 'goodbye (said by the one leaving; lit. stay well)'],
        ['tsamaya hantle', 'go well (goodbye, said to the one leaving)'],
        ['ke a leboha', 'thank you'],
        ['ka kopo', 'please'],
        ['e', 'yes'],
        ['tjhe', 'no'],
        ['ntshwarele', 'sorry / excuse me (lit. forgive me)'],
        ['robala hantle', 'good night (lit. sleep well)'],
        ['motswalle', 'friend'],
        ['nna', 'I / me'],
        ['wena', 'you (one person)'],
        ['lona', 'you (plural)'],
        ['hantle', 'well / nicely'],
        ['monna', 'man (also: husband)'],
        ['mosadi', 'woman (also: wife)'],
        ['ngwana', 'child']
      ],
      phrases: [
        ['O kae?', 'How are you? (lit. where are you?)'],
        ['Ke teng, ke a leboha.', "I'm fine, thank you."],
        ['Lebitso la hao ke mang?', 'What is your name?'],
        ['Lebitso la ka ke Palesa.', 'My name is Palesa.'],
        ['Ke thabela ho o tseba.', 'Nice to meet you.'],
        ['Ha ke utlwisise.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['nngwe', 'one'],
        ['pedi', 'two'],
        ['tharo', 'three'],
        ['nne', 'four'],
        ['hlano', 'five'],
        ['tshelela', 'six'],
        ['supa', 'seven'],
        ['robedi', 'eight'],
        ['robong', 'nine'],
        ['leshome', 'ten'],
        ['metsi', 'water'],
        ['dijo', 'food'],
        ['monate', 'delicious / nice'],
        ['kajeno', 'today'],
        ['hosane', 'tomorrow']
      ],
      phrases: [
        ['Ke bokae?', 'How much is it?'],
        ['Ntlwana e kae?', 'Where is the toilet?'],
        ['Ke lapile.', "I'm hungry."],
        ['Ke kopa metsi.', 'Water, please. (lit. I ask for water)'],
        ['Re tla bonana hosane!', 'See you tomorrow!'],
        ['Di monate!', "It's delicious! (of food, dijo)"]
      ] }
  ],
  stories: [
    { title: 'Palesa o lapile', en: 'Palesa is hungry', lines: [
      ['Dumela~hello|!|Lebitso~name|la~of|ka~me|ke~is|Palesa~Palesa|.', 'Hello! My name is Palesa.'],
      ['Ke~I|lapile~am hungry|.', "I'm hungry."],
      ['Ke~I|kopa~ask for|metsi~water|.', 'Water, please.'],
      ['Dijo~food|di~they (are)|monate~delicious|!|Ke~I|a~(present)|leboha~thank|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
