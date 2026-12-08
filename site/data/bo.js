/* Standard Tibetan (Lhasa) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Romanisation: simple learner-friendly phonetics (no tone marks); the spelling has many silent letters, so it is far from letter-by-letter.
   Tibetan has no spaces between words; syllables are separated by the tsheg dot (་). "/" in phrases marks word-tile breaks (hidden on screen).
   Polite (honorific) forms are used for "you". */
WordBistro.addLanguage({
  code: 'bo', name: 'Tibetan', native: 'བོད་སྐད་', speech: 'bo-CN', dir: 'ltr', roman: true, noSpaces: true,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['བཀྲ་ཤིས་བདེ་ལེགས', 'tashi delek', 'hello'],
        ['ག་ལེར་ཕེབས', 'kale phe', 'goodbye (to someone leaving; lit. go slowly)'],
        ['ག་ལེར་བཞུགས', 'kale shu', 'bye (to someone staying; lit. stay slowly)'],
        ['ཐུགས་རྗེ་ཆེ', 'thuk je che', 'thank you'],
        ['ལགས་སོ', 'la so', 'yes / okay (polite)'],
        ['མ་རེད', 'ma re', 'no (lit. it is not)'],
        ['དགོངས་དག', 'gong da', 'sorry / excuse me'],
        ['ཞོགས་པ་བདེ་ལེགས', 'shokpa delek', 'good morning'],
        ['གྲོགས་པོ', 'drokpo', 'friend'],
        ['ང', 'nga', 'I'],
        ['ཁྱེད་རང', 'khye rang', 'you (polite)'],
        ['ཡག་པོ', 'yakpo', 'good'],
        ['སྐྱེས་པ', 'kyepa', 'man'],
        ['བུད་མེད', 'bümé', 'woman']
      ],
      phrases: [
        ['ཁྱེད་རང་/སྐུ་གཟུགས་/བདེ་པོ་/ཡིན་པས།', 'khye rang ku suk depo yin pe?', 'How are you? (lit. is your body well?)'],
        ['ང་/བདེ་པོ་/ཡིན།/ཐུགས་རྗེ་ཆེ།', 'nga depo yin. thuk je che.', "I'm fine, thank you."],
        ['ཁྱེད་རང་གི་/མཚན་/ལ་/ག་རེ་/ཞུ་གི་ཡོད།', 'khye rang gi tsen la kare shu gi yö?', 'What is your name? (polite)'],
        ['ངའི་/མིང་/ལ་/བསྟན་འཛིན་/ཟེར།', 'ngé ming la Tenzin zer.', 'My name is Tenzin.'],
        ['ང་/ཧ་/མ་/གོ།', 'nga ha ma go.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['གཅིག', 'chik', 'one'],
        ['གཉིས', 'nyi', 'two'],
        ['གསུམ', 'sum', 'three'],
        ['བཞི', 'shi', 'four'],
        ['ལྔ', 'nga', 'five (high tone)'],
        ['དྲུག', 'druk', 'six'],
        ['བདུན', 'dün', 'seven'],
        ['བརྒྱད', 'gyé', 'eight'],
        ['དགུ', 'gu', 'nine'],
        ['བཅུ', 'chu', 'ten (high tone)'],
        ['ཆུ', 'chu', 'water'],
        ['ཁ་ལག', 'kha lak', 'food'],
        ['ཞིམ་པོ', 'shimpo', 'delicious / tasty'],
        ['དེ་རིང', 'de ring', 'today'],
        ['སང་ཉིན', 'sang nyin', 'tomorrow'],
        ['ཇ', 'ja', 'tea'],
        ['མོག་མོག', 'mok mok', 'momo (dumplings)']
      ],
      phrases: [
        ['གོང་/ག་ཚོད་/རེད།', 'gong ka tsö re?', 'How much is it? (lit. what is the price?)'],
        ['གསང་སྤྱོད་/ག་པར་/ཡོད་རེད།', 'sang chö kaba yö re?', 'Where is the toilet?'],
        ['ང་/ལྟོགས་/ཀྱི་འདུག', 'nga tok gi duk.', "I'm hungry."],
        ['ཆུ་/གནང་/རོགས།', 'chu nang rok.', 'Water, please. (lit. please give water)'],
        ['སང་ཉིན་/མཇལ་/ཡོང་།', 'sang nyin jel yong!', "See you tomorrow! (lit. we'll meet tomorrow)"],
        ['ཞིམ་པོ་/འདུག', 'shimpo duk!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'བསྟན་འཛིན་ལྟོགས་ཀྱི་འདུག', en: 'Tenzin is hungry', lines: [
      ['བཀྲ་ཤིས་བདེ་ལེགས~hello|། |ངའི་~my|མིང་~name|ལ་~(topic)|བསྟན་འཛིན་~Tenzin|ཟེར~is called|།', 'Tashi delek. Ngé ming la Tenzin zer.', 'Hello. My name is Tenzin.'],
      ['ང་~I|ལྟོགས་~hungry|ཀྱི་འདུག~am|།', 'Nga tok gi duk.', "I'm hungry."],
      ['ཆུ་~water|གནང་~give|རོགས~please|།', 'Chu nang rok.', 'Water, please.'],
      ['ཁ་ལག་~the food|ཞིམ་པོ་~delicious|འདུག~is|། |ཐུགས་རྗེ་ཆེ~thank you|།', 'Kha lak shimpo duk. Thuk je che.', 'The food is delicious. Thank you.']
    ] }
  ],
  script: {
    title: 'Tibetan script guide',
    intro: [
      'Tibetan is written left to right in the <b>Tibetan script</b>. Each consonant carries a built-in "a" sound; the vowels <b>i, u, e, o</b> are marks above or below it (ཀི ki, ཀུ ku, ཀེ ke, ཀོ ko).',
      'Syllables are separated by a small dot called the <b>tsheg</b> (་), and a vertical stroke, the <b>shad</b> (།), ends a sentence. Many letters in a syllable are <i>silent</i>, so spelling and pronunciation differ a lot.'
    ],
    sections: [
      { title: 'Consonants (1)', items: [
        ['ཀ', 'ka'], ['ཁ', 'kha'], ['ག', 'ga'], ['ང', 'nga'], ['ཅ', 'cha'], ['ཆ', 'chha (breathy ch)'], ['ཇ', 'ja'], ['ཉ', 'nya'],
        ['ཏ', 'ta'], ['ཐ', 'tha'], ['ད', 'da'], ['ན', 'na'], ['པ', 'pa'], ['ཕ', 'pha'], ['བ', 'ba']
      ] },
      { title: 'Consonants (2)', items: [
        ['མ', 'ma'], ['ཙ', 'tsa'], ['ཚ', 'tsha'], ['ཛ', 'dza'], ['ཝ', 'wa'], ['ཞ', 'zha (sh)'], ['ཟ', 'za (s)'], ['འ', "'a (vowel carrier)"],
        ['ཡ', 'ya'], ['ར', 'ra'], ['ལ', 'la'], ['ཤ', 'sha'], ['ས', 'sa'], ['ཧ', 'ha'], ['ཨ', 'a']
      ] }
    ]
  }
});
