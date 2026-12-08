/* Tahitian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ty', name: 'Tahitian', native: 'Reo Tahiti', speech: 'ty-PF', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ["'ia ora na", 'hello'],
        ['nana', 'goodbye'],
        ['māuruuru', 'thank you'],
        ["'ē", 'yes'],
        ["'aita", 'no'],
        ['tātarahapa', 'sorry'],
        ["'ia ora na i te po'ipo'i", 'good morning'],
        ['hoa', 'friend'],
        ['vau', 'I / me'],
        ["'oe", 'you'],
        ["maita'i", 'good'],
        ['tāne', 'man'],
        ['vahine', 'woman']
      ],
      phrases: [
        ['E aha te huru?', 'How are you?'],
        ["Maita'i vau, māuruuru.", "I'm fine, thank you."],
        ["O vai tō 'oe i'oa?", 'What is your name?'],
        ["O Teva tō'u i'oa.", 'My name is Teva.'],
        ['Haere mai!', 'Welcome! (lit. come here)'],
        ['Māuruuru roa!', 'Thank you very much!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ["hō'ē", 'one'],
        ['piti', 'two'],
        ['toru', 'three'],
        ['maha', 'four'],
        ['pae', 'five'],
        ['ono', 'six'],
        ['hitu', 'seven'],
        ["va'u", 'eight'],
        ['iva', 'nine'],
        ["hō'ē 'ahuru", 'ten'],
        ['pape', 'water'],
        ["mā'a", 'food'],
        ['monamona', 'delicious / sweet'],
        ["i'a", 'fish'],
        ['faraoa', 'bread'],
        ["ha'ari", 'coconut'],
        ['i teie mahana', 'today'],
        ['ānānahi', 'tomorrow']
      ],
      phrases: [
        ['E hia moni?', 'How much is it? (lit. how much money)'],
        ["Ua po'ia vau.", "I'm hungry."],
        ['Monamona roa!', "It's delicious!"],
        ['Ā ānānahi!', 'See you tomorrow! (lit. until tomorrow)']
      ] }
  ],
  stories: [
    { title: "Ua po'ia o Teva", en: 'Teva is hungry', lines: [
      ["'Ia ora na~hello|!|O~(marker)|Teva~Teva|tō'u~my|i'oa~name|.", 'Hello! My name is Teva.'],
      ["Ua~(now)|po'ia~hungry|vau~I|.", "I'm hungry."],
      ["Monamona~delicious|roa~very|te~the|mā'a~food|!", 'The food is very delicious!'],
      ['Māuruuru~thank you|roa~very|!|Nana~goodbye|!', 'Thank you very much! Goodbye!']
    ] }
  ]
});
