/* Chechen — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Cyrillic with the palochka Ӏ (a throat sound). Simple learner transliteration:
   kh = х (throaty h), h' = хь (breathy h from the throat), h = хӀ, gh = гӀ (gargled r), q = кх (deep k), ' after a consonant = ejective (кӀ k', тӀ t', цӀ ts'),
   ' alone = Ӏ (tight throat sound) or ъ (catch in the breath), ä / ö / ü = аь / оь / уь.
   Chechen verbs and adjectives change with noun class (and some forms with gender); we use the form for a man where it matters and say so. */
WordBistro.addLanguage({
  code: 'ce', name: 'Chechen', native: 'Нохчийн мотт', speech: 'ce-RU', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['Маршалла ду хьоьга', "marshalla du h'öga", 'hello (lit. peace to you)'],
        ['Ӏодика йойла', "'odika yoyla", 'goodbye'],
        ['Баркалла', 'barkalla', 'thank you'],
        ['Дехар до', 'dekhar do', 'please (lit. I ask)'],
        ['ХӀаъ', "ha'", 'yes'],
        ['ХӀан-хӀа', 'han-ha', 'no'],
        ['Бехк ма биллалахь', "bekhk ma billalah'", 'sorry (lit. do not blame me)'],
        ['Ӏуьйре дика хуьлда', "'üyre dika khülda", 'good morning (lit. may the morning be good)'],
        ['ДоттагӀ', 'dottagh', 'friend'],
        ['Со', 'so', 'I'],
        ['Хьо', "h'o", 'you'],
        ['Дика', 'dika', 'good'],
        ['Стаг', 'stag', 'man / person'],
        ['Зуда', 'zuda', 'woman / wife']
      ],
      phrases: [
        ['Муха ду хьо?', "mukha du h'o?", 'How are you?'],
        ['Дика ду, баркалла.', 'dika du, barkalla.', "I'm fine, thank you."],
        ['Хьан цӀе хӀун ю?', "h'an ts'e hun yu?", 'What is your name?'],
        ['Сан цӀе Ахьмад ю.', "san ts'e Ah'mad yu.", 'My name is Ahmad.'],
        ['Марша вогӀийла!', 'marsha voghiyla!', 'Welcome! (to a man)'],
        ['Суна ца кхета.', 'suna tsa qeta.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['цхьаъ', "tsh'a'", 'one'],
        ['шиъ', "shi'", 'two'],
        ['кхоъ', "qo'", 'three'],
        ['диъ', "di'", 'four'],
        ['пхиъ', "pkhi'", 'five'],
        ['ялх', 'yalkh', 'six'],
        ['ворхӀ', 'vorh', 'seven'],
        ['бархӀ', 'barh', 'eight'],
        ['исс', 'iss', 'nine'],
        ['итт', 'itt', 'ten'],
        ['хи', 'khi', 'water'],
        ['даар', 'daar', 'food'],
        ['мерза', 'merza', 'tasty / sweet'],
        ['тахана', 'takhana', 'today'],
        ['кхана', 'qana', 'tomorrow'],
        ['бепиг', 'bepig', 'bread'],
        ['чай', 'chay', 'tea']
      ],
      phrases: [
        ['ХӀара мел ахча ду?', 'hara mel akhcha du?', 'How much is this? (lit. how much money is this?)'],
        ['Со меца ву.', 'so metsa vu.', "I'm hungry. (said by a man)"],
        ['Хи ло суна, дехар до.', 'khi lo suna, dekhar do.', 'Water, please. (lit. give me water, I ask)'],
        ['Мерза ду!', 'merza du!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Ахьмад меца ву', en: 'Ahmad is hungry', lines: [
      ['Маршалла~peace|ду~is|хьоьга~to you|!|Сан~my|цӀе~name|Ахьмад~Ahmad|ю~is|.', "Marshalla du h'öga! San ts'e Ah'mad yu.", 'Hello! My name is Ahmad.'],
      ['Со~I|меца~hungry|ву~am|.', 'So metsa vu.', "I'm hungry."],
      ['Хи~water|ло~give|суна~to me|,|дехар~request|до~I make|.', 'Khi lo suna, dekhar do.', 'Water, please.'],
      ['Мерза~tasty|ду~it is|!|Баркалла~thank you|!', 'Merza du! Barkalla!', "It's delicious! Thank you!"]
    ] }
  ],
  script: {
    title: 'Chechen Cyrillic guide',
    intro: [
      'Chechen is written in the <b>Cyrillic</b> alphabet. Extra sounds are made by adding letters: <b>ь</b> or <b>Ӏ</b> after a letter changes its sound, so <b>к</b>, <b>кх</b>, <b>къ</b> and <b>кӀ</b> are four different sounds.',
      'The tall stick <b>Ӏ</b> (palochka) is a letter of its own: alone it is a tight sound in the throat, and after a consonant it makes it sharper (ejective).'
    ],
    sections: [
      { title: 'Special Chechen letters', items: [
        ['Ӏ', "' (palochka, tight throat sound)"], ['Аь', 'ä (as in cat)'], ['Оь', 'ö'], ['Уь', 'ü'],
        ['Хь', "h' (breathy h from the throat)"], ['ХӀ', 'h'], ['ГӀ', 'gh (gargled r)'], ['Кх', 'q (deep k)'],
        ['КӀ', "k' (sharp k)"], ['ТӀ', "t' (sharp t)"], ['ЦӀ', "ts' (sharp ts)"], ['ЧӀ', "ch' (sharp ch)"]
      ] },
      { title: 'Common Cyrillic letters', items: [
        ['А', 'a'], ['Б', 'b'], ['В', 'v / w'], ['Д', 'd'], ['Е', 'ye / e'], ['З', 'z'], ['И', 'i'], ['Л', 'l'],
        ['М', 'm'], ['Н', 'n'], ['О', 'o'], ['Р', 'r'], ['С', 's'], ['Т', 't'], ['Х', 'kh'], ['Ц', 'ts'], ['Ч', 'ch'], ['Ш', 'sh']
      ] }
    ]
  }
});
