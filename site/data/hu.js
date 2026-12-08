/* Hungarian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'hu', name: 'Hungarian', native: 'Magyar', speech: 'hu-HU', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['szia', 'hi / bye (informal)'],
        ['jó napot', 'hello / good day (polite)'],
        ['viszontlátásra', 'goodbye (polite)'],
        ['köszönöm', 'thank you'],
        ['kérem', 'please (polite)'],
        ['igen', 'yes'],
        ['nem', 'no'],
        ['bocsánat', 'sorry / excuse me'],
        ['jó reggelt', 'good morning'],
        ['jó éjszakát', 'good night'],
        ['barát', 'friend'],
        ['én', 'I'],
        ['te', 'you (informal)'],
        ['jó', 'good'],
        ['férfi', 'man'],
        ['nő', 'woman']
      ],
      phrases: [
        ['Hogy vagy?', 'How are you?'],
        ['Jól vagyok, köszönöm.', "I'm fine, thank you."],
        ['Hogy hívnak?', 'What is your name?'],
        ['Anna vagyok.', "My name is Anna. (lit. I'm Anna)"],
        ['Örülök, hogy megismerhetlek.', 'Nice to meet you.'],
        ['Nem értem.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['egy', 'one'],
        ['kettő', 'two'],
        ['három', 'three'],
        ['négy', 'four'],
        ['öt', 'five'],
        ['hat', 'six'],
        ['hét', 'seven'],
        ['nyolc', 'eight'],
        ['kilenc', 'nine'],
        ['tíz', 'ten'],
        ['víz', 'water'],
        ['étel', 'food'],
        ['finom', 'delicious'],
        ['kenyér', 'bread'],
        ['ma', 'today'],
        ['holnap', 'tomorrow']
      ],
      phrases: [
        ['Mennyibe kerül?', 'How much is it?'],
        ['Hol van a mosdó?', 'Where is the toilet?'],
        ['Éhes vagyok.', "I'm hungry."],
        ['Vizet kérek.', 'Water, please. (lit. I ask for water)'],
        ['Holnap találkozunk!', 'See you tomorrow!'],
        ['Nagyon finom!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Anna éhes', en: 'Anna is hungry', lines: [
      ['Szia~hi|!|Anna~Anna|vagyok~I am|.', "Hi! I'm Anna."],
      ['Éhes~hungry|vagyok~I am|.', "I'm hungry."],
      ['Vizet~water|és~and|kenyeret~bread|kérek~I ask for|.', 'Water and bread, please.'],
      ['Az~the|étel~food|nagyon~very|finom~delicious|!|Köszönöm~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
