/* Belarusian — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'be', name: 'Belarusian', native: 'Беларуская', speech: 'be-BY', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['прывітанне', 'pryvitannye', 'hello'],
        ['да пабачэння', 'da pabachennya', 'goodbye'],
        ['дзякуй', 'dzyakuy', 'thank you'],
        ['калі ласка', 'kali laska', 'please'],
        ['так', 'tak', 'yes'],
        ['не', 'nye', 'no'],
        ['прабачце', 'prabachtsye', 'sorry / excuse me'],
        ['добрай раніцы', 'dobray ranitsy', 'good morning'],
        ['дабранач', 'dabranach', 'good night'],
        ['сябар', 'syabar', 'friend'],
        ['я', 'ya', 'I'],
        ['ты', 'ty', 'you (informal)'],
        ['добры', 'dobry', 'good'],
        ['мужчына', 'muzhchyna', 'man'],
        ['жанчына', 'zhanchyna', 'woman']
      ],
      phrases: [
        ['Як справы?', 'Yak spravy?', 'How are you?'],
        ['Добра, дзякуй.', 'Dobra, dzyakuy.', "I'm fine, thank you."],
        ['Як цябе завуць?', 'Yak tsyabye zavuts?', 'What is your name?'],
        ['Мяне завуць Алеся.', 'Myanye zavuts Alesya.', 'My name is Alesia.'],
        ['Прыемна пазнаёміцца.', 'Pryyemna paznayomitstsa.', 'Nice to meet you.'],
        ['Я не разумею.', 'Ya nye razumeyu.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['адзін', 'adzin', 'one'],
        ['два', 'dva', 'two'],
        ['тры', 'try', 'three'],
        ['чатыры', 'chatyry', 'four'],
        ['пяць', 'pyats', 'five'],
        ['шэсць', 'shests', 'six'],
        ['сем', 'syem', 'seven'],
        ['восем', 'vosyem', 'eight'],
        ['дзевяць', 'dzyevyats', 'nine'],
        ['дзесяць', 'dzyesyats', 'ten'],
        ['вада', 'vada', 'water'],
        ['ежа', 'yezha', 'food'],
        ['смачны', 'smachny', 'delicious / tasty'],
        ['хлеб', 'khlyeb', 'bread'],
        ['сёння', 'syonnya', 'today'],
        ['заўтра', 'zawtra', 'tomorrow']
      ],
      phrases: [
        ['Колькі гэта каштуе?', 'Kolki heta kashtuye?', 'How much is it?'],
        ['Дзе туалет?', 'Dzye tualyet?', 'Where is the toilet?'],
        ['Я галодная.', 'Ya halodnaya.', "I'm hungry. (said by a woman)"],
        ['Вады, калі ласка.', 'Vady, kali laska.', 'Water, please.'],
        ['Да заўтра!', 'Da zawtra!', 'See you tomorrow!'],
        ['Вельмі смачна!', 'Vyelmi smachna!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Алеся галодная', en: 'Alesia is hungry', lines: [
      ['Прывітанне~hello|!|Мяне~me|завуць~(they) call|Алеся~Alesia|.', 'Pryvitannye! Myanye zavuts Alesya.', 'Hello! My name is Alesia.'],
      ['Я~I|галодная~hungry|.', 'Ya halodnaya.', "I'm hungry."],
      ['Вады~(some) water|і~and|хлеба~(some) bread|,|калі ласка~please|.', 'Vady i khlyeba, kali laska.', 'Water and bread, please.'],
      ['Ежа~the food|вельмі~very|смачная~delicious|!|Дзякуй~thank you|!', 'Yezha vyelmi smachnaya! Dzyakuy!', 'The food is very delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Belarusian Cyrillic guide',
    intro: [
      'Belarusian is written in the <b>Cyrillic</b> alphabet. It looks like Russian, but has its own letters, such as <b>Ў</b> and <b>І</b>.',
      'Belarusian spelling follows pronunciation closely: unstressed o is written as <b>а</b>.'
    ],
    sections: [
      { title: 'Belarusian letters', items: [['Ў', 'w (short u)'], ['І', 'i'], ['Ы', 'y (deep i)'], ['Э', 'e'], ['Е', 'ye'], ['Ё', 'yo'], ['Я', 'ya'], ['Ю', 'yu'], ['Г', 'h'], ['Ц', 'ts']] },
      { title: 'Common Cyrillic letters', items: [['А', 'a'], ['Б', 'b'], ['В', 'v'], ['Д', 'd'], ['Ж', 'zh'], ['З', 'z'], ['К', 'k'], ['Л', 'l'], ['М', 'm'], ['Н', 'n'], ['О', 'o'], ['П', 'p'], ['Р', 'r'], ['С', 's'], ['Т', 't'], ['Х', 'kh'], ['Ч', 'ch'], ['Ш', 'sh']] }
    ]
  }
});
