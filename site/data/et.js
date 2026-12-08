/* Estonian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'et', name: 'Estonian', native: 'Eesti', speech: 'et-EE', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['tere', 'hello'],
        ['head aega', 'goodbye'],
        ['aitäh', 'thank you'],
        ['palun', 'please'],
        ['jah', 'yes'],
        ['ei', 'no'],
        ['vabandust', 'sorry / excuse me'],
        ['tere hommikust', 'good morning'],
        ['head ööd', 'good night'],
        ['sõber', 'friend'],
        ['mina', 'I'],
        ['sina', 'you (informal)'],
        ['hea', 'good'],
        ['mees', 'man'],
        ['naine', 'woman']
      ],
      phrases: [
        ['Kuidas läheb?', 'How are you?'],
        ['Hästi, aitäh.', "I'm fine, thank you."],
        ['Mis su nimi on?', 'What is your name?'],
        ['Minu nimi on Kati.', 'My name is Kati.'],
        ['Meeldiv tutvuda.', 'Nice to meet you.'],
        ['Ma ei saa aru.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['üks', 'one'],
        ['kaks', 'two'],
        ['kolm', 'three'],
        ['neli', 'four'],
        ['viis', 'five'],
        ['kuus', 'six'],
        ['seitse', 'seven'],
        ['kaheksa', 'eight'],
        ['üheksa', 'nine'],
        ['kümme', 'ten'],
        ['vesi', 'water'],
        ['toit', 'food'],
        ['maitsev', 'delicious / tasty'],
        ['leib', 'bread'],
        ['täna', 'today'],
        ['homme', 'tomorrow']
      ],
      phrases: [
        ['Kui palju see maksab?', 'How much is it?'],
        ['Kus on tualett?', 'Where is the toilet?'],
        ['Mul on kõht tühi.', "I'm hungry. (lit. my stomach is empty)"],
        ['Vett, palun.', 'Water, please.'],
        ['Homseni!', 'See you tomorrow!'],
        ['Väga maitsev!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Katil on kõht tühi', en: 'Kati is hungry', lines: [
      ['Tere~hello|!|Minu~my|nimi~name|on~is|Kati~Kati|.', 'Hello! My name is Kati.'],
      ['Mul~I have (lit. at me)|on~is|kõht~stomach|tühi~empty|.', "I'm hungry."],
      ['Vett~water|ja~and|leiba~bread|,|palun~please|.', 'Water and bread, please.'],
      ['Toit~the food|on~is|väga~very|maitsev~delicious|!|Aitäh~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
