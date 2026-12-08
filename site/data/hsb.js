/* Upper Sorbian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'hsb', name: 'Upper Sorbian', native: 'Hornjoserbšćina', speech: 'hsb-DE', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['dobry dźeń', 'hello / good day'],
        ['božemje', 'goodbye'],
        ['dźakuju so', 'thank you'],
        ['prošu', 'please'],
        ['haj', 'yes'],
        ['ně', 'no'],
        ['dobre ranje', 'good morning'],
        ['dobru nóc', 'good night'],
        ['přećel', 'friend (male)'],
        ['ja', 'I'],
        ['ty', 'you (informal)'],
        ['dobry', 'good'],
        ['muž', 'man'],
        ['žona', 'woman']
      ],
      phrases: [
        ['Kak so maš?', 'How are you?'],
        ['Derje, dźakuju so.', "I'm fine, thank you."],
        ['Kak rěkaš?', 'What is your name?'],
        ['Ja rěkam Měrćin.', 'My name is Měrćin.'],
        ['Njerozumju.', "I don't understand."],
        ['Witajće!', 'Welcome!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['jedyn', 'one'],
        ['dwaj', 'two'],
        ['tři', 'three'],
        ['štyri', 'four'],
        ['pjeć', 'five'],
        ['šěsć', 'six'],
        ['sydom', 'seven'],
        ['wosom', 'eight'],
        ['dźewjeć', 'nine'],
        ['dźesać', 'ten'],
        ['woda', 'water'],
        ['jědź', 'food'],
        ['chlěb', 'bread'],
        ['dźensa', 'today'],
        ['jutře', 'tomorrow']
      ],
      phrases: [
        ['Kelko to płaći?', 'How much is it?'],
        ['Sym hłódny.', "I'm hungry. (said by a man)"],
        ['Wodu, prošu.', 'Water, please.'],
        ['To je jara dobre!', "It's very good!"]
      ] }
  ],
  stories: [
    { title: 'Měrćin je hłódny', en: 'Měrćin is hungry', lines: [
      ['Dobry dźeń~hello|!|Ja~I|rěkam~am called|Měrćin~Měrćin|.', 'Hello! My name is Měrćin.'],
      ['Sym~I am|hłódny~hungry|.', "I'm hungry."],
      ['Wodu~water|a~and|chlěb~bread|,|prošu~please|.', 'Water and bread, please.'],
      ['To~it|je~is|jara~very|dobre~good|!|Dźakuju so~thank you|!', "It's very good! Thank you!"]
    ] }
  ]
});
