/* Mongolian (Khalkha) — Word Bistro Tasting Menu data file (Cyrillic). Not yet checked by a native speaker.
   Romanisation: simple learner style (ө = ö, ү = ü, х = kh, ж = j, ц = ts, ы = y, й = i). */
WordBistro.addLanguage({
  code: 'mn', name: 'Mongolian', native: 'Монгол', speech: 'mn-MN', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['сайн байна уу', 'sain baina uu', 'hello (lit. are you well?)'],
        ['баяртай', 'bayartai', 'goodbye'],
        ['баярлалаа', 'bayarlalaa', 'thank you'],
        ['гуйя', 'guiya', 'please (lit. I ask)'],
        ['тийм', 'tiim', 'yes'],
        ['үгүй', 'ügüi', 'no'],
        ['уучлаарай', 'uuchlaarai', 'sorry / excuse me'],
        ['өглөөний мэнд', 'öglöönii mend', 'good morning'],
        ['сайхан амраарай', 'saikhan amraarai', 'good night (lit. rest well)'],
        ['найз', 'naiz', 'friend'],
        ['би', 'bi', 'I'],
        ['та', 'ta', 'you (polite)'],
        ['чи', 'chi', 'you (informal)'],
        ['сайн', 'sain', 'good / well'],
        ['эрэгтэй', 'eregtei', 'man'],
        ['эмэгтэй', 'emegtei', 'woman']
      ],
      phrases: [
        ['Та сайн байна уу?', 'Ta sain baina uu?', 'How are you? (lit. are you well?)'],
        ['Сайн, баярлалаа.', 'Sain, bayarlalaa.', "I'm fine, thank you."],
        ['Таны нэр хэн бэ?', 'Tany ner khen be?', 'What is your name?'],
        ['Миний нэр Болд.', 'Minii ner Bold.', 'My name is Bold.'],
        ['Танилцсандаа баяртай байна.', 'Taniltssandaa bayartai baina.', 'Nice to meet you.'],
        ['Би ойлгохгүй байна.', 'Bi oilgokhgüi baina.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['нэг', 'neg', 'one'],
        ['хоёр', 'khoyor', 'two'],
        ['гурав', 'gurav', 'three'],
        ['дөрөв', 'döröv', 'four'],
        ['тав', 'tav', 'five'],
        ['зургаа', 'zurgaa', 'six'],
        ['долоо', 'doloo', 'seven'],
        ['найм', 'naim', 'eight'],
        ['ес', 'yes', 'nine'],
        ['арав', 'arav', 'ten'],
        ['ус', 'us', 'water'],
        ['хоол', 'khool', 'food'],
        ['амттай', 'amttai', 'delicious / tasty'],
        ['талх', 'talkh', 'bread'],
        ['цай', 'tsai', 'tea'],
        ['өнөөдөр', 'önöödör', 'today'],
        ['маргааш', 'margaash', 'tomorrow']
      ],
      phrases: [
        ['Энэ хэд вэ?', 'Ene khed ve?', 'How much is it?'],
        ['Бие засах газар хаана байна?', 'Bie zasakh gazar khaana baina?', 'Where is the toilet?'],
        ['Би өлсөж байна.', 'Bi ölsöj baina.', "I'm hungry."],
        ['Ус өгөөч.', 'Us ögööch.', 'Water, please. (lit. please give water)'],
        ['Маргааш уулзъя!', 'Margaash uulzya!', "See you tomorrow! (lit. let's meet tomorrow)"],
        ['Их амттай байна!', 'Ikh amttai baina!', "It's delicious! (lit. it is very tasty)"]
      ] }
  ],
  stories: [
    { title: 'Болд өлсөж байна', en: 'Bold is hungry', lines: [
      ['Сайн~well|байна~are|уу~(question) (= hello)|!|Миний~my|нэр~name|Болд~Bold|.', 'Sain baina uu! Minii ner Bold.', 'Hello! My name is Bold.'],
      ['Би~I|өлсөж~hungry|байна~am|.', 'Bi ölsöj baina.', "I'm hungry."],
      ['Ус~water|,|талх~bread|өгөөч~please give|.', 'Us, talkh ögööch.', 'Water and bread, please.'],
      ['Хоол~the food|их~very|амттай~tasty|байна~is|!|Баярлалаа~thank you|!', 'Khool ikh amttai baina! Bayarlalaa!', 'The food is very tasty! Thank you!']
    ] }
  ],
  script: {
    title: 'Mongolian Cyrillic guide',
    intro: [
      'Mongolian in Mongolia is written in the <b>Cyrillic</b> alphabet, with two extra vowels: <b>Ө</b> and <b>Ү</b>. (The traditional vertical Mongolian script is also taught and used.)',
      'Most letters are read like Russian Cyrillic. Long vowels are written double, as in <b>хоол</b> (khool, food).'
    ],
    sections: [
      { title: 'Vowels (incl. the extra Ө and Ү)', items: [['А а', 'a'], ['Э э', 'e'], ['И и', 'i'], ['О о', 'o'], ['У у', 'u'], ['Ө ө', 'ö (as in German schön)'], ['Ү ү', 'ü (as in German für)'], ['Е е', 'ye'], ['Ё ё', 'yo'], ['Ы ы', 'y (long i)']] },
      { title: 'Consonants', items: [['Б б', 'b'], ['В в', 'v'], ['Г г', 'g'], ['Д д', 'd'], ['Ж ж', 'j'], ['З з', 'z (dz)'], ['Й й', 'i (in ai, ui)'], ['Л л', 'l'], ['М м', 'm'], ['Н н', 'n'], ['Р р', 'r'], ['С с', 's'], ['Т т', 't'], ['Х х', 'kh (as in loch)'], ['Ц ц', 'ts'], ['Ч ч', 'ch'], ['Ш ш', 'sh']] }
    ]
  }
});
