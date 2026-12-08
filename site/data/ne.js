/* Nepali — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ne', name: 'Nepali', native: 'नेपाली', speech: 'ne-NP', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['नमस्ते', 'namaste', 'hello'],
        ['फेरि भेटौँला', 'pheri bhetaunla', 'goodbye (lit. we will meet again)'],
        ['धन्यवाद', 'dhanyabad', 'thank you'],
        ['कृपया', 'kripaya', 'please'],
        ['हो', 'ho', 'yes (lit. it is)'],
        ['होइन', 'hoina', 'no (lit. it is not)'],
        ['माफ गर्नुहोस्', 'maaph garnuhos', 'sorry / excuse me'],
        ['शुभ प्रभात', 'shubha prabhat', 'good morning'],
        ['शुभ रात्री', 'shubha ratri', 'good night'],
        ['साथी', 'sathi', 'friend'],
        ['म', 'ma', 'I'],
        ['तपाईं', 'tapain', 'you (polite)'],
        ['राम्रो', 'ramro', 'good'],
        ['पुरुष', 'purush', 'man'],
        ['महिला', 'mahila', 'woman']
      ],
      phrases: [
        ['तपाईंलाई कस्तो छ?', 'tapainlai kasto chha?', 'How are you?'],
        ['म ठिक छु, धन्यवाद।', 'ma thik chhu, dhanyabad.', "I'm fine, thank you."],
        ['तपाईंको नाम के हो?', 'tapainko naam ke ho?', 'What is your name?'],
        ['मेरो नाम राम हो।', 'mero naam Ram ho.', 'My name is Ram.'],
        ['तपाईंलाई भेटेर खुसी लाग्यो।', 'tapainlai bhetera khusi lagyo.', 'Nice to meet you.'],
        ['मैले बुझिनँ।', 'maile bujhina.', "I don't understand. (lit. I didn't understand)"]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['एक', 'ek', 'one'],
        ['दुई', 'dui', 'two'],
        ['तीन', 'tin', 'three'],
        ['चार', 'char', 'four'],
        ['पाँच', 'panch', 'five'],
        ['छ', 'chha', 'six'],
        ['सात', 'sat', 'seven'],
        ['आठ', 'aath', 'eight'],
        ['नौ', 'nau', 'nine'],
        ['दस', 'das', 'ten'],
        ['पानी', 'pani', 'water'],
        ['खाना', 'khana', 'food / meal'],
        ['मीठो', 'mitho', 'delicious / tasty'],
        ['भात', 'bhat', 'cooked rice'],
        ['आज', 'aaja', 'today'],
        ['भोलि', 'bholi', 'tomorrow']
      ],
      phrases: [
        ['यो कति हो?', 'yo kati ho?', 'How much is it?'],
        ['शौचालय कहाँ छ?', 'shauchalaya kahan chha?', 'Where is the toilet?'],
        ['मलाई भोक लाग्यो।', 'malai bhok lagyo.', "I'm hungry."],
        ['कृपया पानी दिनुहोस्।', 'kripaya pani dinuhos.', 'Water, please.'],
        ['भोलि भेटौँला!', 'bholi bhetaunla!', 'See you tomorrow!'],
        ['धेरै मीठो छ!', 'dherai mitho chha!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'रामलाई भोक लाग्यो', en: 'Ram is hungry', lines: [
      ['नमस्ते~hello|!|मेरो~my|नाम~name|राम~Ram|हो~is|।', 'Namaste! Mero naam Ram ho.', 'Hello! My name is Ram.'],
      ['मलाई~to me|भोक~hunger|लाग्यो~came|।', 'Malai bhok lagyo.', "I'm hungry."],
      ['कृपया~please|पानी~water|र~and|भात~rice|दिनुहोस्~give|।', 'Kripaya pani ra bhat dinuhos.', 'Water and rice, please.'],
      ['खाना~the food|धेरै~very|मीठो~tasty|छ~is|!|धन्यवाद~thank you|!', 'Khana dherai mitho chha! Dhanyabad!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Devanagari script guide (Nepali)',
    intro: [
      'Nepali is written in <b>Devanagari</b>, the same script as Hindi and Marathi, from left to right. Most letters hang from a line along the top.',
      'Each consonant carries a built-in <i>a</i> sound. Vowel marks above, below or beside a consonant change that sound: क <i>ka</i>, कि <i>ki</i>, कु <i>ku</i>.'
    ],
    sections: [
      { title: 'Vowels', items: [['अ', 'a'], ['आ', 'aa'], ['इ', 'i'], ['ई', 'ii'], ['उ', 'u'], ['ऊ', 'uu'], ['ए', 'e'], ['ऐ', 'ai'], ['ओ', 'o'], ['औ', 'au']] },
      { title: 'Some consonants', items: [['क', 'ka'], ['ख', 'kha'], ['ग', 'ga'], ['च', 'cha'], ['ज', 'ja'], ['त', 'ta'], ['द', 'da'], ['न', 'na'], ['प', 'pa'], ['ब', 'ba'], ['म', 'ma'], ['र', 'ra'], ['ल', 'la'], ['स', 'sa'], ['ह', 'ha']] }
    ]
  }
});
