/* Northern Sámi — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'se', name: 'Northern Sámi', native: 'Davvisámegiella', speech: 'se-NO', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['buorre beaivi', 'hello / good day'],
        ['bures', 'hi'],
        ['giitu', 'thank you'],
        ['leage buorre', 'please'],
        ['juo', 'yes'],
        ['ii', 'no'],
        ['ándagassii', 'sorry / excuse me'],
        ['buorre iđit', 'good morning'],
        ['buorre idja', 'good night'],
        ['ustit', 'friend'],
        ['mun', 'I'],
        ['don', 'you (one person)'],
        ['buorre', 'good'],
        ['olmmái', 'man'],
        ['nisu', 'woman']
      ],
      phrases: [
        ['Mo manná?', 'How are you? (lit. how is it going?)'],
        ['Bures manná, giitu.', "I'm fine, thank you."],
        ['Mii du namma lea?', 'What is your name?'],
        ['Mu namma lea Áilu.', 'My name is Áilu.'],
        ['In ádde.', "I don't understand."],
        ['Bures boahtin!', 'Welcome!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['okta', 'one'],
        ['guokte', 'two'],
        ['golbma', 'three'],
        ['njeallje', 'four'],
        ['vihtta', 'five'],
        ['guhtta', 'six'],
        ['čieža', 'seven'],
        ['gávcci', 'eight'],
        ['ovcci', 'nine'],
        ['logi', 'ten'],
        ['čáhci', 'water'],
        ['biebmu', 'food'],
        ['láibi', 'bread'],
        ['guolli', 'fish'],
        ['odne', 'today'],
        ['ihttin', 'tomorrow']
      ],
      phrases: [
        ['Man ollu dat máksá?', 'How much is it?'],
        ['Čáhci, leage buorre.', 'Water, please.'],
        ['Dat lea njálgát!', "It's delicious!"],
        ['Giitu ollu!', 'Thank you very much!']
      ] }
  ],
  stories: [
    { title: 'Áilu ja guolli', en: 'Áilu and the fish', lines: [
      ['Bures~hi|!|Mu~my|namma~name|lea~is|Áilu~Áilu|.', 'Hi! My name is Áilu.'],
      ['Guolli~fish|ja~and|láibi~bread|,|leage buorre~please|.', 'Fish and bread, please.'],
      ['Dat~it|lea~is|njálgát~delicious|!|Giitu~thank you|!', "It's delicious! Thank you!"]
    ] }
  ]
});
