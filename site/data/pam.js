/* Kapampangan — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'pam', name: 'Kapampangan', native: 'Kapampangan', speech: 'pam-PH', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['kumusta', 'hello'],
        ['salamat', 'thank you'],
        ['wa', 'yes'],
        ['ali', 'no / not'],
        ['pasensya', 'sorry / excuse me'],
        ['mayap a abak', 'good morning'],
        ['mayap a gatpanapun', 'good afternoon'],
        ['mayap a bengi', 'good evening / good night'],
        ['kaluguran', 'friend'],
        ['aku', 'I / me'],
        ['ika', 'you'],
        ['mayap', 'good / fine'],
        ['lalaki', 'man'],
        ['babai', 'woman']
      ],
      phrases: [
        ['Kumusta ka?', 'How are you?'],
        ['Mayap ku, salamat.', "I'm fine, thank you."],
        ['Nanung lagyu mu?', 'What is your name?'],
        ['Ing lagyu ku i Maria.', 'My name is Maria.'],
        ['Ali ku balu.', "I don't know."],
        ['Dakal a salamat!', 'Thank you very much!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['metung', 'one'],
        ['adwa', 'two'],
        ['atlu', 'three'],
        ['apat', 'four'],
        ['lima', 'five'],
        ['anam', 'six'],
        ['pitu', 'seven'],
        ['walu', 'eight'],
        ['siyam', 'nine'],
        ['apulu', 'ten'],
        ['danum', 'water'],
        ['pamangan', 'food'],
        ['manyaman', 'delicious / tasty'],
        ['ngeni', 'today / now'],
        ['bukas', 'tomorrow']
      ],
      phrases: [
        ['Nokarin ya ing CR?', 'Where is the toilet? (CR = comfort room)'],
        ['Danupan ku.', "I'm hungry."],
        ['Mangan tana!', "Let's eat!"],
        ['Manyaman ya!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Danupan ya i Maria', en: 'Maria is hungry', lines: [
      ['Kumusta~hello|!|Ing~the|lagyu~name|ku~my|i~(name marker)|Maria~Maria|.', 'Hello! My name is Maria.'],
      ['Danupan~hungry|ku~I|.', "I'm hungry."],
      ['Mangan~eat|tana~let us|!', "Let's eat!"],
      ['Manyaman~delicious|ya~it|!|Salamat~thank you|!', "It's delicious! Thank you!"]
    ] }
  ]
});
