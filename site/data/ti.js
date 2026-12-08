/* Tigrinya — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ti', name: 'Tigrinya', native: 'ትግርኛ', speech: 'ti-ER', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['ሰላም', 'selam', 'hello (lit. peace)'],
        ['ደሓን ኩን', 'dehan kun', 'goodbye (to a man)'],
        ['የቐንየለይ', 'yekenyeley', 'thank you'],
        ['በጃኻ', 'bejaka', 'please (to a man)'],
        ['በጃኺ', 'bejaki', 'please (to a woman)'],
        ['እወ', 'iwe', 'yes'],
        ['ኣይፋል', 'ayfal', 'no'],
        ['ይቕሬታ', 'yiqreta', 'sorry / excuse me'],
        ['ከመይ ሓዲርካ', 'kemey hadirka', 'good morning (to a man; lit. how did you spend the night?)'],
        ['ዓርኪ', '\'arki', 'friend'],
        ['ኣነ', 'ane', 'I'],
        ['ንስኻ', 'niska', 'you (to a man)'],
        ['ንስኺ', 'niski', 'you (to a woman)'],
        ['ጽቡቕ', 'tsibuq', 'good'],
        ['ሰብኣይ', 'seb\'ay', 'man'],
        ['ሰበይቲ', 'sebeyti', 'woman']
      ],
      phrases: [
        ['ከመይ ኣለኻ?', 'kemey aleka?', 'How are you? (to a man)'],
        ['ደሓን እየ፣ የቐንየለይ።', 'dehan iye, yekenyeley.', "I'm fine, thank you."],
        ['ስምካ መን እዩ?', 'simka men iyu?', 'What is your name? (to a man)'],
        ['ስመይ ሳባ እዩ።', 'simey Saba iyu.', 'My name is Saba.'],
        ['ብጣዕሚ የቐንየለይ።', 'bta\'mi yekenyeley.', 'Thank you very much.']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ሓደ', 'hade', 'one'],
        ['ክልተ', 'kilte', 'two'],
        ['ሰለስተ', 'seleste', 'three'],
        ['ኣርባዕተ', 'arba\'te', 'four'],
        ['ሓሙሽተ', 'hamushte', 'five'],
        ['ሽዱሽተ', 'shidushte', 'six'],
        ['ሸውዓተ', 'shew\'ate', 'seven'],
        ['ሸሞንተ', 'shemonte', 'eight'],
        ['ትሽዓተ', 'tish\'ate', 'nine'],
        ['ዓሰርተ', '\'aserte', 'ten'],
        ['ማይ', 'may', 'water'],
        ['መግቢ', 'megbi', 'food'],
        ['ጥዑም', 'ti\'um', 'delicious / tasty'],
        ['ቡን', 'bun', 'coffee'],
        ['ሎሚ', 'lomi', 'today'],
        ['ጽባሕ', 'tsibah', 'tomorrow']
      ],
      phrases: [
        ['ክንደይ እዩ?', 'kindey iyu?', 'How much is it?'],
        ['ሽቓቕ ኣበይ ኣሎ?', 'shiqaq abey alo?', 'Where is the toilet?'],
        ['በጃኻ ማይ ሃበኒ።', 'bejaka may habeni.', 'Water, please. (to a man; lit. please give me water)'],
        ['ጽባሕ ንራኸብ!', 'tsibah nirakeb!', "See you tomorrow! (lit. let's meet tomorrow)"],
        ['ጥዑም እዩ!', 'ti\'um iyu!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'ሳባ', en: 'Saba', lines: [
      ['ሰላም~hello|!|ስመይ~my name|ሳባ~Saba|እዩ~is|።', 'Selam! Simey Saba iyu.', 'Hello! My name is Saba.'],
      ['በጃኻ~please|ማይ~water|ሃበኒ~give me|።', 'Bejaka may habeni.', 'Water, please.'],
      ['መግቢ~food|ጥዑም~delicious|እዩ~is|!|የቐንየለይ~thank you|!', 'Megbi ti\'um iyu! Yekenyeley!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Ge\'ez (Ethiopic) script guide',
    intro: [
      'Tigrinya is written in the <b>Ge\'ez</b> (Ethiopic) script, called <i>fidel</i>, from left to right. Each symbol stands for a whole <b>syllable</b>: a consonant plus a vowel.',
      'Every consonant has <b>7 forms</b>, one for each vowel, made by adding small marks or changing the shape a little. Tigrinya also uses a few letters that Amharic does not, such as ቐ and ኸ.'
    ],
    sections: [
      { title: 'One full row: l + 7 vowels', items: [['ለ', 'le'], ['ሉ', 'lu'], ['ሊ', 'li'], ['ላ', 'la'], ['ሌ', 'lé'], ['ል', 'l / li (short)'], ['ሎ', 'lo']] },
      { title: 'Base letters (first form)', items: [['ሀ', 'he'], ['ለ', 'le'], ['ሐ', 'he (from the throat)'], ['መ', 'me'], ['ረ', 're'], ['ሰ', 'se'], ['ሸ', 'she'], ['ቀ', 'qe'], ['ቐ', 'qhe (Tigrinya)'], ['በ', 'be'], ['ተ', 'te'], ['ነ', 'ne'], ['አ', 'e (vowel carrier; ኣ is a)'], ['ከ', 'ke'], ['ኸ', 'khe (Tigrinya)'], ['ወ', 'we'], ['ዐ', '\'a (throat sound)'], ['ዘ', 'ze'], ['የ', 'ye'], ['ደ', 'de']] }
    ]
  }
});
