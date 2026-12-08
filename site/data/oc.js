/* Occitan — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'oc', name: 'Occitan', native: 'Occitan', speech: 'oc-FR', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['bonjorn', 'hello / good day'],
        ['adieu', 'goodbye / hi (used both ways)'],
        ['mercé', 'thank you'],
        ['se vos plai', 'please'],
        ['òc', 'yes'],
        ['non', 'no'],
        ['perdon', 'sorry / excuse me'],
        ['bona nuèch', 'good night'],
        ['amic', 'friend (male)'],
        ['ieu', 'I'],
        ['tu', 'you (informal)'],
        ['bon', 'good'],
        ['òme', 'man'],
        ['femna', 'woman']
      ],
      phrases: [
        ['Cossí va?', 'How are you?'],
        ['Plan, mercé.', "I'm fine, thank you. (lit. well, thanks)"],
        ['Cossí te dises?', 'What is your name?'],
        ['Me disi Joan.', 'My name is Joan.'],
        ['Compreni pas.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['un', 'one'],
        ['dos', 'two'],
        ['tres', 'three'],
        ['quatre', 'four'],
        ['cinc', 'five'],
        ['sièis', 'six'],
        ['sèt', 'seven'],
        ['uèch', 'eight'],
        ['nòu', 'nine'],
        ['dètz', 'ten'],
        ['aiga', 'water'],
        ['pan', 'bread'],
        ['formatge', 'cheese'],
        ['vin', 'wine'],
        ['uèi', 'today'],
        ['deman', 'tomorrow']
      ],
      phrases: [
        ['Quant còsta?', 'How much is it?'],
        ['Ai fam.', "I'm hungry. (lit. I have hunger)"],
        ['Aiga, se vos plai.', 'Water, please.'],
        ['A deman!', 'See you tomorrow!'],
        ['Es bon!', "It's good!"]
      ] }
  ],
  stories: [
    { title: 'Joan a fam', en: 'Joan is hungry', lines: [
      ['Bonjorn~hello|!|Me disi~my name is|Joan~Joan|.', 'Hello! My name is Joan.'],
      ['Ai~I have|fam~hunger|.', "I'm hungry."],
      ['Pan~bread|e~and|formatge~cheese|,|se vos plai~please|.', 'Bread and cheese, please.'],
      ['Es~it is|bon~good|!|Mercé~thank you|!', "It's good! Thank you!"]
    ] }
  ]
});
