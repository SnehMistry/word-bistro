/* Marathi — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Simple romanisation without special symbols (aa = long a, ee = long i, oo = long u).
   Polite forms (तुम्ही) are used for "you". */
WordBistro.addLanguage({
  code: 'mr', name: 'Marathi', native: 'मराठी', speech: 'mr-IN', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['नमस्कार', 'namaskaar', 'hello'],
        ['पुन्हा भेटू', 'punha bhetoo', "goodbye (lit. we'll meet again)"],
        ['धन्यवाद', 'dhanyavaad', 'thank you'],
        ['कृपया', 'krupaya', 'please'],
        ['हो', 'ho', 'yes'],
        ['नाही', 'naahee', 'no'],
        ['माफ करा', 'maaf karaa', 'sorry / excuse me'],
        ['सुप्रभात', 'suprabhaat', 'good morning'],
        ['शुभ रात्री', 'shubh raatree', 'good night'],
        ['मित्र', 'mitra', 'friend'],
        ['मी', 'mee', 'I'],
        ['तुम्ही', 'tumhee', 'you (polite)'],
        ['चांगला', 'chaanglaa', 'good'],
        ['पुरुष', 'purush', 'man'],
        ['स्त्री', 'stree', 'woman'],
        ['मुलगा', 'mulgaa', 'boy'],
        ['मुलगी', 'mulgee', 'girl']
      ],
      phrases: [
        ['तुम्ही कसे आहात?', 'tumhee kase aahaat?', 'How are you?'],
        ['मी ठीक आहे, धन्यवाद.', 'mee theek aahe, dhanyavaad.', "I'm fine, thank you."],
        ['तुमचे नाव काय आहे?', 'tumche naav kaay aahe?', 'What is your name?'],
        ['माझे नाव राहुल आहे.', 'maajhe naav Raahul aahe.', 'My name is Rahul.'],
        ['तुम्हाला भेटून आनंद झाला.', 'tumhaalaa bhetoon aanand jhaalaa.', 'Nice to meet you.'],
        ['मला समजत नाही.', 'malaa samajat naahee.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['एक', 'ek', 'one'],
        ['दोन', 'don', 'two'],
        ['तीन', 'teen', 'three'],
        ['चार', 'chaar', 'four'],
        ['पाच', 'paach', 'five'],
        ['सहा', 'sahaa', 'six'],
        ['सात', 'saat', 'seven'],
        ['आठ', 'aath', 'eight'],
        ['नऊ', 'naoo', 'nine'],
        ['दहा', 'dahaa', 'ten'],
        ['पाणी', 'paanee', 'water'],
        ['जेवण', 'jevan', 'food / meal'],
        ['चविष्ट', 'chavishta', 'delicious'],
        ['आज', 'aaj', 'today'],
        ['उद्या', 'udyaa', 'tomorrow'],
        ['चहा', 'chahaa', 'tea'],
        ['भूक', 'bhook', 'hunger']
      ],
      phrases: [
        ['याची किंमत किती आहे?', 'yaachee kimmat kitee aahe?', 'How much is this?'],
        ['शौचालय कुठे आहे?', 'shauchaalay kuthe aahe?', 'Where is the toilet?'],
        ['मला भूक लागली आहे.', 'malaa bhook laaglee aahe.', "I'm hungry."],
        ['कृपया पाणी द्या.', 'krupaya paanee dyaa.', 'Water, please.'],
        ['उद्या भेटू!', 'udyaa bhetoo!', 'See you tomorrow!'],
        ['जेवण खूप चविष्ट आहे!', 'jevan khoop chavishta aahe!', 'The food is very delicious!']
      ] }
  ],
  stories: [
    { title: 'राहुलला भूक लागली', en: 'Rahul is hungry', lines: [
      ['नमस्कार~hello|,|मी~I|राहुल~Rahul|.', 'namaskaar, mee Raahul.', "Hello, I'm Rahul."],
      ['मला~to me|भूक~hunger|लागली~has come|आहे~is|.', 'malaa bhook laaglee aahe.', "I'm hungry."],
      ['कृपया~please|पाणी~water|द्या~give|.', 'krupaya paanee dyaa.', 'Water, please.'],
      ['जेवण~the food|चविष्ट~delicious|आहे~is|,|धन्यवाद~thank you|!', 'jevan chavishta aahe, dhanyavaad!', 'The food is delicious, thank you!']
    ] }
  ],
  script: {
    title: 'Devanagari script guide',
    intro: [
      'Marathi is written in <b>Devanagari</b>, the same script as Hindi, read left to right. Letters hang from a line along the top.',
      'Each consonant carries a built-in <i>a</i> sound; small marks around it change the vowel (क ka, का kaa, कि ki, की kee).'
    ],
    sections: [
      { title: 'Vowels', items: [
        ['अ', 'a'], ['आ', 'aa'], ['इ', 'i'], ['ई', 'ee'], ['उ', 'u'], ['ऊ', 'oo'], ['ए', 'e'], ['ऐ', 'ai'], ['ओ', 'o'], ['औ', 'au']
      ] },
      { title: 'Basic consonants', items: [
        ['क', 'ka'], ['ख', 'kha'], ['ग', 'ga'], ['च', 'cha'], ['ज', 'ja'], ['ट', 'ta (tongue curled back)'], ['ड', 'da (tongue curled back)'],
        ['त', 'ta (soft, tongue on teeth)'], ['द', 'da (soft, tongue on teeth)'], ['न', 'na'], ['प', 'pa'], ['ब', 'ba'], ['म', 'ma'],
        ['य', 'ya'], ['र', 'ra'], ['ल', 'la'], ['व', 'va'], ['स', 'sa'], ['ह', 'ha'], ['ळ', 'la (tongue curled back; common in Marathi)']
      ] }
    ]
  }
});
