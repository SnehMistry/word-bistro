/* Albanian — Word Bistro Tasting Menu data file (standard Albanian). Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'sq', name: 'Albanian', native: 'Shqip', speech: 'sq-AL', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['përshëndetje', 'hello'],
        ['mirupafshim', 'goodbye'],
        ['faleminderit', 'thank you'],
        ['ju lutem', 'please'],
        ['po', 'yes'],
        ['jo', 'no'],
        ['më falni', 'sorry / excuse me'],
        ['mirëmëngjes', 'good morning'],
        ['natën e mirë', 'good night'],
        ['mik', 'friend'],
        ['unë', 'I'],
        ['ti', 'you (informal)'],
        ['mirë', 'good / well'],
        ['burrë', 'man'],
        ['grua', 'woman']
      ],
      phrases: [
        ['Si je?', 'How are you?'],
        ['Mirë, faleminderit.', "I'm fine, thank you."],
        ['Si e ke emrin?', 'What is your name?'],
        ['Unë quhem Arben.', 'My name is Arben.'],
        ['Gëzohem që u njohëm.', 'Nice to meet you.'],
        ['Nuk kuptoj.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['një', 'one'],
        ['dy', 'two'],
        ['tre', 'three'],
        ['katër', 'four'],
        ['pesë', 'five'],
        ['gjashtë', 'six'],
        ['shtatë', 'seven'],
        ['tetë', 'eight'],
        ['nëntë', 'nine'],
        ['dhjetë', 'ten'],
        ['ujë', 'water'],
        ['ushqim', 'food'],
        ['i shijshëm', 'delicious'],
        ['bukë', 'bread'],
        ['sot', 'today'],
        ['nesër', 'tomorrow']
      ],
      phrases: [
        ['Sa kushton?', 'How much is it?'],
        ['Ku është tualeti?', 'Where is the toilet?'],
        ['Kam uri.', "I'm hungry. (lit. I have hunger)"],
        ['Ujë, ju lutem.', 'Water, please.'],
        ['Shihemi nesër!', 'See you tomorrow!'],
        ['Shumë e shijshme!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'Arbeni ka uri', en: 'Arben is hungry', lines: [
      ['Përshëndetje~hello|!|Unë~I|quhem~am called|Arben~Arben|.', 'Hello! My name is Arben.'],
      ['Kam~I have|uri~hunger|.', "I'm hungry."],
      ['Ujë~water|dhe~and|bukë~bread|,|ju lutem~please|.', 'Water and bread, please.'],
      ['Ushqimi~the food|është~is|i shijshëm~delicious|!|Faleminderit~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
