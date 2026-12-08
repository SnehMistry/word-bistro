/* Odia — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ', speech: 'or-IN', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['ନମସ୍କାର', 'namaskara', 'hello'],
        ['ଧନ୍ୟବାଦ', 'dhanyabada', 'thank you'],
        ['ଦୟାକରି', 'dayakari', 'please'],
        ['ହଁ', 'han', 'yes'],
        ['ନା', 'na', 'no'],
        ['କ୍ଷମା କରନ୍ତୁ', 'khyama karantu', 'sorry / excuse me'],
        ['ଶୁଭ ସକାଳ', 'shubha sakala', 'good morning'],
        ['ଶୁଭ ରାତ୍ରି', 'shubha ratri', 'good night'],
        ['ସାଙ୍ଗ', 'sanga', 'friend'],
        ['ମୁଁ', 'mun', 'I'],
        ['ଆପଣ', 'apana', 'you (polite)'],
        ['ଭଲ', 'bhala', 'good'],
        ['ପୁରୁଷ', 'purusha', 'man'],
        ['ମହିଳା', 'mahila', 'woman']
      ],
      phrases: [
        ['ଆପଣ କେମିତି ଅଛନ୍ତି?', 'apana kemiti achhanti?', 'How are you?'],
        ['ମୁଁ ଭଲ ଅଛି, ଧନ୍ୟବାଦ।', 'mun bhala achhi, dhanyabada.', "I'm fine, thank you."],
        ['ଆପଣଙ୍କ ନାମ କଣ?', 'apananka nama kana?', 'What is your name?'],
        ['ମୋ ନାମ ରାଜୁ।', 'mo nama Raju.', 'My name is Raju.'],
        ['ଆପଣଙ୍କୁ ଭେଟି ଖୁସି ଲାଗିଲା।', 'apananku bheti khusi lagila.', 'Nice to meet you.'],
        ['ମୁଁ ବୁଝିପାରିଲି ନାହିଁ।', 'mun bujhiparili nahin.', "I don't understand. (lit. I couldn't understand)"]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ଏକ', 'eka', 'one'],
        ['ଦୁଇ', 'dui', 'two'],
        ['ତିନି', 'tini', 'three'],
        ['ଚାରି', 'chari', 'four'],
        ['ପାଞ୍ଚ', 'pancha', 'five'],
        ['ଛଅ', 'chha', 'six'],
        ['ସାତ', 'sata', 'seven'],
        ['ଆଠ', 'atha', 'eight'],
        ['ନଅ', 'na', 'nine'],
        ['ଦଶ', 'dasha', 'ten'],
        ['ପାଣି', 'pani', 'water'],
        ['ଖାଦ୍ୟ', 'khadya', 'food'],
        ['ସୁସ୍ୱାଦୁ', 'suswadu', 'delicious / tasty'],
        ['ଭାତ', 'bhata', 'cooked rice'],
        ['ଆଜି', 'aji', 'today'],
        ['କାଲି', 'kali', 'tomorrow (also: yesterday)']
      ],
      phrases: [
        ['ଏହାର ଦାମ କେତେ?', 'ehara dama kete?', 'How much is it? (lit. what is its price?)'],
        ['ଶୌଚାଳୟ କେଉଁଠି?', 'shauchalaya keunthi?', 'Where is the toilet?'],
        ['ମୋତେ ଭୋକ ଲାଗୁଛି।', 'mote bhoka laguchhi.', "I'm hungry."],
        ['ଦୟାକରି ପାଣି ଦିଅନ୍ତୁ।', 'dayakari pani diantu.', 'Water, please.'],
        ['କାଲି ଦେଖା ହେବ!', 'kali dekha heba!', 'See you tomorrow!'],
        ['ବହୁତ ସୁସ୍ୱାଦୁ!', 'bahuta suswadu!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'ରାଜୁକୁ ଭୋକ ଲାଗୁଛି', en: 'Raju is hungry', lines: [
      ['ନମସ୍କାର~hello|!|ମୋ~my|ନାମ~name|ରାଜୁ~Raju|।', 'Namaskara! Mo nama Raju.', 'Hello! My name is Raju.'],
      ['ମୋତେ~to me|ଭୋକ~hunger|ଲାଗୁଛି~is felt|।', 'Mote bhoka laguchhi.', "I'm hungry."],
      ['ଦୟାକରି~please|ପାଣି~water|ଦିଅନ୍ତୁ~give|।', 'Dayakari pani diantu.', 'Water, please.'],
      ['ଖାଦ୍ୟ~the food|ବହୁତ~very|ସୁସ୍ୱାଦୁ~delicious|!|ଧନ୍ୟବାଦ~thank you|!', 'Khadya bahuta suswadu! Dhanyabada!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Odia script guide',
    intro: [
      'Odia is written in the <b>Odia script</b>, from left to right. Its letters are known for their round, umbrella-like tops.',
      'Each consonant carries a built-in <i>a</i> sound (said a little like the <i>o</i> in "hot"). Vowel signs change that sound: କ <i>ka</i>, କି <i>ki</i>, କୁ <i>ku</i>.'
    ],
    sections: [
      { title: 'Vowels', items: [['ଅ', 'a'], ['ଆ', 'aa'], ['ଇ', 'i'], ['ଈ', 'ii (long i)'], ['ଉ', 'u'], ['ଊ', 'uu (long u)'], ['ଏ', 'e'], ['ଐ', 'ai'], ['ଓ', 'o'], ['ଔ', 'au']] },
      { title: 'Some consonants', items: [['କ', 'ka'], ['ଖ', 'kha'], ['ଗ', 'ga'], ['ଚ', 'cha'], ['ଜ', 'ja'], ['ଟ', 'ta (hard)'], ['ଡ', 'da (hard)'], ['ତ', 'ta (soft)'], ['ଦ', 'da (soft)'], ['ନ', 'na'], ['ପ', 'pa'], ['ବ', 'ba'], ['ମ', 'ma'], ['ୟ', 'ya'], ['ର', 'ra'], ['ଲ', 'la'], ['ସ', 'sa'], ['ହ', 'ha']] }
    ]
  }
});
