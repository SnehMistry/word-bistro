/* Bosnian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'bs', name: 'Bosnian', native: 'Bosanski', speech: 'bs-BA', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['zdravo', 'hello'],
        ['doviđenja', 'goodbye'],
        ['hvala', 'thank you'],
        ['molim', 'please'],
        ['da', 'yes'],
        ['ne', 'no'],
        ['izvinite', 'sorry / excuse me'],
        ['dobro jutro', 'good morning'],
        ['laku noć', 'good night'],
        ['prijatelj', 'friend'],
        ['ja', 'I'],
        ['ti', 'you (informal)'],
        ['dobar', 'good'],
        ['muškarac', 'man'],
        ['žena', 'woman']
      ],
      phrases: [
        ['Kako si?', 'How are you?'],
        ['Dobro sam, hvala.', "I'm fine, thank you."],
        ['Kako se zoveš?', 'What is your name?'],
        ['Zovem se Amir.', 'My name is Amir.'],
        ['Drago mi je.', 'Nice to meet you.'],
        ['Ne razumijem.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['jedan', 'one'],
        ['dva', 'two'],
        ['tri', 'three'],
        ['četiri', 'four'],
        ['pet', 'five'],
        ['šest', 'six'],
        ['sedam', 'seven'],
        ['osam', 'eight'],
        ['devet', 'nine'],
        ['deset', 'ten'],
        ['voda', 'water'],
        ['hrana', 'food'],
        ['ukusno', 'delicious / tasty'],
        ['hljeb', 'bread'],
        ['danas', 'today'],
        ['sutra', 'tomorrow']
      ],
      phrases: [
        ['Koliko košta?', 'How much is it?'],
        ['Gdje je toalet?', 'Where is the toilet?'],
        ['Gladan sam.', "I'm hungry. (said by a man)"],
        ['Vodu, molim.', 'Water, please.'],
        ['Vidimo se sutra!', 'See you tomorrow!'],
        ['Baš je ukusno!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Amir je gladan', en: 'Amir is hungry', lines: [
      ['Zdravo~hello|!|Zovem se~my name is|Amir~Amir|.', 'Hello! My name is Amir.'],
      ['Gladan~hungry|sam~I am|.', "I'm hungry."],
      ['Vodu~water|i~and|hljeb~bread|,|molim~please|.', 'Water and bread, please.'],
      ['Hrana~the food|je~is|baš~really|ukusna~delicious|!|Hvala~thank you|!', 'The food is really delicious! Thank you!']
    ] }
  ]
});
