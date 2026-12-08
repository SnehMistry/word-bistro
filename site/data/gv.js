/* Manx — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'gv', name: 'Manx', native: 'Gaelg', speech: 'gv-IM', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['moghrey mie', 'good morning'],
        ['fastyr mie', 'good afternoon / good evening'],
        ['slane lhiat', 'goodbye'],
        ['gura mie ayd', 'thank you'],
        ['my sailliu', 'please'],
        ['ta', 'yes (lit. it is)'],
        ['cha nel', 'no (lit. it is not)'],
        ['caarjey', 'friend'],
        ['mish', 'I / me'],
        ['oo', 'you'],
        ['mie', 'good'],
        ['dooinney', 'man'],
        ['ben', 'woman']
      ],
      phrases: [
        ["Kys t'ou?", 'How are you?'],
        ['Ta mee braew, gura mie ayd.', "I'm fine, thank you."],
        ["Cre'n ennym t'ort?", 'What is your name?'],
        ['Juan my ennym.', 'My name is Juan.'],
        ['Cha nel mee toiggal.', "I don't understand."],
        ['Failt erriu!', 'Welcome!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['nane', 'one'],
        ['jees', 'two'],
        ['tree', 'three'],
        ['kiare', 'four'],
        ['queig', 'five'],
        ['shey', 'six'],
        ['shiaght', 'seven'],
        ['hoght', 'eight'],
        ['nuy', 'nine'],
        ['jeih', 'ten'],
        ['ushtey', 'water'],
        ['bee', 'food'],
        ['arran', 'bread'],
        ['tey', 'tea'],
        ['jiu', 'today'],
        ['mairagh', 'tomorrow']
      ],
      phrases: [
        ['Ta accrys orrym.', "I'm hungry. (lit. hunger is on me)"],
        ['Ushtey, my sailliu.', 'Water, please.'],
        ["Ta'n bee mie!", 'The food is good!'],
        ['Slaynt vie!', 'Cheers! (lit. good health)']
      ] }
  ],
  stories: [
    { title: 'Ta accrys er Juan', en: 'Juan is hungry', lines: [
      ['Moghrey mie~good morning|!|Juan~Juan|my~my|ennym~name|.', 'Good morning! My name is Juan.'],
      ['Ta~is|accrys~hunger|orrym~on me|.', "I'm hungry."],
      ['Tey~tea|as~and|arran~bread|,|my sailliu~please|.', 'Tea and bread, please.'],
      ["Ta~is|'n~the|bee~food|mie~good|!|Gura mie ayd~thank you|!", 'The food is good! Thank you!']
    ] }
  ]
});
