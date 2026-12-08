/* Lojban — Word Bistro Tasting Menu data file. Not yet checked by a fluent speaker.
   Constructed logical language. A leading or trailing dot marks a pause (e.g. .e'o, .alis.);
   the apostrophe is a light h sound (co'o = "co-ho"). Lojban usually writes no capital letters. */
WordBistro.addLanguage({
  code: 'jbo', name: 'Lojban', native: 'la .lojban.', speech: '', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['coi', 'hello'],
        ["co'o", 'goodbye'],
        ["ki'e", 'thank you'],
        [".e'o", 'please (request)'],
        ["go'i", 'yes (lit. repeats the claim)'],
        ["na go'i", 'no (lit. the claim is not so)'],
        [".u'u", 'sorry (regret)'],
        ["fi'i", 'welcome'],
        ["je'e", 'OK (acknowledged)'],
        ['pendo', 'friend'],
        ['mi', 'I / me'],
        ['do', 'you'],
        ['xamgu', 'good'],
        ['nanmu', 'man'],
        ['ninmu', 'woman']
      ],
      phrases: [
        ['coi rodo', 'Hello everyone!'],
        ['ma cmene do', 'What is your name?'],
        ["mi'e la .alis.", "I'm Alice. (introducing yourself)"],
        ['mi gleki', "I'm happy."],
        ['mi na jimpe', "I don't understand."],
        ['do pendo mi', 'You are my friend.']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['pa', 'one'],
        ['re', 'two'],
        ['ci', 'three'],
        ['vo', 'four'],
        ['mu', 'five'],
        ['xa', 'six'],
        ['ze', 'seven'],
        ['bi', 'eight'],
        ['so', 'nine'],
        ['pano', 'ten (lit. one-zero)'],
        ['djacu', 'water'],
        ['cidja', 'food'],
        ['kukte', 'delicious'],
        ['nanba', 'bread'],
        ['tcati', 'tea'],
        ['cabdei', 'today'],
        ['bavlamdei', 'tomorrow']
      ],
      phrases: [
        ['ma jdima ti', 'How much is this? (lit. what is the price of this?)'],
        ['mi xagji', "I'm hungry."],
        [".e'o ko dunda lo djacu mi", 'Water, please. (lit. please give me water)'],
        ['lo cidja cu kukte', 'The food is delicious!'],
        ['mi pinxe lo tcati', 'I drink tea.']
      ] }
  ],
  stories: [
    { title: "la .alis. cu xagji", en: 'Alice is hungry', lines: [
      ["coi~hello|mi'e~I am|la~(name marker)|.alis.~Alice", "Hello, I'm Alice."],
      ['mi~I|xagji~am hungry', "I'm hungry."],
      [".e'o~please|ko~you (do it)|dunda~give|lo~the|djacu~water|mi~me", 'Water, please.'],
      ["lo~the|cidja~food|cu~(verb marker)|kukte~is delicious|.i~(new sentence)|ki'e~thanks", 'The food is delicious. Thanks!']
    ] }
  ]
});
