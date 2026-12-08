/* Khmer — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Romanisation: simple learner-friendly spelling as commonly seen in Cambodia. Khmer has no spaces between words,
   so "/" in phrases marks word-tile breaks (hidden on screen). */
WordBistro.addLanguage({
  code: 'km', name: 'Khmer', native: 'ខ្មែរ', speech: 'km-KH', dir: 'ltr', roman: true, noSpaces: true,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['ជំរាបសួរ', 'chum reap suor', 'hello (polite)'],
        ['ជំរាបលា', 'chum reap lea', 'goodbye (polite)'],
        ['អរគុណ', 'aw kun', 'thank you'],
        ['សូម', 'som', 'please'],
        ['បាទ', 'baat', 'yes (said by a man)'],
        ['ចាស', 'chaa', 'yes (said by a woman)'],
        ['ទេ', 'te', 'no'],
        ['សុំទោស', 'som tos', 'sorry / excuse me'],
        ['អរុណសួស្តី', 'arun suostei', 'good morning'],
        ['រាត្រីសួស្តី', 'reatrei suostei', 'good night'],
        ['មិត្ត', 'mit', 'friend'],
        ['ខ្ញុំ', 'khnhom', 'I'],
        ['អ្នក', 'neak', 'you (polite)'],
        ['ល្អ', "l'a", 'good'],
        ['បុរស', 'boros', 'man'],
        ['ស្ត្រី', 'strei', 'woman']
      ],
      phrases: [
        ['អ្នក/សុខសប្បាយ/ជា/ទេ', 'neak sok sabay chea te?', 'How are you?'],
        ['ខ្ញុំ/សុខសប្បាយ/អរគុណ', 'khnhom sok sabay, aw kun.', "I'm fine, thank you."],
        ['អ្នក/ឈ្មោះ/អ្វី', 'neak chhmuoh avei?', 'What is your name?'],
        ['ខ្ញុំ/ឈ្មោះ/ដារា', 'khnhom chhmuoh Dara.', 'My name is Dara.'],
        ['រីករាយ/ដែល/បាន/ជួប/អ្នក', 'rik reay del ban chuop neak.', 'Nice to meet you.'],
        ['ខ្ញុំ/មិន/យល់/ទេ', 'khnhom min yol te.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['មួយ', 'muoy', 'one'],
        ['ពីរ', 'pir', 'two'],
        ['បី', 'bei', 'three'],
        ['បួន', 'buon', 'four'],
        ['ប្រាំ', 'pram', 'five'],
        ['ប្រាំមួយ', 'pram muoy', 'six (lit. five-one)'],
        ['ប្រាំពីរ', 'pram pir', 'seven (lit. five-two)'],
        ['ប្រាំបី', 'pram bei', 'eight (lit. five-three)'],
        ['ប្រាំបួន', 'pram buon', 'nine (lit. five-four)'],
        ['ដប់', 'dap', 'ten'],
        ['ទឹក', 'tuek', 'water'],
        ['ម្ហូប', 'mhoub', 'food (dish)'],
        ['ឆ្ងាញ់', 'chhnganh', 'delicious'],
        ['បាយ', 'bay', 'rice (cooked)'],
        ['ថ្ងៃនេះ', 'thngai nih', 'today'],
        ['ថ្ងៃស្អែក', 'thngai saek', 'tomorrow']
      ],
      phrases: [
        ['នេះ/ថ្លៃ/ប៉ុន្មាន', 'nih thlai ponman?', 'How much is it? (lit. how much does this cost?)'],
        ['បង្គន់/នៅ/ឯណា', 'bangkon nov ae na?', 'Where is the toilet?'],
        ['ខ្ញុំ/ឃ្លាន/បាយ', 'khnhom khlean bay.', "I'm hungry. (lit. hungry for rice)"],
        ['សុំ/ទឹក', 'som tuek.', 'Water, please. (lit. may I have water)'],
        ['ជួប/គ្នា/ថ្ងៃស្អែក', 'chuop knea thngai saek!', 'See you tomorrow!'],
        ['ឆ្ងាញ់/ណាស់', 'chhnganh nas!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'ដារាឃ្លានបាយ', en: 'Dara is hungry', lines: [
      ['ជំរាបសួរ~hello|ខ្ញុំ~I|ឈ្មោះ~am named|ដារា~Dara', 'Chum reap suor. Khnhom chhmuoh Dara.', 'Hello. My name is Dara.'],
      ['ខ្ញុំ~I|ឃ្លាន~am hungry|បាយ~(for) rice', 'Khnhom khlean bay.', "I'm hungry."],
      ['សុំ~may I have|ទឹក~water', 'Som tuek.', 'Water, please.'],
      ['ឆ្ងាញ់~delicious|ណាស់~very|អរគុណ~thank you', 'Chhnganh nas. Aw kun.', "It's delicious! Thank you."]
    ] }
  ],
  script: {
    title: 'Khmer script guide',
    intro: [
      'Khmer is written left to right with <b>consonant letters</b> plus <b>vowel marks</b> that can sit before, after, above or below the consonant. Words are written <b>without spaces</b>; a space marks the end of a phrase.',
      'Each consonant belongs to one of two series: the <b>a-series</b> carries a built-in <i>a</i> sound and the <b>o-series</b> a built-in <i>o</i> sound. The same vowel mark sounds different depending on the series.'
    ],
    sections: [
      { title: 'Common consonants', items: [
        ['ក', 'ka'], ['ខ', 'kha'], ['គ', 'ko'], ['ង', 'ngo'], ['ច', 'cha'], ['ជ', 'cho'], ['ញ', 'nho'],
        ['ដ', 'da'], ['ត', 'ta'], ['ទ', 'to'], ['ន', 'no'], ['ប', 'ba'], ['ម', 'mo'], ['យ', 'yo'],
        ['រ', 'ro'], ['ល', 'lo'], ['ស', 'sa'], ['ហ', 'ha'], ['អ', 'a (vowel carrier)']
      ] }
    ]
  }
});
