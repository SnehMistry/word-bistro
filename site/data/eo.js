/* Esperanto — Word Bistro Tasting Menu data file. Not yet checked by a fluent speaker. */
WordBistro.addLanguage({
  code: 'eo', name: 'Esperanto', native: 'Esperanto', speech: 'eo', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['saluton', 'hello'],
        ['ĝis revido', 'goodbye'],
        ['dankon', 'thank you'],
        ['bonvolu', 'please'],
        ['jes', 'yes'],
        ['ne', 'no'],
        ['pardonon', 'sorry / excuse me'],
        ['bonan matenon', 'good morning'],
        ['bonan nokton', 'good night'],
        ['amiko', 'friend'],
        ['mi', 'I'],
        ['vi', 'you'],
        ['bona', 'good'],
        ['viro', 'man'],
        ['virino', 'woman']
      ],
      phrases: [
        ['Kiel vi fartas?', 'How are you?'],
        ['Bone, dankon.', "I'm fine, thank you."],
        ['Kiel vi nomiĝas?', 'What is your name?'],
        ['Mi nomiĝas Zamenhof.', 'My name is Zamenhof.'],
        ['Estas plezuro koni vin.', 'Nice to meet you.'],
        ['Mi ne komprenas.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['unu', 'one'],
        ['du', 'two'],
        ['tri', 'three'],
        ['kvar', 'four'],
        ['kvin', 'five'],
        ['ses', 'six'],
        ['sep', 'seven'],
        ['ok', 'eight'],
        ['naŭ', 'nine'],
        ['dek', 'ten'],
        ['akvo', 'water'],
        ['manĝaĵo', 'food'],
        ['bongusta', 'delicious'],
        ['pano', 'bread'],
        ['hodiaŭ', 'today'],
        ['morgaŭ', 'tomorrow']
      ],
      phrases: [
        ['Kiom ĝi kostas?', 'How much is it?'],
        ['Kie estas la necesejo?', 'Where is the toilet?'],
        ['Mi malsatas.', "I'm hungry."],
        ['Akvon, mi petas.', 'Water, please.'],
        ['Ĝis morgaŭ!', 'See you tomorrow!'],
        ['Ĝi estas bongusta!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Ana malsatas', en: 'Ana is hungry', lines: [
      ['Saluton~hello|!|Mi~I|nomiĝas~am called|Ana~Ana|.', 'Hello! My name is Ana.'],
      ['Mi~I|malsatas~am hungry|.', "I'm hungry."],
      ['Akvon~water|kaj~and|panon~bread|,|mi~I|petas~ask (= please)|.', 'Water and bread, please.'],
      ['La~the|manĝaĵo~food|estas~is|bongusta~delicious|!|Dankon~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
