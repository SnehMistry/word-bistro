/* Malayalam — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ml', name: 'Malayalam', native: 'മലയാളം', speech: 'ml-IN', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['നമസ്കാരം', 'namaskaaram', 'hello'],
        ['പോയി വരാം', 'poyi varaam', 'goodbye (lit. I will go and come back)'],
        ['നന്ദി', 'nandi', 'thank you'],
        ['ദയവായി', 'dayavaayi', 'please'],
        ['അതെ', 'athe', 'yes'],
        ['അല്ല', 'alla', 'no (lit. it is not)'],
        ['ക്ഷമിക്കണം', 'kshamikkanam', 'sorry / excuse me'],
        ['സുപ്രഭാതം', 'suprabhaatham', 'good morning'],
        ['ശുഭരാത്രി', 'shubharaathri', 'good night'],
        ['സുഹൃത്ത്', 'suhruthu', 'friend'],
        ['ഞാൻ', 'njaan', 'I'],
        ['നിങ്ങൾ', 'ningal', 'you (polite)'],
        ['നല്ല', 'nalla', 'good'],
        ['പുരുഷൻ', 'purushan', 'man'],
        ['സ്ത്രീ', 'sthree', 'woman']
      ],
      phrases: [
        ['സുഖമാണോ?', 'sukhamaano?', 'How are you? (lit. are you well?)'],
        ['എനിക്ക് സുഖമാണ്, നന്ദി.', 'enikku sukhamaanu, nandi.', "I'm fine, thank you."],
        ['നിങ്ങളുടെ പേര് എന്താണ്?', 'ningalude peru enthaanu?', 'What is your name?'],
        ['എന്റെ പേര് രാജു.', 'ente peru Raaju.', 'My name is Raju.'],
        ['നിങ്ങളെ കണ്ടതിൽ സന്തോഷം.', 'ningale kandathil santhosham.', 'Nice to meet you.'],
        ['എനിക്ക് മനസ്സിലായില്ല.', 'enikku manassilaayilla.', "I don't understand. (lit. I didn't understand)"]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ഒന്ന്', 'onnu', 'one'],
        ['രണ്ട്', 'randu', 'two'],
        ['മൂന്ന്', 'moonnu', 'three'],
        ['നാല്', 'naalu', 'four'],
        ['അഞ്ച്', 'anchu', 'five'],
        ['ആറ്', 'aaru', 'six'],
        ['ഏഴ്', 'ezhu', 'seven'],
        ['എട്ട്', 'ettu', 'eight'],
        ['ഒൻപത്', 'onpathu', 'nine'],
        ['പത്ത്', 'pathu', 'ten'],
        ['വെള്ളം', 'vellam', 'water'],
        ['ഭക്ഷണം', 'bhakshanam', 'food'],
        ['രുചി', 'ruchi', 'taste / flavour'],
        ['ചോറ്', 'choru', 'cooked rice'],
        ['ഇന്ന്', 'innu', 'today'],
        ['നാളെ', 'naale', 'tomorrow']
      ],
      phrases: [
        ['ഇതിന് എത്ര രൂപയാണ്?', 'ithinu ethra roopayaanu?', 'How much is it? (lit. how many rupees for this?)'],
        ['ടോയ്‌ലറ്റ് എവിടെയാണ്?', 'toilet evideyaanu?', 'Where is the toilet?'],
        ['എനിക്ക് വിശക്കുന്നു.', 'enikku vishakkunnu.', "I'm hungry."],
        ['ദയവായി വെള്ളം തരൂ.', 'dayavaayi vellam tharoo.', 'Water, please.'],
        ['നാളെ കാണാം!', 'naale kaanaam!', 'See you tomorrow!'],
        ['നല്ല രുചിയുണ്ട്!', 'nalla ruchiyundu!', "It's delicious! (lit. it has good taste)"]
      ] }
  ],
  stories: [
    { title: 'രാജുവിന് വിശക്കുന്നു', en: 'Raju is hungry', lines: [
      ['നമസ്കാരം~hello|!|എന്റെ~my|പേര്~name|രാജു~Raju|.', 'Namaskaaram! Ente peru Raaju.', 'Hello! My name is Raju.'],
      ['എനിക്ക്~to me|വിശക്കുന്നു~is hungry|.', 'Enikku vishakkunnu.', "I'm hungry."],
      ['ദയവായി~please|വെള്ളം~water|തരൂ~give|.', 'Dayavaayi vellam tharoo.', 'Water, please.'],
      ['ഭക്ഷണം~the food|നല്ല~good|രുചിയുണ്ട്~has taste|!|നന്ദി~thank you|!', 'Bhakshanam nalla ruchiyundu! Nandi!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Malayalam script guide',
    intro: [
      'Malayalam is written in its own rounded <b>Malayalam script</b>, from left to right.',
      'Each consonant carries a built-in <i>a</i> sound. Vowel signs placed before, after or around a consonant change that sound: ക <i>ka</i>, കി <i>ki</i>, കു <i>ku</i>, കെ <i>ke</i>. The sign ് (chandrakkala) removes the vowel.'
    ],
    sections: [
      { title: 'Vowels', items: [['അ', 'a'], ['ആ', 'aa'], ['ഇ', 'i'], ['ഈ', 'ii (long i)'], ['ഉ', 'u'], ['ഊ', 'uu (long u)'], ['എ', 'e'], ['ഏ', 'ee (long e)'], ['ഐ', 'ai'], ['ഒ', 'o'], ['ഓ', 'oo (long o)'], ['ഔ', 'au']] },
      { title: 'Some consonants', items: [['ക', 'ka'], ['ഗ', 'ga'], ['ച', 'cha'], ['ജ', 'ja'], ['ഞ', 'nja'], ['ട', 'ta (hard)'], ['ണ', 'na (hard)'], ['ത', 'tha (soft t)'], ['ദ', 'da'], ['ന', 'na'], ['പ', 'pa'], ['മ', 'ma'], ['യ', 'ya'], ['ര', 'ra'], ['ല', 'la'], ['വ', 'va'], ['സ', 'sa'], ['ള', 'la (hard)'], ['ഴ', 'zha'], ['റ', 'ra (trilled)']] }
    ]
  }
});
