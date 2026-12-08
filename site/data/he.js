/* Hebrew — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Romanisation: simple learner style; "kh" is the throaty sound in "Bach". */
WordBistro.addLanguage({
  code: 'he', name: 'Hebrew', native: 'עברית', speech: 'he-IL', dir: 'rtl', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['שלום', 'shalom', 'hello / goodbye (lit. peace)'],
        ['להתראות', 'lehitra\'ot', 'see you / bye'],
        ['תודה', 'toda', 'thank you'],
        ['בבקשה', 'bevakasha', 'please'],
        ['כן', 'ken', 'yes'],
        ['לא', 'lo', 'no'],
        ['סליחה', 'slikha', 'sorry / excuse me'],
        ['בוקר טוב', 'boker tov', 'good morning'],
        ['לילה טוב', 'laila tov', 'good night'],
        ['חבר', 'khaver', 'friend (male)'],
        ['אני', 'ani', 'I'],
        ['אתה', 'ata', 'you (to a man)'],
        ['את', 'at', 'you (to a woman)'],
        ['טוב', 'tov', 'good'],
        ['איש', 'ish', 'man'],
        ['אישה', 'isha', 'woman']
      ],
      phrases: [
        ['מה שלומך?', 'ma shlomkha?', 'How are you? (to a man)'],
        ['טוב, תודה.', 'tov, toda.', "I'm fine, thank you."],
        ['איך קוראים לך?', 'eikh korim lekha?', 'What is your name? (to a man)'],
        ['קוראים לי דני.', 'korim li Dani.', 'My name is Dani.'],
        ['נעים מאוד.', 'na\'im me\'od.', 'Nice to meet you. (lit. very pleasant)'],
        ['אני לא מבין.', 'ani lo mevin.', "I don't understand. (said by a man)"]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['אחת', 'akhat', 'one'],
        ['שתיים', 'shtayim', 'two'],
        ['שלוש', 'shalosh', 'three'],
        ['ארבע', 'arba', 'four'],
        ['חמש', 'khamesh', 'five'],
        ['שש', 'shesh', 'six'],
        ['שבע', 'sheva', 'seven'],
        ['שמונה', 'shmone', 'eight'],
        ['תשע', 'tesha', 'nine'],
        ['עשר', 'eser', 'ten'],
        ['מים', 'mayim', 'water'],
        ['אוכל', 'okhel', 'food'],
        ['טעים', 'ta\'im', 'delicious / tasty'],
        ['לחם', 'lekhem', 'bread'],
        ['היום', 'hayom', 'today'],
        ['מחר', 'makhar', 'tomorrow']
      ],
      phrases: [
        ['כמה זה עולה?', 'kama ze ole?', 'How much is it?'],
        ['איפה השירותים?', 'eifo hasherutim?', 'Where is the toilet?'],
        ['אני רעב.', 'ani ra\'ev.', "I'm hungry. (said by a man)"],
        ['מים, בבקשה.', 'mayim, bevakasha.', 'Water, please.'],
        ['נתראה מחר!', 'nitra\'e makhar!', 'See you tomorrow!'],
        ['טעים מאוד!', 'ta\'im me\'od!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'דני רעב', en: 'Dani is hungry', lines: [
      ['שלום~hello|!|קוראים~(they) call|לי~me|דני~Dani|.', 'Shalom! Korim li Dani.', 'Hello! My name is Dani.'],
      ['אני~I|רעב~hungry|.', 'Ani ra\'ev.', "I'm hungry."],
      ['מים~water|ולחם~and bread|,|בבקשה~please|.', 'Mayim ve-lekhem, bevakasha.', 'Water and bread, please.'],
      ['האוכל~the food|טעים~delicious|מאוד~very|!|תודה~thank you|!', 'Ha-okhel ta\'im me\'od! Toda!', 'The food is very tasty! Thank you!']
    ] }
  ],
  script: {
    title: 'Hebrew alphabet guide',
    intro: [
      'Hebrew is written <b>right to left</b> with 22 letters, all consonants. Everyday text usually leaves the vowels out, so you learn words by sight.',
      'Five letters have a different shape at the end of a word: כ→ך, מ→ם, נ→ן, פ→ף, צ→ץ.'
    ],
    sections: [
      { title: 'Letters', items: [['א', 'silent / vowel carrier'], ['ב', 'b / v'], ['ג', 'g'], ['ד', 'd'], ['ה', 'h'], ['ו', 'v / o / u'], ['ז', 'z'], ['ח', 'kh'], ['ט', 't'], ['י', 'y / i'], ['כ', 'k / kh'], ['ל', 'l'], ['מ', 'm'], ['נ', 'n'], ['ס', 's'], ['ע', 'silent / vowel carrier'], ['פ', 'p / f'], ['צ', 'ts'], ['ק', 'k'], ['ר', 'r'], ['ש', 'sh / s'], ['ת', 't']] }
    ]
  }
});
