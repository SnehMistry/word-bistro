/* Kyrgyz — Word Bistro Tasting Menu data file (Cyrillic). Not yet checked by a native speaker.
   Romanisation: simple learner style (ө = ö, ү = ü, ң = ng, ж = j, ы = y, х = kh). */
WordBistro.addLanguage({
  code: 'ky', name: 'Kyrgyz', native: 'Кыргызча', speech: 'ky-KG', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['саламатсызбы', 'salamatsyzby', 'hello (polite)'],
        ['салам', 'salam', 'hi (informal)'],
        ['кош болуңуз', 'kosh bolunguz', 'goodbye (polite)'],
        ['рахмат', 'rakhmat', 'thank you'],
        ['сураныч', 'suranych', 'please'],
        ['ооба', 'ooba', 'yes'],
        ['жок', 'jok', 'no'],
        ['кечиресиз', 'kechiresiz', 'sorry / excuse me'],
        ['кутман таң', 'kutman tang', 'good morning'],
        ['дос', 'dos', 'friend'],
        ['мен', 'men', 'I'],
        ['сиз', 'siz', 'you (polite)'],
        ['сен', 'sen', 'you (informal)'],
        ['жакшы', 'jakshy', 'good / fine'],
        ['эркек', 'erkek', 'man'],
        ['аял', 'ayal', 'woman']
      ],
      phrases: [
        ['Кандайсыз?', 'Kandaysyz?', 'How are you?'],
        ['Жакшы, рахмат.', 'Jakshy, rakhmat.', "I'm fine, thank you."],
        ['Атыңыз ким?', 'Atyngyz kim?', 'What is your name?'],
        ['Менин атым Айгүл.', 'Menin atym Aigül.', 'My name is Aigul.'],
        ['Таанышканыма кубанычтамын.', 'Taanyshkanyma kubanychtamyn.', 'Nice to meet you.'],
        ['Түшүнбөйм.', 'Tüshünböym.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['бир', 'bir', 'one'],
        ['эки', 'eki', 'two'],
        ['үч', 'üch', 'three'],
        ['төрт', 'tört', 'four'],
        ['беш', 'besh', 'five'],
        ['алты', 'alty', 'six'],
        ['жети', 'jeti', 'seven'],
        ['сегиз', 'segiz', 'eight'],
        ['тогуз', 'toguz', 'nine'],
        ['он', 'on', 'ten'],
        ['суу', 'suu', 'water'],
        ['тамак', 'tamak', 'food'],
        ['даамдуу', 'daamduu', 'delicious / tasty'],
        ['нан', 'nan', 'bread'],
        ['чай', 'chay', 'tea'],
        ['бүгүн', 'bügün', 'today'],
        ['эртең', 'erteng', 'tomorrow']
      ],
      phrases: [
        ['Бул канча турат?', 'Bul kancha turat?', 'How much is it?'],
        ['Даараткана кайда?', 'Daaratkana kayda?', 'Where is the toilet?'],
        ['Курсагым ачты.', 'Kursagym achty.', "I'm hungry. (lit. my stomach is empty)"],
        ['Суу бериңизчи.', 'Suu beringizchi.', 'Water, please. (lit. please give water)'],
        ['Эртеңге чейин!', 'Ertengge cheyin!', 'See you tomorrow! (lit. until tomorrow)'],
        ['Абдан даамдуу!', 'Abdan daamduu!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'Айгүлдүн курсагы ачты', en: 'Aigul is hungry', lines: [
      ['Салам~hi|!|Менин~my|атым~name|Айгүл~Aigul|.', 'Salam! Menin atym Aigül.', 'Hi! My name is Aigul.'],
      ['Курсагым~my stomach|ачты~is empty (= hungry)|.', 'Kursagym achty.', "I'm hungry."],
      ['Суу~water|жана~and|нан~bread|бериңизчи~please give|.', 'Suu jana nan beringizchi.', 'Water and bread, please.'],
      ['Тамак~the food|абдан~very|даамдуу~tasty|!|Рахмат~thank you|!', 'Tamak abdan daamduu! Rakhmat!', 'The food is very tasty! Thank you!']
    ] }
  ],
  script: {
    title: 'Kyrgyz Cyrillic guide',
    intro: [
      'Kyrgyz is written in the <b>Cyrillic</b> alphabet with three extra letters: <b>Ң</b>, <b>Ө</b> and <b>Ү</b>.',
      'Most letters are read like Russian Cyrillic. Long vowels are written double, as in <b>суу</b> (suu, water).'
    ],
    sections: [
      { title: 'Vowels (incl. the extra Ө and Ү)', items: [['А а', 'a'], ['Э э', 'e'], ['Е е', 'e / ye'], ['И и', 'i'], ['Ы ы', 'y (deep i)'], ['О о', 'o'], ['У у', 'u'], ['Ө ө', 'ö (as in German schön)'], ['Ү ү', 'ü (as in German für)']] },
      { title: 'Consonants (incl. the extra Ң)', items: [['Б б', 'b'], ['Г г', 'g'], ['Д д', 'd'], ['Ж ж', 'j'], ['З з', 'z'], ['Й й', 'y'], ['К к', 'k'], ['Л л', 'l'], ['М м', 'm'], ['Н н', 'n'], ['Ң ң', 'ng'], ['Р р', 'r'], ['С с', 's'], ['Т т', 't'], ['Ч ч', 'ch'], ['Ш ш', 'sh']] }
    ]
  }
});
