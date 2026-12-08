/* Krio — Word Bistro Tasting Menu data file. Standard Krio orthography (Sierra Leone). Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'kri', name: 'Krio', native: 'Krio', speech: 'en-SL', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['kushɛ', 'hello'],
        ['bay bay', 'goodbye'],
        ['tɛnki', 'thank you'],
        ['duya', 'please'],
        ['yɛs', 'yes'],
        ['nɔ', 'no'],
        ['sɔri', 'sorry'],
        ['gud mɔnin', 'good morning'],
        ['gud nɛt', 'good night'],
        ['padi', 'friend'],
        ['a', 'I'],
        ['mi', 'me / my'],
        ['yu', 'you'],
        ['gud', 'good'],
        ['man', 'man'],
        ['uman', 'woman'],
        ['pikin', 'child']
      ],
      phrases: [
        ['Aw di bɔdi?', 'How are you? (lit. how is the body?)'],
        ['A de fayn, tɛnki.', "I'm fine, thank you."],
        ['Wetin na yu nem?', 'What is your name?'],
        ['Mi nem na Fatmata.', 'My name is Fatmata.'],
        ['A gladi fɔ mit yu.', 'Nice to meet you.'],
        ['A nɔ ɔndastand.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['wan', 'one'],
        ['tu', 'two'],
        ['tri', 'three'],
        ['fɔ', 'four'],
        ['fayv', 'five'],
        ['siks', 'six'],
        ['sɛvin', 'seven'],
        ['et', 'eight'],
        ['nayn', 'nine'],
        ['tɛn', 'ten'],
        ['wata', 'water'],
        ['it', 'food (also: to eat)'],
        ['swit', 'delicious / sweet'],
        ['tide', 'today'],
        ['tumara', 'tomorrow']
      ],
      phrases: [
        ['Ɔmɔs na dis?', 'How much is it? (lit. how much is this?)'],
        ['A angri.', "I'm hungry."],
        ['Duya, gi mi wata.', 'Water, please. (lit. please, give me water)'],
        ['Wi go si tumara!', 'See you tomorrow!'],
        ['I swit!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Fatmata angri', en: 'Fatmata is hungry', lines: [
      ['Kushɛ~hello|!|Mi~my|nem~name|na~is|Fatmata~Fatmata|.', 'Hello! My name is Fatmata.'],
      ['A~I|angri~am hungry|.', "I'm hungry."],
      ['Duya~please|,|gi~give|mi~me|wata~water|.', 'Please, give me water.'],
      ['Di~the|it~food|swit~is tasty|!|Tɛnki~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
