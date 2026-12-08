/* Bemba — Word Bistro Tasting Menu data file. Standard Zambian Bemba spelling (c = "ch").
   Polite/plural forms (mu-, imwe) are used for "you", as is usual with adults. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'bem', name: 'Bemba', native: 'Ichibemba', speech: 'bem-ZM', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['mwapoleni', 'hello (polite)'],
        ['mwashibukeni', 'good morning (polite)'],
        ['shalenipo', 'goodbye (said to those staying)'],
        ['natotela', 'thank you'],
        ['napapata', 'please (lit. I beg)'],
        ['ee', 'yes'],
        ['awe', 'no'],
        ['umunandi', 'friend'],
        ['ine', 'I / me'],
        ['iwe', 'you (one person, informal)'],
        ['imwe', 'you (polite / plural)'],
        ['umwaume', 'man'],
        ['umwanakashi', 'woman'],
        ['umwana', 'child'],
        ['bwino', 'well / fine']
      ],
      phrases: [
        ['Mulishani?', 'How are you? (polite)'],
        ['Ndi bwino, natotela.', "I'm fine, thank you."],
        ['Ishina lyandi ni Mulenga.', 'My name is Mulenga.'],
        ['Natotela sana!', 'Thank you very much!'],
        ['Ee mukwai.', 'Yes (polite, lit. yes sir/madam).']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['cimo', 'one'],
        ['fibili', 'two'],
        ['fitatu', 'three'],
        ['fine', 'four'],
        ['fisano', 'five'],
        ['mutanda', 'six'],
        ['cine lubali', 'seven'],
        ['cine konse konse', 'eight'],
        ['pabula', 'nine'],
        ['ikumi', 'ten'],
        ['amenshi', 'water'],
        ['ifya kulya', 'food'],
        ['ubwali', 'nshima (maize porridge)'],
        ['umukate', 'bread'],
        ['inkoko', 'chicken'],
        ['lelo', 'today'],
        ['mailo', 'tomorrow (also: yesterday)']
      ],
      phrases: [
        ['Ndi ne nsala.', "I'm hungry. (lit. I have hunger)"],
        ['Amenshi, napapata.', 'Water, please.'],
        ['Ndefwaya ifya kulya.', 'I want food.'],
        ['Tukamonana mailo!', 'See you tomorrow!'],
        ['Ndefwaya ubwali.', 'I want nshima.']
      ] }
  ],
  stories: [
    { title: 'Mulenga ali ne nsala', en: 'Mulenga is hungry', lines: [
      ['Mwapoleni~hello|!|Ishina~name|lyandi~my|ni~is|Mulenga~Mulenga|.', 'Hello! My name is Mulenga.'],
      ['Ndi~I am|ne~with|nsala~hunger|.', "I'm hungry."],
      ['Amenshi~water|,|napapata~please|.', 'Water, please.'],
      ['Ndefwaya~I want|ubwali~nshima|.|Natotela~thank you|!', 'I want nshima. Thank you!']
    ] }
  ]
});
