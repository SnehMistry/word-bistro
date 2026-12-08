/* Finnish — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'fi', name: 'Finnish', native: 'Suomi', speech: 'fi-FI', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['hei', 'hello / hi'],
        ['näkemiin', 'goodbye'],
        ['kiitos', 'thank you / please'],
        ['kyllä', 'yes'],
        ['ei', 'no'],
        ['anteeksi', 'sorry / excuse me'],
        ['hyvää huomenta', 'good morning'],
        ['hyvää yötä', 'good night'],
        ['ystävä', 'friend'],
        ['minä', 'I'],
        ['sinä', 'you'],
        ['hyvä', 'good'],
        ['mies', 'man'],
        ['nainen', 'woman']
      ],
      phrases: [
        ['Mitä kuuluu?', 'How are you?'],
        ['Hyvää, kiitos.', "I'm fine, thank you."],
        ['Mikä sinun nimesi on?', 'What is your name?'],
        ['Minun nimeni on Aino.', 'My name is Aino.'],
        ['Hauska tavata.', 'Nice to meet you.'],
        ['En ymmärrä.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['yksi', 'one'],
        ['kaksi', 'two'],
        ['kolme', 'three'],
        ['neljä', 'four'],
        ['viisi', 'five'],
        ['kuusi', 'six'],
        ['seitsemän', 'seven'],
        ['kahdeksan', 'eight'],
        ['yhdeksän', 'nine'],
        ['kymmenen', 'ten'],
        ['vesi', 'water'],
        ['ruoka', 'food'],
        ['herkullinen', 'delicious'],
        ['leipä', 'bread'],
        ['tänään', 'today'],
        ['huomenna', 'tomorrow']
      ],
      phrases: [
        ['Paljonko se maksaa?', 'How much is it?'],
        ['Missä on vessa?', 'Where is the toilet?'],
        ['Minulla on nälkä.', "I'm hungry. (lit. I have hunger)"],
        ['Vettä, kiitos.', 'Water, please.'],
        ['Nähdään huomenna!', 'See you tomorrow!'],
        ['Tosi hyvää!', "It's delicious! (lit. really good)"]
      ] }
  ],
  stories: [
    { title: 'Ainolla on nälkä', en: 'Aino is hungry', lines: [
      ['Hei~hi|!|Minun~my|nimeni~name|on~is|Aino~Aino|.', 'Hi! My name is Aino.'],
      ['Minulla~I (lit. at me)|on~is|nälkä~hunger|.', "I'm hungry."],
      ['Vettä~(some) water|ja~and|leipää~(some) bread|,|kiitos~please|.', 'Water and bread, please.'],
      ['Ruoka~the food|on~is|herkullinen~delicious|!|Kiitos~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
