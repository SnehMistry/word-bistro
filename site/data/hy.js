/* Armenian (Eastern) — Word Bistro Tasting Menu data file (Armenian script). Not yet checked by a native speaker.
   Romanisation: simple learner style (ը = ə, ու = u, ղ = gh, խ = kh, ժ = zh, ջ = j, ճ/չ = ch, ծ/ց = ts; aspiration not marked). */
WordBistro.addLanguage({
  code: 'hy', name: 'Armenian', native: 'Հայերեն', speech: 'hy-AM', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['բարև', 'barev', 'hello'],
        ['ցտեսություն', 'tstesutyun', 'goodbye'],
        ['շնորհակալություն', 'shnorhakalutyun', 'thank you'],
        ['խնդրում եմ', 'khndrum em', "please / you're welcome"],
        ['այո', 'ayo', 'yes'],
        ['ոչ', 'voch', 'no'],
        ['ներեցեք', 'neretsek', 'sorry / excuse me'],
        ['բարի լույս', 'bari luys', 'good morning'],
        ['բարի գիշեր', 'bari gisher', 'good night'],
        ['ընկեր', 'ənker', 'friend'],
        ['ես', 'yes', 'I'],
        ['դուք', 'duk', 'you (polite)'],
        ['դու', 'du', 'you (informal)'],
        ['լավ', 'lav', 'good / fine'],
        ['տղամարդ', 'tghamard', 'man'],
        ['կին', 'kin', 'woman']
      ],
      phrases: [
        ['Ինչպե՞ս եք։', 'Inchpes ek?', 'How are you?'],
        ['Լավ եմ, շնորհակալություն։', 'Lav em, shnorhakalutyun.', "I'm fine, thank you."],
        ['Ի՞նչ է ձեր անունը։', 'Inch e dzer anunə?', 'What is your name?'],
        ['Իմ անունը Անի է։', 'Im anunə Ani e.', 'My name is Ani.'],
        ['Ուրախ եմ ծանոթանալ։', 'Urakh em tsanotanal.', 'Nice to meet you. (lit. I am glad to meet)'],
        ['Չեմ հասկանում։', 'Chem haskanum.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['մեկ', 'mek', 'one'],
        ['երկու', 'yerku', 'two'],
        ['երեք', 'yerek', 'three'],
        ['չորս', 'chors', 'four'],
        ['հինգ', 'hing', 'five'],
        ['վեց', 'vets', 'six'],
        ['յոթ', 'yot', 'seven'],
        ['ութ', 'ut', 'eight'],
        ['ինը', 'inə', 'nine'],
        ['տասը', 'tasə', 'ten'],
        ['ջուր', 'jur', 'water'],
        ['ուտելիք', 'utelik', 'food'],
        ['համեղ', 'hamegh', 'delicious / tasty'],
        ['հաց', 'hats', 'bread'],
        ['թեյ', 'tey', 'tea'],
        ['այսօր', 'aysor', 'today'],
        ['վաղը', 'vaghə', 'tomorrow']
      ],
      phrases: [
        ['Ինչքա՞ն արժե։', 'Inchkan arzhe?', 'How much is it?'],
        ['Որտե՞ղ է զուգարանը։', 'Vortegh e zugaranə?', 'Where is the toilet?'],
        ['Սոված եմ։', 'Sovats em.', "I'm hungry."],
        ['Ջուր, խնդրում եմ։', 'Jur, khndrum em.', 'Water, please.'],
        ['Մինչև վաղը!', 'Minchev vaghə!', 'See you tomorrow! (lit. until tomorrow)'],
        ['Շատ համեղ է!', 'Shat hamegh e!', "It's delicious! (lit. it is very tasty)"]
      ] }
  ],
  stories: [
    { title: 'Անին սոված է', en: 'Ani is hungry', lines: [
      ['Բարև~hello|!|Իմ~my|անունը~the name|Անի~Ani|է~is|։', 'Barev! Im anunə Ani e.', 'Hello! My name is Ani.'],
      ['Ես~I|սոված~hungry|եմ~am|։', 'Yes sovats em.', "I'm hungry."],
      ['Ջուր~water|և~and|հաց~bread|,|խնդրում~asking (= please)|եմ~I am|։', 'Jur yev hats, khndrum em.', 'Water and bread, please.'],
      ['Ուտելիքը~the food|շատ~very|համեղ~tasty|է~is|։|Շնորհակալություն~thank you|։', 'Utelikə shat hamegh e. Shnorhakalutyun.', 'The food is very tasty. Thank you.']
    ] }
  ],
  script: {
    title: 'Armenian alphabet guide',
    intro: [
      'Armenian has its own <b>alphabet</b> of 38 letters, created in the 5th century and written left to right.',
      'The full stop looks like a colon: <b>։</b> A question is marked with <b>՞</b> placed over the stressed vowel of the question word, as in <b>Ինչպե՞ս</b>.'
    ],
    sections: [
      { title: 'Common letters', items: [['Ա ա', 'a'], ['Բ բ', 'b'], ['Գ գ', 'g'], ['Դ դ', 'd'], ['Ե ե', 'ye / e'], ['Զ զ', 'z'], ['Է է', 'e'], ['Ը ը', 'ə (as in about)'], ['Ի ի', 'i'], ['Լ լ', 'l'], ['Կ կ', 'k'], ['Հ հ', 'h'], ['Մ մ', 'm'], ['Ն ն', 'n'], ['Ո ո', 'vo / o'], ['Ս ս', 's'], ['Վ վ', 'v'], ['Տ տ', 't'], ['Ր ր', 'r'], ['Օ օ', 'o']] },
      { title: 'Sounds to learn', items: [['Թ թ', 't (with a puff of air)'], ['Ժ ժ', 'zh'], ['Խ խ', 'kh (as in loch)'], ['Ծ ծ', 'ts'], ['Ղ ղ', 'gh (throaty)'], ['Ճ ճ', 'ch'], ['Շ շ', 'sh'], ['Չ չ', 'ch (with a puff of air)'], ['Ջ ջ', 'j'], ['Ռ ռ', 'r (rolled)'], ['Ց ց', 'ts (with a puff of air)'], ['Ու ու', 'u'], ['Փ փ', 'p (with a puff of air)'], ['Ք ք', 'k (with a puff of air)'], ['և', 'yev (and)']] }
    ]
  }
});
