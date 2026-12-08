/* Serbian — Word Bistro Tasting Menu data file (Cyrillic, with Serbian Latin as the romanisation). Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'sr', name: 'Serbian', native: 'Српски', speech: 'sr-RS', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['здраво', 'zdravo', 'hello'],
        ['довиђења', 'doviđenja', 'goodbye'],
        ['хвала', 'hvala', 'thank you'],
        ['молим', 'molim', 'please'],
        ['да', 'da', 'yes'],
        ['не', 'ne', 'no'],
        ['извините', 'izvinite', 'sorry / excuse me'],
        ['добро јутро', 'dobro jutro', 'good morning'],
        ['лаку ноћ', 'laku noć', 'good night'],
        ['пријатељ', 'prijatelj', 'friend'],
        ['ја', 'ja', 'I'],
        ['ти', 'ti', 'you (informal)'],
        ['добар', 'dobar', 'good'],
        ['мушкарац', 'muškarac', 'man'],
        ['жена', 'žena', 'woman']
      ],
      phrases: [
        ['Како си?', 'Kako si?', 'How are you?'],
        ['Добро сам, хвала.', 'Dobro sam, hvala.', "I'm fine, thank you."],
        ['Како се зовеш?', 'Kako se zoveš?', 'What is your name?'],
        ['Зовем се Марко.', 'Zovem se Marko.', 'My name is Marko.'],
        ['Драго ми је.', 'Drago mi je.', 'Nice to meet you.'],
        ['Не разумем.', 'Ne razumem.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['један', 'jedan', 'one'],
        ['два', 'dva', 'two'],
        ['три', 'tri', 'three'],
        ['четири', 'četiri', 'four'],
        ['пет', 'pet', 'five'],
        ['шест', 'šest', 'six'],
        ['седам', 'sedam', 'seven'],
        ['осам', 'osam', 'eight'],
        ['девет', 'devet', 'nine'],
        ['десет', 'deset', 'ten'],
        ['вода', 'voda', 'water'],
        ['храна', 'hrana', 'food'],
        ['укусно', 'ukusno', 'delicious / tasty'],
        ['хлеб', 'hleb', 'bread'],
        ['данас', 'danas', 'today'],
        ['сутра', 'sutra', 'tomorrow']
      ],
      phrases: [
        ['Колико кошта?', 'Koliko košta?', 'How much is it?'],
        ['Где је тоалет?', 'Gde je toalet?', 'Where is the toilet?'],
        ['Гладан сам.', 'Gladan sam.', "I'm hungry. (said by a man)"],
        ['Воду, молим.', 'Vodu, molim.', 'Water, please.'],
        ['Видимо се сутра!', 'Vidimo se sutra!', 'See you tomorrow!'],
        ['Веома укусно!', 'Veoma ukusno!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Марко је гладан', en: 'Marko is hungry', lines: [
      ['Здраво~hello|!|Зовем се~my name is|Марко~Marko|.', 'Zdravo! Zovem se Marko.', 'Hello! My name is Marko.'],
      ['Гладан~hungry|сам~I am|.', 'Gladan sam.', "I'm hungry."],
      ['Воду~water|и~and|хлеб~bread|,|молим~please|.', 'Vodu i hleb, molim.', 'Water and bread, please.'],
      ['Храна~the food|је~is|укусна~delicious|!|Хвала~thank you|!', 'Hrana je ukusna! Hvala!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Serbian Cyrillic guide',
    intro: [
      'Serbian is written in two alphabets: <b>Cyrillic</b> (shown here) and Latin. Both are used every day, and each letter matches exactly one sound.',
      'The romanisation shown is real Serbian Latin spelling, so you are learning both at once.'
    ],
    sections: [
      { title: 'Letters that look like Latin', items: [['А', 'a'], ['Е', 'e'], ['К', 'k'], ['М', 'm'], ['О', 'o'], ['Т', 't'], ['Ј', 'j (y sound)'], ['В', 'v'], ['Н', 'n'], ['Р', 'r'], ['С', 's'], ['У', 'u'], ['Х', 'h']] },
      { title: 'New letters', items: [['Б', 'b'], ['Г', 'g'], ['Д', 'd'], ['Ђ', 'đ'], ['Ж', 'ž'], ['З', 'z'], ['И', 'i'], ['Л', 'l'], ['Љ', 'lj'], ['Њ', 'nj'], ['П', 'p'], ['Ћ', 'ć'], ['Ф', 'f'], ['Ц', 'c (ts)'], ['Ч', 'č'], ['Џ', 'dž'], ['Ш', 'š']] }
    ]
  }
});
