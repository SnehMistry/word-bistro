/* Assamese — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Romanisation: simple learner-friendly spelling of the spoken sounds. x = the Assamese breathy "kh/h" sound
   written স, শ, ষ (as in "Axom", Assam); s = the sound written চ, ছ. */
WordBistro.addLanguage({
  code: 'as', name: 'Assamese', native: 'অসমীয়া', speech: 'as-IN', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['নমস্কাৰ', 'nomoskar', 'hello'],
        ['বিদায়', 'biday', 'goodbye (formal)'],
        ['ধন্যবাদ', 'dhonyobad', 'thank you'],
        ['অনুগ্ৰহ কৰি', 'onugroh kori', 'please (formal)'],
        ['হয়', 'hoy', 'yes'],
        ['নহয়', 'nohoy', "no (lit. it isn't)"],
        ['ক্ষমা কৰিব', 'khyoma koribo', 'sorry / excuse me (polite)'],
        ['সুপ্ৰভাত', 'xuprobhat', 'good morning (formal)'],
        ['শুভ ৰাত্ৰি', 'xubho ratri', 'good night (formal)'],
        ['বন্ধু', 'bondhu', 'friend'],
        ['মই', 'moi', 'I'],
        ['আপুনি', 'apuni', 'you (polite)'],
        ['তুমি', 'tumi', 'you (familiar)'],
        ['ভাল', 'bhal', 'good'],
        ['পুৰুষ', 'purux', 'man'],
        ['মহিলা', 'mohila', 'woman']
      ],
      phrases: [
        ['আপুনি কেনে আছে?', 'apuni kene ase?', 'How are you? (polite)'],
        ['মই ভালে আছোঁ, ধন্যবাদ।', 'moi bhale asu, dhonyobad.', "I'm fine, thank you."],
        ['আপোনাৰ নাম কি?', 'apunar nam ki?', 'What is your name? (polite)'],
        ['মোৰ নাম ৰাজু।', 'mor nam Raju.', 'My name is Raju.'],
        ['আপোনাক লগ পাই ভাল লাগিল।', 'apunak log pai bhal lagil.', 'Nice to meet you.'],
        ['মই বুজি নাপালোঁ।', 'moi buji napalu.', "I don't understand. (lit. I didn't understand)"]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['এক', 'ek', 'one'],
        ['দুই', 'dui', 'two'],
        ['তিনি', 'tini', 'three'],
        ['চাৰি', 'sari', 'four'],
        ['পাঁচ', 'pas', 'five'],
        ['ছয়', 'soy', 'six'],
        ['সাত', 'xat', 'seven'],
        ['আঠ', 'ath', 'eight'],
        ['ন', 'no', 'nine'],
        ['দহ', 'doh', 'ten'],
        ['পানী', 'pani', 'water'],
        ['খাদ্য', 'khaddyo', 'food'],
        ['সোৱাদ', 'xuwad', 'delicious / tasty'],
        ['ভাত', 'bhat', 'rice (cooked)'],
        ['চাহ', 'sah', 'tea'],
        ['আজি', 'aji', 'today'],
        ['কাইলৈ', 'kailoi', 'tomorrow']
      ],
      phrases: [
        ['এইটোৰ দাম কিমান?', 'eitur dam kiman?', 'How much is this?'],
        ['শৌচালয় ক\'ত?', "xousaloy kot?", 'Where is the toilet?'],
        ['মোৰ ভোক লাগিছে।', 'mor bhuk lagise.', "I'm hungry. (lit. hunger is felt by me)"],
        ['অলপ পানী দিয়ক।', 'olop pani diyok.', 'Water, please. (lit. please give a little water)'],
        ['কাইলৈ লগ পাম!', 'kailoi log pam!', "See you tomorrow! (lit. we'll meet tomorrow)"],
        ['বৰ সোৱাদ!', 'bor xuwad!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'ৰাজুৰ ভোক লাগিছে', en: 'Raju is hungry', lines: [
      ['নমস্কাৰ~hello|!|মোৰ~my|নাম~name|ৰাজু~Raju|।', 'nomoskar! mor nam Raju.', 'Hello! My name is Raju.'],
      ['মোৰ~to me|ভোক~hunger|লাগিছে~is felt|।', 'mor bhuk lagise.', "I'm hungry."],
      ['অলপ~a little|পানী~water|দিয়ক~please give|।', 'olop pani diyok.', 'Water, please.'],
      ['ভাত~rice|বৰ~very|সোৱাদ~tasty|,|ধন্যবাদ~thank you|!', 'bhat bor xuwad, dhonyobad!', 'The rice is delicious, thank you!']
    ] }
  ],
  script: {
    title: 'Assamese script guide',
    intro: [
      'Assamese uses the <b>Bengali–Assamese script</b>, written left to right. Each consonant carries a built-in vowel (an "o" sound), and other vowels are added as marks around it.',
      'Two letters are special to Assamese: <b>ৰ</b> (r) and <b>ৱ</b> (w). Also, স, শ and ষ are all said as a breathy <i>x</i> sound (between "kh" and "h"), as in <i>Axom</i> (Assam).'
    ],
    sections: [
      { title: 'Vowels', items: [['অ', 'o'], ['আ', 'a'], ['ই', 'i'], ['উ', 'u'], ['এ', 'e'], ['ও', 'o / u']] },
      { title: 'Consonants', items: [['ক', 'k'], ['খ', 'kh'], ['গ', 'g'], ['চ', 's'], ['জ', 'z / j'], ['ত', 't'], ['দ', 'd'], ['ন', 'n'], ['প', 'p'], ['ব', 'b'], ['ম', 'm'], ['ল', 'l'], ['ৰ', 'r (Assamese letter)'], ['ৱ', 'w (Assamese letter)'], ['স', 'x'], ['হ', 'h']] }
    ]
  }
});
