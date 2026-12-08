/* Macedonian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'mk', name: 'Macedonian', native: 'Македонски', speech: 'mk-MK', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['здраво', 'zdravo', 'hello'],
        ['довидување', 'doviduvanje', 'goodbye'],
        ['благодарам', 'blagodaram', 'thank you'],
        ['ве молам', 've molam', 'please'],
        ['да', 'da', 'yes'],
        ['не', 'ne', 'no'],
        ['извинете', 'izvinete', 'sorry / excuse me'],
        ['добро утро', 'dobro utro', 'good morning'],
        ['добра ноќ', 'dobra noḱ', 'good night'],
        ['пријател', 'prijatel', 'friend'],
        ['јас', 'jas', 'I'],
        ['ти', 'ti', 'you (informal)'],
        ['добар', 'dobar', 'good'],
        ['маж', 'maž', 'man'],
        ['жена', 'žena', 'woman']
      ],
      phrases: [
        ['Како си?', 'Kako si?', 'How are you?'],
        ['Добро сум, благодарам.', 'Dobro sum, blagodaram.', "I'm fine, thank you."],
        ['Како се викаш?', 'Kako se vikaš?', 'What is your name?'],
        ['Јас се викам Марија.', 'Jas se vikam Marija.', 'My name is Marija.'],
        ['Мило ми е.', 'Milo mi e.', 'Nice to meet you.'],
        ['Не разбирам.', 'Ne razbiram.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['еден', 'eden', 'one'],
        ['два', 'dva', 'two'],
        ['три', 'tri', 'three'],
        ['четири', 'četiri', 'four'],
        ['пет', 'pet', 'five'],
        ['шест', 'šest', 'six'],
        ['седум', 'sedum', 'seven'],
        ['осум', 'osum', 'eight'],
        ['девет', 'devet', 'nine'],
        ['десет', 'deset', 'ten'],
        ['вода', 'voda', 'water'],
        ['храна', 'hrana', 'food'],
        ['вкусно', 'vkusno', 'delicious / tasty'],
        ['леб', 'leb', 'bread'],
        ['денес', 'denes', 'today'],
        ['утре', 'utre', 'tomorrow']
      ],
      phrases: [
        ['Колку чини?', 'Kolku čini?', 'How much is it?'],
        ['Каде е тоалетот?', 'Kade e toaletot?', 'Where is the toilet?'],
        ['Гладна сум.', 'Gladna sum.', "I'm hungry. (said by a woman)"],
        ['Вода, ве молам.', 'Voda, ve molam.', 'Water, please.'],
        ['Се гледаме утре!', 'Se gledame utre!', 'See you tomorrow!'],
        ['Многу е вкусно!', 'Mnogu e vkusno!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Марија е гладна', en: 'Marija is hungry', lines: [
      ['Здраво~hello|!|Јас~I|се викам~am called|Марија~Marija|.', 'Zdravo! Jas se vikam Marija.', 'Hello! My name is Marija.'],
      ['Гладна~hungry|сум~I am|.', 'Gladna sum.', "I'm hungry."],
      ['Вода~water|и~and|леб~bread|,|ве молам~please|.', 'Voda i leb, ve molam.', 'Water and bread, please.'],
      ['Храната~the food|е~is|многу~very|вкусна~delicious|!|Благодарам~thank you|!', 'Hranata e mnogu vkusna! Blagodaram!', 'The food is very delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Macedonian Cyrillic guide',
    intro: [
      'Macedonian is written in the <b>Cyrillic</b> alphabet, with a few letters of its own such as <b>Ѓ</b>, <b>Ќ</b> and <b>Ѕ</b>.',
      'Spelling is very regular: each letter stands for one sound, and you read words just as they are written.'
    ],
    sections: [
      { title: 'Macedonian letters', items: [['Ј', 'j (as y in yes)'], ['Љ', 'lj'], ['Њ', 'nj'], ['Ѓ', 'gj (soft g)'], ['Ќ', 'ḱ (soft k)'], ['Ѕ', 'dz'], ['Џ', 'dž (as j in jam)'], ['Ч', 'č (ch)'], ['Ш', 'š (sh)'], ['Ж', 'ž (zh)'], ['Ц', 'c (ts)'], ['Х', 'h']] },
      { title: 'Common Cyrillic letters', items: [['А', 'a'], ['Б', 'b'], ['В', 'v'], ['Г', 'g'], ['Д', 'd'], ['Е', 'e'], ['З', 'z'], ['И', 'i'], ['К', 'k'], ['Л', 'l'], ['М', 'm'], ['Н', 'n'], ['О', 'o'], ['П', 'p'], ['Р', 'r'], ['С', 's'], ['Т', 't'], ['У', 'u']] }
    ]
  }
});
