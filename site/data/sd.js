/* Sindhi — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'sd', name: 'Sindhi', native: 'سنڌي', speech: 'sd-PK', dir: 'rtl', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['السلام عليڪم', 'assalam alaikum', 'hello (lit. peace be upon you)'],
        ['خدا حافظ', 'khuda hafiz', 'goodbye'],
        ['مهرباني', 'meharbani', 'thank you (lit. kindness)'],
        ['مهرباني ڪري', 'meharbani kari', 'please'],
        ['ها', 'haa', 'yes'],
        ['نه', 'na', 'no / not'],
        ['معاف ڪجو', 'maaf kajo', 'sorry / excuse me'],
        ['صبح بخير', 'subah bakhair', 'good morning'],
        ['شب بخير', 'shab bakhair', 'good night'],
        ['دوست', 'dost', 'friend'],
        ['مان', 'maan', 'I'],
        ['توهان', 'tavhaan', 'you (polite)'],
        ['سٺو', 'sutho', 'good'],
        ['مرد', 'mard', 'man'],
        ['عورت', 'aurat', 'woman']
      ],
      phrases: [
        ['توهان ڪيئن آهيو؟', 'tavhaan keean aahiyo?', 'How are you?'],
        ['مان ٺيڪ آهيان، مهرباني.', 'maan theek aahiyaan, meharbani.', "I'm fine, thank you."],
        ['توهان جو نالو ڇا آهي؟', 'tavhaan jo naalo chha aahe?', 'What is your name?'],
        ['منهنجو نالو علي آهي.', 'munhinjo naalo Ali aahe.', 'My name is Ali.'],
        ['توهان سان ملي خوشي ٿي.', 'tavhaan saan mili khushi thee.', 'Nice to meet you.']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['هڪ', 'hik', 'one'],
        ['ٻه', 'ba', 'two'],
        ['ٽي', 'tre', 'three'],
        ['چار', 'chaar', 'four'],
        ['پنج', 'panj', 'five'],
        ['ڇهه', 'chhah', 'six'],
        ['ست', 'sat', 'seven'],
        ['اٺ', 'ath', 'eight'],
        ['نو', 'nav', 'nine'],
        ['ڏهه', 'dah', 'ten'],
        ['پاڻي', 'paani', 'water'],
        ['کاڌو', 'khaadho', 'food'],
        ['مزيدار', 'mazedaar', 'delicious'],
        ['چانور', 'chaanvar', 'rice'],
        ['اڄ', 'aj', 'today'],
        ['سڀاڻي', 'sabhaani', 'tomorrow']
      ],
      phrases: [
        ['هن جي قيمت ڪيتري آهي؟', 'hin ji qeemat ketri aahe?', 'How much is it? (lit. what is its price?)'],
        ['ٽوائليٽ ڪٿي آهي؟', 'toilet kithe aahe?', 'Where is the toilet?'],
        ['مون کي بک لڳي آهي.', 'mun khe bukh lagi aahe.', "I'm hungry."],
        ['مهرباني ڪري پاڻي ڏيو.', 'meharbani kari paani diyo.', 'Water, please.'],
        ['سڀاڻي ملنداسين!', 'sabhaani milandaaseen!', 'See you tomorrow!'],
        ['ڏاڍو مزيدار آهي!', 'daadho mazedaar aahe!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'علي کي بک لڳي آهي', en: 'Ali is hungry', lines: [
      ['السلام عليڪم~hello|!|منهنجو~my|نالو~name|علي~Ali|آهي~is|.', 'Assalam alaikum! Munhinjo naalo Ali aahe.', 'Hello! My name is Ali.'],
      ['مون کي~to me|بک~hunger|لڳي~felt|آهي~is|.', 'Mun khe bukh lagi aahe.', "I'm hungry."],
      ['مهرباني ڪري~please|پاڻي~water|ڏيو~give|.', 'Meharbani kari paani diyo.', 'Water, please.'],
      ['کاڌو~the food|ڏاڍو~very|مزيدار~delicious|آهي~is|!|مهرباني~thank you|!', 'Khaadho daadho mazedaar aahe! Meharbani!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Sindhi script guide',
    intro: [
      'Sindhi in Pakistan is written in a form of the <b>Arabic script</b>, from <b>right to left</b>. It has more letters than Urdu (52 in all), many made by adding dots to familiar shapes.',
      'Watch out: in Sindhi <b>ڪ</b> is <i>k</i> while <b>ک</b> is <i>kh</i>. Short vowels are usually not written.'
    ],
    sections: [
      { title: 'Common letters', items: [['ا', 'alif: a / aa'], ['ب', 'b'], ['پ', 'p'], ['ت', 't'], ['ج', 'j'], ['چ', 'ch'], ['د', 'd'], ['ر', 'r'], ['س', 's'], ['ش', 'sh'], ['ڪ', 'k'], ['ک', 'kh'], ['گ', 'g'], ['ل', 'l'], ['م', 'm'], ['ن', 'n'], ['و', 'v / oo / o'], ['ه', 'h'], ['ي', 'y / ee']] },
      { title: 'Special Sindhi letters', items: [['ٻ', 'bb (implosive b)'], ['ڄ', 'jj (implosive j)'], ['ڳ', 'gg (implosive g)'], ['ڏ', 'dd (implosive d)'], ['ڃ', 'ny'], ['ڱ', 'ng'], ['ڻ', 'n (hard / retroflex)'], ['ٽ', 't (hard)'], ['ٺ', 'th (hard, breathy)'], ['ڊ', 'd (hard)'], ['ڌ', 'dh'], ['ڀ', 'bh'], ['ٿ', 'th (soft, breathy)'], ['ڇ', 'chh'], ['ڦ', 'ph']] }
    ]
  }
});
