/* Persian (Iranian Farsi) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'fa', name: 'Persian', native: 'فارسی', speech: 'fa-IR', dir: 'rtl', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['سلام', 'salaam', 'hello'],
        ['خداحافظ', 'khodaahaafez', 'goodbye'],
        ['ممنون', 'mamnoon', 'thank you'],
        ['مرسی', 'merci', 'thanks (casual)'],
        ['لطفاً', 'lotfan', 'please'],
        ['بله', 'bale', 'yes'],
        ['نه', 'na', 'no'],
        ['ببخشید', 'bebakhshid', 'sorry / excuse me'],
        ['صبح بخیر', 'sobh bekheyr', 'good morning'],
        ['شب بخیر', 'shab bekheyr', 'good night'],
        ['دوست', 'doost', 'friend'],
        ['من', 'man', 'I'],
        ['شما', 'shomaa', 'you (polite)'],
        ['تو', 'to', 'you (informal)'],
        ['خوب', 'khoob', 'good'],
        ['مرد', 'mard', 'man'],
        ['زن', 'zan', 'woman']
      ],
      phrases: [
        ['حال شما چطور است؟', 'haal-e shomaa chetor ast?', 'How are you?'],
        ['خوبم، ممنون.', 'khoobam, mamnoon.', "I'm fine, thank you."],
        ['اسم شما چیست؟', 'esm-e shomaa chist?', 'What is your name?'],
        ['اسم من علی است.', 'esm-e man Ali ast.', 'My name is Ali.'],
        ['خوشبختم.', 'khoshbakhtam.', "Nice to meet you. (lit. I'm fortunate)"],
        ['نمی‌فهمم.', 'nemifahmam.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['یک', 'yek', 'one'],
        ['دو', 'do', 'two'],
        ['سه', 'se', 'three'],
        ['چهار', 'chahaar', 'four'],
        ['پنج', 'panj', 'five'],
        ['شش', 'shesh', 'six'],
        ['هفت', 'haft', 'seven'],
        ['هشت', 'hasht', 'eight'],
        ['نُه', 'noh', 'nine'],
        ['ده', 'dah', 'ten'],
        ['آب', 'aab', 'water'],
        ['غذا', 'ghazaa', 'food'],
        ['خوشمزه', 'khoshmazze', 'delicious'],
        ['نان', 'naan', 'bread'],
        ['چای', 'chaay', 'tea'],
        ['امروز', 'emrooz', 'today'],
        ['فردا', 'fardaa', 'tomorrow']
      ],
      phrases: [
        ['قیمتش چند است؟', 'gheymatash chand ast?', 'How much is it?'],
        ['دستشویی کجاست؟', 'dastshooyi kojaast?', 'Where is the toilet?'],
        ['گرسنه‌ام.', 'gorosne-am.', "I'm hungry."],
        ['لطفاً آب بدهید.', 'lotfan aab bedahid.', 'Water, please. (lit. please give water)'],
        ['تا فردا!', 'taa fardaa!', 'See you tomorrow! (lit. until tomorrow)'],
        ['خیلی خوشمزه است!', 'kheyli khoshmazze ast!', "It's delicious! (lit. it's very tasty)"]
      ] }
  ],
  stories: [
    { title: 'علی گرسنه است', en: 'Ali is hungry', lines: [
      ['سلام~hello|!|اسم~name|من~my|علی~Ali|است~is|.', 'Salaam! Esm-e man Ali ast.', 'Hello! My name is Ali.'],
      ['گرسنه‌ام~I am hungry|.', 'Gorosne-am.', "I'm hungry."],
      ['لطفاً~please|آب~water|بدهید~give|.', 'Lotfan aab bedahid.', 'Water, please.'],
      ['غذا~the food|خیلی~very|خوشمزه~delicious|است~is|!|ممنون~thank you|!', 'Ghazaa kheyli khoshmazze ast! Mamnoon!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Persian script guide',
    intro: [
      'Persian is written in the <b>Arabic script</b> with four extra letters, from <b>right to left</b>. Most letters join to the next one, so their shape changes a little inside a word.',
      'Short vowels are usually not written. Long vowels use the letters ا (aa), و (oo / o) and ی (i / y).'
    ],
    sections: [
      { title: 'Letters', items: [['ا', 'alef: a / aa'], ['ب', 'b'], ['ت', 't'], ['ج', 'j'], ['خ', 'kh'], ['د', 'd'], ['ر', 'r'], ['ز', 'z'], ['س', 's'], ['ش', 'sh'], ['ف', 'f'], ['ق', 'gh / q'], ['ک', 'k'], ['ل', 'l'], ['م', 'm'], ['ن', 'n'], ['و', 'v / oo / o'], ['ه', 'h'], ['ی', 'y / i']] },
      { title: 'The four Persian letters', items: [['پ', 'p (as in پنج panj, five)'], ['چ', 'ch (as in چای chaay, tea)'], ['ژ', 'zh (the "s" in pleasure)'], ['گ', 'g (as in گرسنه gorosne, hungry)']] }
    ]
  }
});
