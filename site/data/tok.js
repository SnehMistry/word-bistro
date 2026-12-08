/* Toki Pona — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'tok', name: 'Toki Pona', native: 'toki pona', speech: 'en-US', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['toki', 'hello / language / to talk'],
        ['tawa pona', 'goodbye (lit. go well)'],
        ['pona', 'good / simple / thanks'],
        ['mi', 'I / we'],
        ['sina', 'you'],
        ['ike', 'bad'],
        ['lili', 'small'],
        ['suli', 'big / important'],
        ['jan', 'person'],
        ['mije', 'man / male'],
        ['meli', 'woman / female'],
        ['olin', 'love']
      ],
      phrases: [
        ['toki! sina pona ala pona?', 'Hello! Are you well?'],
        ['mi pona.', "I'm good."],
        ['nimi sina li seme?', 'What is your name?'],
        ['nimi mi li jan Lisa.', 'My name is Lisa.'],
        ['mi sona ala.', "I don't know."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['wan', 'one'],
        ['tu', 'two'],
        ['tu wan', 'three (lit. two one)'],
        ['tu tu', 'four (lit. two two)'],
        ['luka', 'five (lit. hand)'],
        ['mute', 'many / a lot'],
        ['telo', 'water / liquid'],
        ['moku', 'food / to eat'],
        ['suwi', 'sweet / cute'],
        ['kili', 'fruit / vegetable'],
        ['tenpo ni', 'now (lit. this time)'],
        ['kala', 'fish'],
        ['soweli', 'animal / mammal'],
        ['tomo', 'house / room'],
        ['sona', 'to know / knowledge']
      ],
      phrases: [
        ['mi wile moku.', 'I want to eat.'],
        ['o pana e telo tawa mi.', 'Please give me water.'],
        ['moku ni li pona mute!', 'This food is very good!'],
        ['mi moku e kili.', 'I eat fruit.'],
        ['mi moku e kala.', 'I eat fish.']
      ] }
  ],
  stories: [
    { title: 'jan Lisa li wile moku', en: 'Lisa wants to eat', lines: [
      ['toki~hello|!|nimi~name|mi~my|li~(is)|jan~(person)|Lisa~Lisa|.', 'Hello! My name is Lisa.'],
      ['mi~I|wile~want|moku~to eat|.', 'I want to eat.'],
      ['o~(please)|pana~give|e~(object)|telo~water|tawa~to|mi~me|.', 'Please give me water.'],
      ['moku~food|ni~this|li~(is)|pona~good|mute~very|!', 'This food is very good!']
    ] }
  ]
});
