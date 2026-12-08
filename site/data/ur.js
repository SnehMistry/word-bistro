/* Urdu — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ur', name: 'Urdu', native: 'اردو', speech: 'ur-PK', dir: 'rtl', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['السلام علیکم', 'assalam-o-alaikum', 'hello (lit. peace be upon you)'],
        ['خدا حافظ', 'khuda hafiz', 'goodbye'],
        ['شکریہ', 'shukriya', 'thank you'],
        ['براہ مہربانی', 'barah-e-mehrbani', 'please'],
        ['جی ہاں', 'ji haan', 'yes'],
        ['نہیں', 'nahin', 'no / not'],
        ['معاف کیجیے', 'maaf kijiye', 'sorry / excuse me'],
        ['صبح بخیر', 'subah bakhair', 'good morning'],
        ['شب بخیر', 'shab bakhair', 'good night'],
        ['دوست', 'dost', 'friend'],
        ['میں', 'main', 'I'],
        ['آپ', 'aap', 'you (polite)'],
        ['اچھا', 'achchha', 'good'],
        ['آدمی', 'aadmi', 'man'],
        ['عورت', 'aurat', 'woman']
      ],
      phrases: [
        ['آپ کیسے ہیں؟', 'aap kaise hain?', 'How are you? (to a man)'],
        ['میں ٹھیک ہوں، شکریہ۔', 'main theek hoon, shukriya.', "I'm fine, thank you."],
        ['آپ کا نام کیا ہے؟', 'aap ka naam kya hai?', 'What is your name?'],
        ['میرا نام علی ہے۔', 'mera naam Ali hai.', 'My name is Ali.'],
        ['آپ سے مل کر خوشی ہوئی۔', 'aap se mil kar khushi hui.', 'Nice to meet you.'],
        ['مجھے سمجھ نہیں آئی۔', 'mujhe samajh nahin aayi.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ایک', 'ek', 'one'],
        ['دو', 'do', 'two'],
        ['تین', 'teen', 'three'],
        ['چار', 'chaar', 'four'],
        ['پانچ', 'paanch', 'five'],
        ['چھ', 'chhe', 'six'],
        ['سات', 'saat', 'seven'],
        ['آٹھ', 'aath', 'eight'],
        ['نو', 'nau', 'nine'],
        ['دس', 'das', 'ten'],
        ['پانی', 'paani', 'water'],
        ['کھانا', 'khaana', 'food'],
        ['مزیدار', 'mazedaar', 'delicious'],
        ['آج', 'aaj', 'today'],
        ['کل', 'kal', 'tomorrow (also: yesterday)']
      ],
      phrases: [
        ['یہ کتنے کا ہے؟', 'yeh kitne ka hai?', 'How much is it?'],
        ['ٹوائلٹ کہاں ہے؟', 'toilet kahan hai?', 'Where is the toilet?'],
        ['مجھے بھوک لگی ہے۔', 'mujhe bhook lagi hai.', "I'm hungry."],
        ['براہ مہربانی پانی دیجیے۔', 'barah-e-mehrbani paani dijiye.', 'Water, please.'],
        ['کل ملتے ہیں!', 'kal milte hain!', 'See you tomorrow!'],
        ['بہت مزیدار ہے!', 'bahut mazedaar hai!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'علی کو بھوک لگی ہے', en: 'Ali is hungry', lines: [
      ['السلام علیکم~hello|!|میرا~my|نام~name|علی~Ali|ہے~is|۔', 'Assalam-o-alaikum! Mera naam Ali hai.', 'Hello! My name is Ali.'],
      ['مجھے~to me|بھوک~hunger|لگی ہے~is felt|۔', 'Mujhe bhook lagi hai.', "I'm hungry."],
      ['براہ مہربانی~please|پانی~water|دیجیے~give|۔', 'Barah-e-mehrbani paani dijiye.', 'Water, please.'],
      ['کھانا~the food|بہت~very|مزیدار~delicious|ہے~is|!|شکریہ~thank you|!', 'Khaana bahut mazedaar hai! Shukriya!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Urdu script guide',
    intro: [
      'Urdu is written in a form of the <b>Arabic script</b> called <i>Nastaliq</i>, from <b>right to left</b>. Most letters join to the next one, so their shape changes a little inside a word.',
      'Short vowels are usually not written. Long vowels use the letters ا (aa), و (oo / o) and ی / ے (ee / e).'
    ],
    sections: [
      { title: 'Letters (part 1)', items: [['ا', 'alif: a / aa'], ['ب', 'b'], ['پ', 'p'], ['ت', 't (soft)'], ['ٹ', 't (hard)'], ['ج', 'j'], ['چ', 'ch'], ['ح', 'h'], ['خ', 'kh'], ['د', 'd (soft)'], ['ڈ', 'd (hard)'], ['ر', 'r'], ['ز', 'z'], ['س', 's'], ['ش', 'sh']] },
      { title: 'Letters (part 2)', items: [['ف', 'f'], ['ق', 'q'], ['ک', 'k'], ['گ', 'g'], ['ل', 'l'], ['م', 'm'], ['ن', 'n'], ['و', 'v / oo / o'], ['ہ', 'h'], ['ھ', 'h (breathy, as in کھ kh)'], ['ی', 'y / ee'], ['ے', 'e (at word end)']] }
    ]
  }
});
