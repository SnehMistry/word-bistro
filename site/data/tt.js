/* Tatar — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'tt', name: 'Tatar', native: 'Татарча', speech: 'tt-RU', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['сәлам', 'sälam', 'hello'],
        ['сау булыгыз', 'saw bulığız', 'goodbye'],
        ['рәхмәт', 'räxmät', 'thank you'],
        ['зинһар', 'zinhar', 'please'],
        ['әйе', 'äye', 'yes'],
        ['юк', 'yuq', 'no'],
        ['гафу итегез', 'ğafu itegez', 'sorry / excuse me'],
        ['хәерле иртә', 'xäyerle irtä', 'good morning'],
        ['хәерле төн', 'xäyerle tön', 'good night'],
        ['дус', 'dus', 'friend'],
        ['мин', 'min', 'I'],
        ['син', 'sin', 'you (informal)'],
        ['әйбәт', 'äybät', 'good'],
        ['ир', 'ir', 'man'],
        ['хатын', 'xatın', 'woman']
      ],
      phrases: [
        ['Хәлләр ничек?', 'Xällär niçek?', 'How are you?'],
        ['Әйбәт, рәхмәт.', 'Äybät, räxmät.', "I'm fine, thank you."],
        ['Исемең ничек?', 'İsemeñ niçek?', 'What is your name?'],
        ['Минем исемем Алсу.', 'Minem isemem Alsu.', 'My name is Alsu.'],
        ['Танышуыма шатмын.', 'Tanışuıma şatmın.', 'Nice to meet you.'],
        ['Мин аңламыйм.', 'Min añlamıym.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['бер', 'ber', 'one'],
        ['ике', 'ike', 'two'],
        ['өч', 'öç', 'three'],
        ['дүрт', 'dürt', 'four'],
        ['биш', 'biş', 'five'],
        ['алты', 'altı', 'six'],
        ['җиде', 'cide', 'seven'],
        ['сигез', 'sigez', 'eight'],
        ['тугыз', 'tuğız', 'nine'],
        ['ун', 'un', 'ten'],
        ['су', 'su', 'water'],
        ['икмәк', 'ikmäk', 'bread'],
        ['чәй', 'çäy', 'tea'],
        ['тәмле', 'tämle', 'delicious / tasty'],
        ['өчпочмак', 'öçpoçmaq', 'triangle pie (Tatar pastry)'],
        ['бүген', 'bügen', 'today'],
        ['иртәгә', 'irtägä', 'tomorrow']
      ],
      phrases: [
        ['Күпме тора?', 'Küpme tora?', 'How much is it?'],
        ['Мин ачыктым.', 'Min açıqtım.', "I'm hungry."],
        ['Су бирегез әле.', 'Su biregez äle.', 'Water, please. (lit. please give water)'],
        ['Бик тәмле!', 'Bik tämle!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'Алсу ачыккан', en: 'Alsu is hungry', lines: [
      ['Сәлам~hello|!|Минем~my|исемем~name|Алсу~Alsu|.', 'Sälam! Minem isemem Alsu.', 'Hello! My name is Alsu.'],
      ['Мин~I|ачыктым~got hungry|.', 'Min açıqtım.', "I'm hungry."],
      ['Чәй~tea|һәм~and|икмәк~bread|,|зинһар~please|.', 'Çäy häm ikmäk, zinhar.', 'Tea and bread, please.'],
      ['Бик~very|тәмле~delicious|!|Рәхмәт~thank you|!', 'Bik tämle! Räxmät!', "It's delicious! Thank you!"]
    ] }
  ],
  script: {
    title: 'Tatar Cyrillic guide',
    intro: [
      'Tatar is written in the <b>Cyrillic</b> alphabet with six extra letters for Tatar sounds. The romanisation here follows the Tatar Latin alphabet.',
      'Most letters are read like Russian Cyrillic. Learn the extra letters first.'
    ],
    sections: [
      { title: 'Tatar letters', items: [['Ә', 'ä (as in cat)'], ['Ө', 'ö'], ['Ү', 'ü'], ['Җ', 'c (as j in jam)'], ['Ң', 'ñ (ng)'], ['Һ', 'h']] },
      { title: 'Common Cyrillic letters', items: [['А', 'a'], ['Б', 'b'], ['В', 'v / w'], ['Г', 'g / ğ'], ['Д', 'd'], ['Е', 'e / ye'], ['З', 'z'], ['И', 'i'], ['К', 'k / q'], ['Л', 'l'], ['М', 'm'], ['Н', 'n'], ['О', 'o'], ['Р', 'r'], ['С', 's'], ['Т', 't'], ['Х', 'x (kh)'], ['Ч', 'ç (ch)'], ['Ш', 'ş (sh)'], ['Ы', 'ı (deep i)']] }
    ]
  }
});
