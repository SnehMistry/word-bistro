/* Konkani (Goa, Devanagari) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Simple romanisation without special symbols (aa = long a, ee = long i, oo = long u, m at the end of a word = nasal sound).
   In spoken Konkani the short "a" often sounds close to "o" (e.g. "borem" for barem). Polite forms (तुमी) are used for "you" where possible. */
WordBistro.addLanguage({
  code: 'kok', name: 'Konkani', native: 'कोंकणी', speech: 'kok-IN', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['नमस्कार', 'namaskaar', 'hello'],
        ['देव बरें करूं', 'dev barem karum', 'thank you (lit. may God do good)'],
        ['उपकार करून', 'upkaar karun', 'please'],
        ['हय', 'hay', 'yes'],
        ['ना', 'naa', 'no'],
        ['माफ करात', 'maaf karaat', 'sorry / excuse me (polite)'],
        ['इश्ट', 'isht', 'friend'],
        ['हांव', 'haanv', 'I'],
        ['तूं', 'tum', 'you (informal)'],
        ['तुमी', 'tumee', 'you (polite)'],
        ['बरें', 'barem', 'good'],
        ['दादलो', 'daadlo', 'man'],
        ['बायल', 'baayal', 'woman']
      ],
      phrases: [
        ['तुमी कशें आसात?', 'tumee kashem aasaat?', 'How are you? (polite)'],
        ['हांव बरो आसां, देव बरें करूं.', 'haanv baro aasaam, dev barem karum.', "I'm fine, thank you. (said by a man)"],
        ['तुमचें नांव कितें?', 'tumchem naanv kitem?', 'What is your name?'],
        ['म्हजें नांव रमेश.', 'mhajem naanv Ramesh.', 'My name is Ramesh.'],
        ['म्हाका कळना.', 'mhaakaa kalanaa.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['एक', 'ek', 'one'],
        ['दोन', 'don', 'two'],
        ['तीन', 'teen', 'three'],
        ['चार', 'chaar', 'four'],
        ['पांच', 'paanch', 'five'],
        ['स', 'sa', 'six'],
        ['सात', 'saat', 'seven'],
        ['आठ', 'aath', 'eight'],
        ['णव', 'nav', 'nine'],
        ['धा', 'dhaa', 'ten'],
        ['उदक', 'udak', 'water'],
        ['जेवण', 'jevan', 'food / meal'],
        ['रुचीक', 'ruchik', 'delicious / tasty'],
        ['आयज', 'aayaj', 'today'],
        ['फाल्यां', 'phaalyaam', 'tomorrow'],
        ['नुस्तें', 'nustem', 'fish'],
        ['शीत', 'sheet', 'rice (cooked)']
      ],
      phrases: [
        ['कितले पयशे?', 'kitle payshe?', 'How much is it? (lit. how much money?)'],
        ['संडास खंय आसा?', 'sandaas khaim aasaa?', 'Where is the toilet?'],
        ['म्हाका भूक लागल्या.', 'mhaakaa bhook laagalyaa.', "I'm hungry. (lit. hunger has come to me)"],
        ['म्हाका उदक जाय.', 'mhaakaa udak jaay.', 'Water, please. (lit. I want water)'],
        ['खूब रुचीक आसा!', 'khoob ruchik aasaa!', "It's delicious! (lit. it's very tasty)"]
      ] }
  ],
  stories: [
    { title: 'रमेशाक भूक लागल्या', en: 'Ramesh is hungry', lines: [
      ['नमस्कार~hello|!|म्हजें~my|नांव~name|रमेश~Ramesh|.', 'namaskaar! mhajem naanv Ramesh.', 'Hello! My name is Ramesh.'],
      ['म्हाका~to me|भूक~hunger|लागल्या~has come|.', 'mhaakaa bhook laagalyaa.', "I'm hungry."],
      ['म्हाका~to me|उदक~water|आनी~and|शीत~rice|जाय~is wanted|.', 'mhaakaa udak aani sheet jaay.', 'I want water and rice, please.'],
      ['जेवण~the food|खूब~very|रुचीक~tasty|आसा~is|,|देव बरें करूं~thank you|!', 'jevan khoob ruchik aasaa, dev barem karum!', 'The food is delicious, thank you!']
    ] }
  ],
  script: {
    title: 'Devanagari script guide',
    intro: [
      'In Goa, Konkani is officially written in <b>Devanagari</b>, the same script as Hindi and Marathi, read left to right. (It is also written in Roman, Kannada and other scripts.)',
      'Each consonant carries a built-in <i>a</i> sound; small marks around it change the vowel (क ka, का kaa, कि ki, की kee).'
    ],
    sections: [
      { title: 'Vowels', items: [
        ['अ', 'a'], ['आ', 'aa'], ['इ', 'i'], ['ई', 'ee'], ['उ', 'u'], ['ऊ', 'oo'], ['ए', 'e'], ['ऐ', 'ai'], ['ओ', 'o'], ['औ', 'au']
      ] },
      { title: 'Basic consonants', items: [
        ['क', 'ka'], ['ख', 'kha'], ['ग', 'ga'], ['च', 'cha'], ['ज', 'ja'], ['ट', 'ta (tongue curled back)'], ['ड', 'da (tongue curled back)'], ['ण', 'na (tongue curled back)'],
        ['त', 'ta (soft, tongue on teeth)'], ['द', 'da (soft, tongue on teeth)'], ['न', 'na'], ['प', 'pa'], ['ब', 'ba'], ['म', 'ma'],
        ['य', 'ya'], ['र', 'ra'], ['ल', 'la'], ['व', 'va'], ['स', 'sa'], ['ह', 'ha']
      ] }
    ]
  }
});
