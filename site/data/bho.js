/* Bhojpuri — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Everyday Bhojpuri of the kind widely understood across Bihar and eastern Uttar Pradesh; forms vary by region.
   Simple romanisation without special symbols (aa = long a, ee = long i, oo = long u).
   Respectful forms (रउआ) are used for "you". */
WordBistro.addLanguage({
  code: 'bho', name: 'Bhojpuri', native: 'भोजपुरी', speech: 'hi-IN', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['प्रणाम', 'pranaam', 'hello (respectful greeting)'],
        ['फेर भेंट होई', 'pher bhent hoee', "goodbye (lit. we'll meet again)"],
        ['धन्यवाद', 'dhanyavaad', 'thank you'],
        ['हँ', 'haan', 'yes'],
        ['ना', 'naa', 'no'],
        ['माफ करीं', 'maaf kareen', 'sorry / excuse me'],
        ['दोस्त', 'dost', 'friend'],
        ['हम', 'ham', 'I'],
        ['रउआ', 'raua', 'you (respectful)'],
        ['नीक', 'neek', 'good'],
        ['मरद', 'marad', 'man'],
        ['मेहरारू', 'mehraaroo', 'woman'],
        ['लइका', 'laika', 'boy'],
        ['लइकी', 'laikee', 'girl']
      ],
      phrases: [
        ['का हाल बा?', 'kaa haal baa?', 'How are you? (lit. what is the news?)'],
        ['हम ठीक बानी, धन्यवाद.', 'ham theek baanee, dhanyavaad.', "I'm fine, thank you."],
        ['रउआ के नाम का ह?', 'raua ke naam kaa ha?', 'What is your name?'],
        ['हमार नाम राजू ह.', 'hamaar naam Raajoo ha.', 'My name is Raju.'],
        ['रउआ से मिल के बहुत खुशी भइल.', 'raua se mil ke bahut khushee bhail.', 'Nice to meet you.'],
        ['हमरा समझ में ना आइल.', 'hamraa samajh men naa aail.', "I didn't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['एक', 'ek', 'one'],
        ['दू', 'doo', 'two'],
        ['तीन', 'teen', 'three'],
        ['चार', 'chaar', 'four'],
        ['पाँच', 'paanch', 'five'],
        ['छव', 'chhav', 'six'],
        ['सात', 'saat', 'seven'],
        ['आठ', 'aath', 'eight'],
        ['नौ', 'nau', 'nine'],
        ['दस', 'das', 'ten'],
        ['पानी', 'paanee', 'water'],
        ['खाना', 'khaana', 'food'],
        ['स्वादिष्ट', 'svaadisht', 'delicious'],
        ['आज', 'aaj', 'today'],
        ['काल्ह', 'kaalh', 'tomorrow'],
        ['भात', 'bhaat', 'rice (cooked)'],
        ['चाय', 'chaay', 'tea'],
        ['घर', 'ghar', 'house / home']
      ],
      phrases: [
        ['ई केतना के बा?', 'ee ketna ke baa?', 'How much is this?'],
        ['शौचालय कहाँ बा?', 'shauchaalay kahaan baa?', 'Where is the toilet?'],
        ['हमरा भूख लागल बा.', 'hamraa bhookh laagal baa.', "I'm hungry."],
        ['तनी पानी दीं.', 'tanee paanee deen.', 'Water, please.'],
        ['काल्ह भेंट होई!', 'kaalh bhent hoee!', 'See you tomorrow!'],
        ['खाना बहुत स्वादिष्ट बा!', 'khaana bahut svaadisht baa!', 'The food is very delicious!']
      ] }
  ],
  stories: [
    { title: 'राजू के भूख', en: "Raju's hunger", lines: [
      ['प्रणाम~hello|,|हमार~my|नाम~name|राजू~Raju|ह~is|.', 'pranaam, hamaar naam Raajoo ha.', 'Hello, my name is Raju.'],
      ['हमरा~to me|भूख~hunger|लागल~has come|बा~is|.', 'hamraa bhookh laagal baa.', "I'm hungry."],
      ['तनी~a little (= please)|पानी~water|दीं~give|.', 'tanee paanee deen.', 'Water, please.'],
      ['खाना~the food|स्वादिष्ट~delicious|बा~is|,|धन्यवाद~thank you|!', 'khaana svaadisht baa, dhanyavaad!', 'The food is delicious, thank you!']
    ] }
  ],
  script: {
    title: 'Devanagari script guide',
    intro: [
      'Bhojpuri is usually written in <b>Devanagari</b>, the same script as Hindi, read left to right. Letters hang from a line along the top.',
      'Each consonant carries a built-in <i>a</i> sound; small marks around it change the vowel (क ka, का kaa, कि ki, की kee).'
    ],
    sections: [
      { title: 'Vowels', items: [
        ['अ', 'a'], ['आ', 'aa'], ['इ', 'i'], ['ई', 'ee'], ['उ', 'u'], ['ऊ', 'oo'], ['ए', 'e'], ['ऐ', 'ai'], ['ओ', 'o'], ['औ', 'au']
      ] },
      { title: 'Basic consonants', items: [
        ['क', 'ka'], ['ख', 'kha'], ['ग', 'ga'], ['च', 'cha'], ['ज', 'ja'], ['ट', 'ta (tongue curled back)'], ['ड', 'da (tongue curled back)'],
        ['त', 'ta (soft, tongue on teeth)'], ['द', 'da (soft, tongue on teeth)'], ['न', 'na'], ['प', 'pa'], ['ब', 'ba'], ['म', 'ma'],
        ['य', 'ya'], ['र', 'ra'], ['ल', 'la'], ['व', 'va'], ['स', 'sa'], ['ह', 'ha']
      ] }
    ]
  }
});
