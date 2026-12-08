/* Swiss German — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'gsw', name: 'Swiss German', native: 'Schwiizerdütsch', speech: 'de-CH', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['grüezi', 'hello (polite)'],
        ['hoi', 'hi (informal)'],
        ['uf widerluege', 'goodbye (polite)'],
        ['tschüss', 'bye (informal)'],
        ['merci', 'thank you'],
        ['bitte', 'please'],
        ['ja', 'yes'],
        ['nei', 'no'],
        ['Entschuldigung', 'sorry / excuse me'],
        ['guete Morge', 'good morning'],
        ['guet Nacht', 'good night'],
        ['Fründ', 'friend'],
        ['ich', 'I'],
        ['du', 'you (informal)'],
        ['guet', 'good'],
        ['Maa', 'man'],
        ['Frau', 'woman']
      ],
      phrases: [
        ["Wie gaht's?", 'How are you?'],
        ['Guet, merci.', "I'm fine, thank you."],
        ['Wie heissisch?', 'What is your name?'],
        ['Ich heisse Urs.', 'My name is Urs.'],
        ['Ich verstah nöd.', "I don't understand."],
        ['En Guete!', 'Enjoy your meal!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['eis', 'one'],
        ['zwei', 'two'],
        ['drü', 'three'],
        ['vier', 'four'],
        ['föif', 'five'],
        ['sächs', 'six'],
        ['sibe', 'seven'],
        ['acht', 'eight'],
        ['nüün', 'nine'],
        ['zää', 'ten'],
        ['Wasser', 'water'],
        ['Ässe', 'food'],
        ['fein', 'delicious / tasty'],
        ['Brot', 'bread'],
        ['Chäs', 'cheese'],
        ['hüt', 'today'],
        ['morn', 'tomorrow']
      ],
      phrases: [
        ['Was choschtet das?', 'How much is it?'],
        ['Ich ha Hunger.', "I'm hungry. (lit. I have hunger)"],
        ['Wasser, bitte.', 'Water, please.'],
        ['Bis morn!', 'See you tomorrow!'],
        ['Das isch fein!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Dr Urs het Hunger', en: 'Urs is hungry', lines: [
      ['Grüezi~hello|!|Ich~I|heisse~am called|Urs~Urs|.', 'Hello! My name is Urs.'],
      ['Ich~I|ha~have|Hunger~hunger|.', "I'm hungry."],
      ['Brot~bread|und~and|Chäs~cheese|,|bitte~please|.', 'Bread and cheese, please.'],
      ['Das~that|isch~is|fein~delicious|!|Merci~thank you|!', "That's delicious! Thank you!"]
    ] }
  ]
});
