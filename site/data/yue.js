/* Cantonese (Hong Kong) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Romanisation: Jyutping with tone numbers. Cantonese has no spaces, so "/" in phrases marks word-tile breaks (hidden on screen). */
WordBistro.addLanguage({
  code: 'yue', name: 'Cantonese', native: '粵語', speech: 'zh-HK', dir: 'ltr', roman: true, noSpaces: true,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['你好', 'nei5 hou2', 'hello'],
        ['再見', 'zoi3 gin3', 'goodbye'],
        ['多謝', 'do1 ze6', 'thank you (for a gift or favour)'],
        ['唔該', 'm4 goi1', 'please / thanks (for a service)'],
        ['係', 'hai6', 'yes (lit. is)'],
        ['唔係', 'm4 hai6', 'no (lit. is not)'],
        ['對唔住', 'deoi3 m4 zyu6', 'sorry'],
        ['唔好意思', 'm4 hou2 ji3 si1', 'excuse me'],
        ['早晨', 'zou2 san4', 'good morning'],
        ['早唞', 'zou2 tau2', 'good night'],
        ['朋友', 'pang4 jau5', 'friend'],
        ['我', 'ngo5', 'I / me'],
        ['你', 'nei5', 'you'],
        ['好', 'hou2', 'good / very'],
        ['男人', 'naam4 jan2', 'man'],
        ['女人', 'neoi5 jan2', 'woman']
      ],
      phrases: [
        ['你/好嗎？', 'nei5 hou2 maa3?', 'How are you?'],
        ['我/好好，/多謝。', 'ngo5 hou2 hou2, do1 ze6.', "I'm fine, thank you. (lit. I'm very well)"],
        ['你/叫/咩/名？', 'nei5 giu3 me1 meng2?', 'What is your name?'],
        ['我/叫/阿明。', 'ngo5 giu3 aa3 ming4.', 'My name is Ah Ming.'],
        ['好/高興/認識你。', 'hou2 gou1 hing3 jing6 sik1 nei5.', 'Nice to meet you.'],
        ['我/唔/明。', 'ngo5 m4 ming4.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['一', 'jat1', 'one'],
        ['二', 'ji6', 'two'],
        ['三', 'saam1', 'three'],
        ['四', 'sei3', 'four'],
        ['五', 'ng5', 'five'],
        ['六', 'luk6', 'six'],
        ['七', 'cat1', 'seven'],
        ['八', 'baat3', 'eight'],
        ['九', 'gau2', 'nine'],
        ['十', 'sap6', 'ten'],
        ['水', 'seoi2', 'water'],
        ['嘢食', 'je5 sik6', 'food'],
        ['好味', 'hou2 mei6', 'delicious'],
        ['食', 'sik6', 'to eat'],
        ['飲', 'jam2', 'to drink'],
        ['今日', 'gam1 jat6', 'today'],
        ['聽日', 'ting1 jat6', 'tomorrow']
      ],
      phrases: [
        ['幾多/錢？', 'gei2 do1 cin2?', 'How much is it?'],
        ['洗手間/喺/邊度？', 'sai2 sau2 gaan1 hai2 bin1 dou6?', 'Where is the toilet?'],
        ['我/肚餓。', 'ngo5 tou5 ngo6.', "I'm hungry."],
        ['唔該，/一杯/水。', 'm4 goi1, jat1 bui1 seoi2.', 'Water, please. (lit. please, a glass of water)'],
        ['聽日/見！', 'ting1 jat6 gin3!', 'See you tomorrow!'],
        ['好/好味！', 'hou2 hou2 mei6!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: '阿明肚餓', en: 'Ah Ming is hungry', lines: [
      ['你好~hello|！|我~I|叫~am called|阿明~Ah Ming|。', 'Nei5 hou2! Ngo5 giu3 Aa3 Ming4.', 'Hello! My name is Ah Ming.'],
      ['我~I|肚餓~am hungry|。', 'Ngo5 tou5 ngo6.', "I'm hungry."],
      ['唔該~please|，|一杯~a glass of|水~water|。', 'M4 goi1, jat1 bui1 seoi2.', 'Water, please.'],
      ['好~very|好味~delicious|！|多謝~thank you|！', 'Hou2 hou2 mei6! Do1 ze6!', "It's delicious! Thank you!"]
    ] }
  ],
  script: {
    title: 'Characters & Jyutping guide',
    intro: [
      'Cantonese is written in <b>Traditional Chinese characters</b>. Each character is one syllable with its own meaning, and there are no spaces between words.',
      '<b>Jyutping</b> spells each syllable in Latin letters, and the number at the end shows its <b>tone</b>. Cantonese has six tones, and changing the tone changes the word.'
    ],
    sections: [
      { title: 'The six tones', items: [
        ['詩', 'si1 · high level (poem)'],
        ['史', 'si2 · high rising (history)'],
        ['試', 'si3 · mid level (to try)'],
        ['時', 'si4 · low falling (time)'],
        ['市', 'si5 · low rising (market)'],
        ['事', 'si6 · low level (matter)']
      ] },
      { title: 'First characters', items: [
        ['人', 'jan4 · person'], ['大', 'daai6 · big'], ['小', 'siu2 · small'], ['口', 'hau2 · mouth'],
        ['日', 'jat6 · sun / day'], ['月', 'jyut6 · moon / month'], ['水', 'seoi2 · water'], ['火', 'fo2 · fire'],
        ['山', 'saan1 · mountain'], ['好', 'hou2 · good'], ['食', 'sik6 · eat'], ['唔', 'm4 · not']
      ] }
    ]
  }
});
