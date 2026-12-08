/* Papiamento — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'pap', name: 'Papiamento', native: 'Papiamentu', speech: 'pap-CW', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['bon dia', 'good morning / hello'],
        ['bon tardi', 'good afternoon'],
        ['bon nochi', 'good evening / good night'],
        ['ayó', 'goodbye'],
        ['danki', 'thank you'],
        ['por fabor', 'please'],
        ['si', 'yes'],
        ['nò', 'no'],
        ['despensa', 'sorry / excuse me'],
        ['amigu', 'friend'],
        ['mi', 'I / me'],
        ['bo', 'you'],
        ['bon', 'good'],
        ['homber', 'man'],
        ['muhé', 'woman']
      ],
      phrases: [
        ['Kon ta bai?', 'How are you? (lit. how is it going?)'],
        ['Mi ta bon, danki.', "I'm fine, thank you."],
        ['Kon bo yama?', 'What is your name?'],
        ['Mi yama Maria.', 'My name is Maria.'],
        ['Bon bini!', 'Welcome!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['un', 'one'],
        ['dos', 'two'],
        ['tres', 'three'],
        ['kuater', 'four'],
        ['sinku', 'five'],
        ['seis', 'six'],
        ['shete', 'seven'],
        ['ocho', 'eight'],
        ['nuebe', 'nine'],
        ['dies', 'ten'],
        ['awa', 'water'],
        ['kuminda', 'food'],
        ['dushi', 'delicious / sweet / lovely'],
        ['pan', 'bread'],
        ['awe', 'today'],
        ['mañan', 'tomorrow']
      ],
      phrases: [
        ['Kuantu e ta kosta?', 'How much is it?'],
        ['Mi tin hamber.', "I'm hungry. (lit. I have hunger)"],
        ['Awa, por fabor.', 'Water, please.'],
        ['Te mañan!', 'See you tomorrow!'],
        ['E kuminda ta dushi!', 'The food is delicious!'],
        ['Masha danki!', 'Thank you very much!']
      ] }
  ],
  stories: [
    { title: 'Maria tin hamber', en: 'Maria is hungry', lines: [
      ['Bon dia~hello|!|Mi~I|yama~am called|Maria~Maria|.', 'Hello! My name is Maria.'],
      ['Mi~I|tin~have|hamber~hunger|.', "I'm hungry."],
      ['Awa~water|i~and|pan~bread|,|por fabor~please|.', 'Water and bread, please.'],
      ['E~the|kuminda~food|ta~is|dushi~delicious|!|Masha~very much|danki~thanks|!', 'The food is delicious! Thank you very much!']
    ] }
  ]
});
