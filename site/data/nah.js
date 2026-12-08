/* Nahuatl — Word Bistro Tasting Menu data file. Spelling: classical-standard (Andrews/Karttunen style: "h" marks the glottal stop, vowel length not marked); a few greetings (niltze) are modern central usage. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'nah', name: 'Nahuatl', native: 'Nāhuatl', speech: 'nah-MX', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['niltze', 'hello (modern)'],
        ['timoittazqueh', 'goodbye (lit. we will see each other)'],
        ['tlazohcamati', 'thank you'],
        ['nimitztlatlauhtia', 'please (lit. I beg you)'],
        ['quemah', 'yes'],
        ['ahmo', 'no / not'],
        ['icniuhtli', 'friend'],
        ['nehhuatl', 'I / me'],
        ['tehhuatl', 'you (one person)'],
        ['cualli', 'good'],
        ['tlacatl', 'man / person'],
        ['cihuatl', 'woman'],
        ['calli', 'house'],
        ['itzcuintli', 'dog'],
        ['xochitl', 'flower']
      ],
      phrases: [
        ['Quen tinemi?', 'How are you? (lit. how do you live?)'],
        ['Cualli, ihuan tehhuatl?', 'Fine, and you?'],
        ['Tlein motoca?', 'What is your name?'],
        ['Notoca Xochitl.', 'My name is Xochitl.'],
        ['Ahmo nicmati.', "I don't know."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ce', 'one'],
        ['ome', 'two'],
        ['eyi', 'three'],
        ['nahui', 'four'],
        ['macuilli', 'five'],
        ['chicuace', 'six'],
        ['chicome', 'seven'],
        ['chicuei', 'eight'],
        ['chiconahui', 'nine'],
        ['mahtlactli', 'ten'],
        ['atl', 'water'],
        ['tlacualli', 'food'],
        ['huelic', 'delicious / tasty'],
        ['axcan', 'now / today'],
        ['moztla', 'tomorrow'],
        ['tlaxcalli', 'tortilla'],
        ['etl', 'beans'],
        ['chilli', 'chili pepper'],
        ['tomatl', 'tomato']
      ],
      phrases: [
        ['Nimayana.', "I'm hungry."],
        ['Nicnequi atl.', 'I want water.'],
        ['Ahmo nicnequi.', "I don't want (it)."],
        ['Moztla timoittazqueh!', 'See you tomorrow!'],
        ['Huelic in tlacualli!', 'The food is delicious!']
      ] }
  ],
  stories: [
    { title: 'Nimayana', en: "I'm hungry", lines: [
      ['Niltze~hello|!|Notoca~my name (is)|Xochitl~Xochitl|.', 'Hello! My name is Xochitl.'],
      ['Nimayana~I am hungry|.', "I'm hungry."],
      ['Nicnequi~I want|atl~water|.', 'I want water.'],
      ['Huelic~(is) delicious|in~the|tlacualli~food|!|Tlazohcamati~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
