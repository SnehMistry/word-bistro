/* Bengali — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'bn', name: 'Bengali', native: 'বাংলা', speech: 'bn-IN', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['নমস্কার', 'nomoshkar', 'hello'],
        ['বিদায়', 'biday', 'goodbye'],
        ['ধন্যবাদ', 'dhonnobad', 'thank you'],
        ['দয়া করে', 'doya kore', 'please'],
        ['হ্যাঁ', 'hyan', 'yes'],
        ['না', 'na', 'no'],
        ['দুঃখিত', 'dukkhito', 'sorry'],
        ['সুপ্রভাত', 'suprobhat', 'good morning'],
        ['শুভ রাত্রি', 'shubho ratri', 'good night'],
        ['বন্ধু', 'bondhu', 'friend'],
        ['আমি', 'ami', 'I'],
        ['আপনি', 'apni', 'you (polite)'],
        ['তুমি', 'tumi', 'you (informal)'],
        ['ভালো', 'bhalo', 'good'],
        ['পুরুষ', 'purush', 'man'],
        ['মহিলা', 'mohila', 'woman']
      ],
      phrases: [
        ['আপনি কেমন আছেন?', 'apni kemon achhen?', 'How are you?'],
        ['আমি ভালো আছি, ধন্যবাদ।', 'ami bhalo achhi, dhonnobad.', "I'm fine, thank you."],
        ['আপনার নাম কী?', 'apnar nam ki?', 'What is your name?'],
        ['আমার নাম রাহুল।', 'amar nam Rahul.', 'My name is Rahul.'],
        ['আপনার সাথে দেখা হয়ে ভালো লাগল।', 'apnar sathe dekha hoye bhalo laglo.', 'Nice to meet you.'],
        ['আমি বুঝতে পারছি না।', 'ami bujhte parchhi na.', "I don't understand."],
        ['আসসালামু আলাইকুম', 'assalamu alaikum', 'Peace be upon you (Muslim greeting)']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['এক', 'ek', 'one'],
        ['দুই', 'dui', 'two'],
        ['তিন', 'tin', 'three'],
        ['চার', 'char', 'four'],
        ['পাঁচ', 'panch', 'five'],
        ['ছয়', 'chhoy', 'six'],
        ['সাত', 'sat', 'seven'],
        ['আট', 'at', 'eight'],
        ['নয়', 'noy', 'nine'],
        ['দশ', 'dosh', 'ten'],
        ['জল', 'jol', 'water (in Bangladesh: পানি pani)'],
        ['খাবার', 'khabar', 'food'],
        ['সুস্বাদু', 'shushadu', 'delicious'],
        ['আজ', 'aj', 'today'],
        ['আগামীকাল', 'agamikal', 'tomorrow']
      ],
      phrases: [
        ['এটার দাম কত?', 'etar dam koto?', 'How much is it?'],
        ['টয়লেট কোথায়?', 'toilet kothay?', 'Where is the toilet?'],
        ['আমার খিদে পেয়েছে।', 'amar khide peyechhe.', "I'm hungry."],
        ['দয়া করে একটু জল দিন।', 'doya kore ektu jol din.', 'Water, please.'],
        ['কাল দেখা হবে!', 'kal dekha hobe!', 'See you tomorrow!'],
        ['খুব সুস্বাদু!', 'khub shushadu!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'রাহুলের খিদে', en: "Rahul's hunger", lines: [
      ['নমস্কার~hello|,|আমার~my|নাম~name|রাহুল~Rahul|।', 'Nomoshkar, amar nam Rahul.', 'Hello, my name is Rahul.'],
      ['আমার~to me|খিদে~hunger|পেয়েছে~has come|।', 'Amar khide peyechhe.', "I'm hungry."],
      ['দয়া করে~please|একটু~a little|জল~water|দিন~give|।', 'Doya kore ektu jol din.', 'Water, please.'],
      ['খাবার~food|খুব~very|সুস্বাদু~delicious|!|ধন্যবাদ~thank you|!', 'Khabar khub shushadu! Dhonnobad!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Bengali script guide',
    intro: [
      'Bengali is written in the <b>Bengali (Bangla) script</b>, left to right. Most letters hang from a line across the top.',
      'Every consonant already contains a short vowel, said like the "o" in <i>hot</i>: ক is <i>ko</i>. Other vowels are added as small marks around the letter: কা <i>ka</i>, কি <i>ki</i>.'
    ],
    sections: [
      { title: 'Vowels (স্বরবর্ণ)', items: [['অ', 'o'], ['আ', 'a'], ['ই', 'i'], ['ঈ', 'i (long)'], ['উ', 'u'], ['ঊ', 'u (long)'], ['এ', 'e'], ['ঐ', 'oi'], ['ও', 'o'], ['ঔ', 'ou']] },
      { title: 'Consonants (ব্যঞ্জনবর্ণ)', items: [['ক', 'ko'], ['খ', 'kho'], ['গ', 'go'], ['চ', 'cho'], ['ছ', 'chho'], ['জ', 'jo'], ['ট', 'to (hard)'], ['ড', 'do (hard)'], ['ত', 'to (soft)'], ['দ', 'do (soft)'], ['ন', 'no'], ['প', 'po'], ['ব', 'bo'], ['ভ', 'bho'], ['ম', 'mo'], ['র', 'ro'], ['ল', 'lo'], ['শ', 'sho'], ['স', 'sho / so'], ['হ', 'ho']] }
    ]
  }
});
