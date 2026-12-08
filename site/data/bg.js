/* Bulgarian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Romanisation: official Bulgarian streamlined system (ъ = a, ж = zh, щ = sht). */
WordBistro.addLanguage({
  code: 'bg', name: 'Bulgarian', native: 'Български', speech: 'bg-BG', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['здравей', 'zdravey', 'hello (informal)'],
        ['довиждане', 'dovizhdane', 'goodbye'],
        ['благодаря', 'blagodarya', 'thank you'],
        ['моля', 'molya', 'please'],
        ['да', 'da', 'yes'],
        ['не', 'ne', 'no'],
        ['извинете', 'izvinete', 'sorry / excuse me'],
        ['добро утро', 'dobro utro', 'good morning'],
        ['лека нощ', 'leka nosht', 'good night'],
        ['приятел', 'priyatel', 'friend'],
        ['аз', 'az', 'I'],
        ['ти', 'ti', 'you (informal)'],
        ['добър', 'dobar', 'good'],
        ['мъж', 'mazh', 'man'],
        ['жена', 'zhena', 'woman']
      ],
      phrases: [
        ['Как си?', 'Kak si?', 'How are you?'],
        ['Добре съм, благодаря.', 'Dobre sam, blagodarya.', "I'm fine, thank you."],
        ['Как се казваш?', 'Kak se kazvash?', 'What is your name?'],
        ['Казвам се Иван.', 'Kazvam se Ivan.', 'My name is Ivan.'],
        ['Приятно ми е.', 'Priyatno mi e.', 'Nice to meet you.'],
        ['Не разбирам.', 'Ne razbiram.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['едно', 'edno', 'one'],
        ['две', 'dve', 'two'],
        ['три', 'tri', 'three'],
        ['четири', 'chetiri', 'four'],
        ['пет', 'pet', 'five'],
        ['шест', 'shest', 'six'],
        ['седем', 'sedem', 'seven'],
        ['осем', 'osem', 'eight'],
        ['девет', 'devet', 'nine'],
        ['десет', 'deset', 'ten'],
        ['вода', 'voda', 'water'],
        ['храна', 'hrana', 'food'],
        ['вкусно', 'vkusno', 'delicious / tasty'],
        ['хляб', 'hlyab', 'bread'],
        ['днес', 'dnes', 'today'],
        ['утре', 'utre', 'tomorrow']
      ],
      phrases: [
        ['Колко струва?', 'Kolko struva?', 'How much is it?'],
        ['Къде е тоалетната?', 'Kade e toaletnata?', 'Where is the toilet?'],
        ['Гладен съм.', 'Gladen sam.', "I'm hungry. (said by a man)"],
        ['Вода, моля.', 'Voda, molya.', 'Water, please.'],
        ['До утре!', 'Do utre!', 'See you tomorrow!'],
        ['Много е вкусно!', 'Mnogo e vkusno!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Иван е гладен', en: 'Ivan is hungry', lines: [
      ['Здравей~hello|!|Казвам се~my name is|Иван~Ivan|.', 'Zdravey! Kazvam se Ivan.', 'Hello! My name is Ivan.'],
      ['Гладен~hungry|съм~I am|.', 'Gladen sam.', "I'm hungry."],
      ['Вода~water|и~and|хляб~bread|,|моля~please|.', 'Voda i hlyab, molya.', 'Water and bread, please.'],
      ['Храната~the food|е~is|много~very|вкусна~delicious|!|Благодаря~thank you|!', 'Hranata e mnogo vkusna! Blagodarya!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Bulgarian Cyrillic guide',
    intro: [
      'Bulgarian is written in the <b>Cyrillic</b> alphabet (30 letters), which was first developed in Bulgaria. Words are read the way they are written.',
      'Watch out for letters that look Latin but aren\'t: <b>В</b> = v, <b>Н</b> = n, <b>Р</b> = r, <b>С</b> = s.'
    ],
    sections: [
      { title: 'Letters that look like Latin', items: [['А', 'a'], ['Е', 'e'], ['К', 'k'], ['М', 'm'], ['О', 'o'], ['Т', 't'], ['В', 'v'], ['Н', 'n'], ['Р', 'r'], ['С', 's'], ['У', 'u'], ['Х', 'h']] },
      { title: 'New letters', items: [['Б', 'b'], ['Г', 'g'], ['Д', 'd'], ['Ж', 'zh'], ['З', 'z'], ['И', 'i'], ['Й', 'y'], ['Л', 'l'], ['П', 'p'], ['Ф', 'f'], ['Ц', 'ts'], ['Ч', 'ch'], ['Ш', 'sh'], ['Щ', 'sht'], ['Ъ', 'a (as in about)'], ['Ь', 'soft sign'], ['Ю', 'yu'], ['Я', 'ya']] }
    ]
  }
});
