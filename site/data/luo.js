/* Dholuo (Luo of Kenya) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'luo', name: 'Dholuo', native: 'Dholuo', speech: 'luo-KE', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['misawa', 'hello'],
        ['oriti', 'goodbye'],
        ['erokamano', 'thank you'],
        ['ee', 'yes'],
        ['ooyo', 'no'],
        ["ng'wona", 'sorry / forgive me'],
        ['oyawore', 'good morning'],
        ['oimore', 'good evening'],
        ['osiep', 'friend'],
        ['an', 'I / me'],
        ['in', 'you'],
        ['ber', 'good'],
        ['dichwo', 'man'],
        ['dhako', 'woman'],
        ['ahinya', 'very / a lot']
      ],
      phrases: [
        ['Idhi nade?', 'How are you? (lit. how are you going?)'],
        ['Adhi maber, erokamano.', "I'm fine, thank you."],
        ["Nyingi en ng'a?", 'What is your name?'],
        ['Nyinga en Otieno.', 'My name is Otieno.'],
        ['Ok awinj.', "I don't understand. (lit. I don't hear)"],
        ['Erokamano ahinya!', 'Thank you very much!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['achiel', 'one'],
        ['ariyo', 'two'],
        ['adek', 'three'],
        ["ang'wen", 'four'],
        ['abich', 'five'],
        ['auchiel', 'six'],
        ['abiriyo', 'seven'],
        ['aboro', 'eight'],
        ['ochiko', 'nine'],
        ['apar', 'ten'],
        ['pi', 'water'],
        ['chiemo', 'food'],
        ['mit', 'delicious / tasty'],
        ['kawuono', 'today'],
        ['kiny', 'tomorrow']
      ],
      phrases: [
        ['Nengo en adi?', 'How much is it? (lit. the price is how much?)'],
        ['Choo ni kanye?', 'Where is the toilet?'],
        ['Kech kaya.', "I'm hungry. (lit. hunger is biting me)"],
        ['Miya pi.', 'Give me water.'],
        ['Mit ahinya!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'Kech kayo Otieno', en: 'Otieno is hungry', lines: [
      ['Misawa~hello|!|Nyinga~my name|en~is|Otieno~Otieno|.', 'Hello! My name is Otieno.'],
      ['Kech~hunger|kaya~bites me|.', "I'm hungry."],
      ['Miya~give me|pi~water|.', 'Give me water.'],
      ['Chiemo~food|mit~tasty|ahinya~very|!|Erokamano~thank you|!', 'The food is very tasty! Thank you!']
    ] }
  ]
});
