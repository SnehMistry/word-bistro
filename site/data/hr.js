/* Croatian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'hr', name: 'Croatian', native: 'Hrvatski', speech: 'hr-HR', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['bok', 'hi / bye (informal)'],
        ['dobar dan', 'hello / good day'],
        ['doviđenja', 'goodbye'],
        ['hvala', 'thank you'],
        ['molim', 'please'],
        ['da', 'yes'],
        ['ne', 'no'],
        ['oprostite', 'sorry / excuse me'],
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
        ['Zovem se Ivana.', 'My name is Ivana.'],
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
        ['kruh', 'bread'],
        ['danas', 'today'],
        ['sutra', 'tomorrow']
      ],
      phrases: [
        ['Koliko košta?', 'How much is it?'],
        ['Gdje je zahod?', 'Where is the toilet?'],
        ['Gladna sam.', "I'm hungry. (said by a woman)"],
        ['Vodu, molim.', 'Water, please.'],
        ['Vidimo se sutra!', 'See you tomorrow!'],
        ['Jako je ukusno!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Ivana je gladna', en: 'Ivana is hungry', lines: [
      ['Bok~hi|!|Zovem se~my name is|Ivana~Ivana|.', 'Hi! My name is Ivana.'],
      ['Gladna~hungry|sam~I am|.', "I'm hungry."],
      ['Vodu~water|i~and|kruh~bread|,|molim~please|.', 'Water and bread, please.'],
      ['Hrana~the food|je~is|jako~very|ukusna~delicious|!|Hvala~thank you|!', 'The food is very delicious! Thank you!']
    ] }
  ]
});
