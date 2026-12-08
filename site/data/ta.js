/* Tamil — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ta', name: 'Tamil', native: 'தமிழ்', speech: 'ta-IN', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['வணக்கம்', 'vanakkam', 'hello'],
        ['போய் வருகிறேன்', 'poi varugiren', 'goodbye (lit. I will go and come back)'],
        ['நன்றி', 'nandri', 'thank you'],
        ['தயவுசெய்து', 'dhayavuseydhu', 'please'],
        ['ஆம்', 'aam', 'yes'],
        ['இல்லை', 'illai', 'no'],
        ['மன்னிக்கவும்', 'mannikkavum', 'sorry / excuse me'],
        ['காலை வணக்கம்', 'kaalai vanakkam', 'good morning'],
        ['நண்பர்', 'nanbar', 'friend'],
        ['நான்', 'naan', 'I'],
        ['நீங்கள்', 'neengal', 'you (polite)'],
        ['நீ', 'nee', 'you (informal)'],
        ['நல்ல', 'nalla', 'good'],
        ['ஆண்', 'aan', 'man'],
        ['பெண்', 'pen', 'woman']
      ],
      phrases: [
        ['எப்படி இருக்கிறீர்கள்?', 'eppadi irukkireergal?', 'How are you?'],
        ['நான் நலமாக இருக்கிறேன், நன்றி.', 'naan nalamaaga irukkiren, nandri.', "I'm fine, thank you."],
        ['உங்கள் பெயர் என்ன?', 'ungal peyar enna?', 'What is your name?'],
        ['என் பெயர் குமார்.', 'en peyar Kumar.', 'My name is Kumar.'],
        ['உங்களைச் சந்தித்ததில் மகிழ்ச்சி.', 'ungalai sandhiththadhil magizhchi.', 'Nice to meet you.'],
        ['எனக்குப் புரியவில்லை.', 'enakku puriyavillai.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ஒன்று', 'ondru', 'one'],
        ['இரண்டு', 'irandu', 'two'],
        ['மூன்று', 'moondru', 'three'],
        ['நான்கு', 'naangu', 'four'],
        ['ஐந்து', 'aindhu', 'five'],
        ['ஆறு', 'aaru', 'six'],
        ['ஏழு', 'ezhu', 'seven'],
        ['எட்டு', 'ettu', 'eight'],
        ['ஒன்பது', 'onbadhu', 'nine'],
        ['பத்து', 'paththu', 'ten'],
        ['தண்ணீர்', 'thanneer', 'water'],
        ['உணவு', 'unavu', 'food'],
        ['சுவையான', 'suvaiyaana', 'delicious'],
        ['இன்று', 'indru', 'today'],
        ['நாளை', 'naalai', 'tomorrow']
      ],
      phrases: [
        ['இது என்ன விலை?', 'idhu enna vilai?', 'How much is it?'],
        ['கழிப்பறை எங்கே?', 'kazhipparai enge?', 'Where is the toilet?'],
        ['எனக்குப் பசிக்கிறது.', 'enakku pasikkiradhu.', "I'm hungry."],
        ['தயவுசெய்து தண்ணீர் கொடுங்கள்.', 'dhayavuseydhu thanneer kodungal.', 'Water, please.'],
        ['நாளை சந்திப்போம்!', 'naalai sandhippom!', 'See you tomorrow!'],
        ['மிகவும் சுவையாக இருக்கிறது!', 'migavum suvaiyaaga irukkiradhu!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'குமாரின் பசி', en: "Kumar's hunger", lines: [
      ['வணக்கம்~hello|!|என்~my|பெயர்~name|குமார்~Kumar|.', 'Vanakkam! En peyar Kumar.', 'Hello! My name is Kumar.'],
      ['எனக்குப்~to me|பசிக்கிறது~hunger comes|.', 'Enakku pasikkiradhu.', "I'm hungry."],
      ['தயவுசெய்து~please|தண்ணீர்~water|கொடுங்கள்~give|.', 'Dhayavuseydhu thanneer kodungal.', 'Water, please.'],
      ['உணவு~food|மிகவும்~very|சுவையாக~tasty|இருக்கிறது~is|!|நன்றி~thank you|!', 'Unavu migavum suvaiyaaga irukkiradhu! Nandri!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Tamil script guide',
    intro: [
      'Tamil is written in the <b>Tamil script</b>, left to right. It has fewer letters than most Indian scripts: one letter often covers both a "k" and a "g" sound, depending on its position in the word.',
      'Every consonant already contains a short <i>a</i>: க is <i>ka</i>. A dot on top (், called <i>pulli</i>) removes the vowel: க் is just <i>k</i>. Other vowels are added as marks around the letter: கா <i>kaa</i>, கி <i>ki</i>.'
    ],
    sections: [
      { title: 'Vowels (உயிர் எழுத்து)', items: [['அ', 'a'], ['ஆ', 'aa'], ['இ', 'i'], ['ஈ', 'ee (long i)'], ['உ', 'u'], ['ஊ', 'oo (long u)'], ['எ', 'e'], ['ஏ', 'e (long)'], ['ஐ', 'ai'], ['ஒ', 'o'], ['ஓ', 'o (long)'], ['ஔ', 'au']] },
      { title: 'Consonants (மெய் எழுத்து)', items: [['க', 'ka / ga'], ['ச', 'cha / sa'], ['ட', 'ta / da (hard)'], ['த', 'tha / dha (soft)'], ['ப', 'pa / ba'], ['ம', 'ma'], ['ந', 'na'], ['ன', 'na'], ['ண', 'na (hard)'], ['ய', 'ya'], ['ர', 'ra'], ['ற', 'ra (strong)'], ['ல', 'la'], ['ள', 'la (hard)'], ['ழ', 'zha'], ['வ', 'va']] }
    ]
  }
});
