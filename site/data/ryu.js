/* Okinawan (Central Okinawan / Uchinaaguchi, Shuri–Naha type) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Written in Japanese kana with extra small-kana spellings (てぃ ti, とぅ tu, どぅ du, ふぇ fe); "ー" makes a vowel long.
   Romanisation: simple Hepburn-style, long vowels written double (aa, ee, ii, oo, uu). Okinawan spelling is not fully standardised, and words vary from village to village.
   Numbers are the native counting forms (like Japanese hitotsu, futatsu …), used for counting things.
   Written without spaces, so "/" in phrases marks word-tile breaks (hidden on screen). */
WordBistro.addLanguage({
  code: 'ryu', name: 'Okinawan', native: 'ウチナーグチ', speech: '', dir: 'ltr', roman: true, noSpaces: true,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['はいさい', 'haisai', 'hello (said by men)'],
        ['はいたい', 'haitai', 'hello (said by women)'],
        ['めんそーれー', 'mensooree', 'welcome'],
        ['うきみそーちー', 'ukimisoochii', 'good morning (polite)'],
        ['にふぇーでーびる', 'nifeedeebiru', 'thank you'],
        ['ぐぶりーさびたん', 'guburii sabitan', 'sorry / excuse me (lit. I was rude)'],
        ['うー', 'uu', 'yes (polite)'],
        ['あらん', 'aran', 'no (lit. it is not)'],
        ['わん', 'wan', 'I / me'],
        ['うんじゅ', 'unju', 'you (polite)'],
        ['やー', 'yaa', 'you (informal)'],
        ['どぅし', 'dushi', 'friend'],
        ['いきが', 'ikiga', 'man'],
        ['いなぐ', 'inagu', 'woman'],
        ['ゆたさん', 'yutasan', 'good'],
        ['ちゅらさん', 'churasan', 'beautiful'],
        ['うちなーんちゅ', 'uchinaanchu', 'Okinawan person']
      ],
      phrases: [
        ['はいさい、/ぐすーよー！', 'Haisai, gusuuyoo!', 'Hello, everyone! (said by men)'],
        ['ちゃー/がんじゅー/やいびーみ？', 'Chaa ganjuu yaibiimi?', 'How are you? (lit. are you always well?)'],
        ['うー、/がんじゅー/やいびーん。', 'Uu, ganjuu yaibiin.', "Yes, I'm well."],
        ['わんねー/うちなーんちゅ/やいびーん。', 'Wannee uchinaanchu yaibiin.', 'I am Okinawan.'],
        ['いっぺー/にふぇーでーびる。', 'Ippee nifeedeebiru.', 'Thank you very much.']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['てぃーち', 'tiichi', 'one'],
        ['たーち', 'taachi', 'two'],
        ['みーち', 'miichi', 'three'],
        ['ゆーち', 'yuuchi', 'four'],
        ['いちち', 'ichichi', 'five'],
        ['むーち', 'muuchi', 'six'],
        ['ななち', 'nanachi', 'seven'],
        ['やーち', 'yaachi', 'eight'],
        ['くくぬち', 'kukunuchi', 'nine'],
        ['とぅー', 'tuu', 'ten'],
        ['みじ', 'miji', 'water'],
        ['まーさん', 'maasan', 'delicious / tasty'],
        ['いっぺー', 'ippee', 'very'],
        ['かむん', 'kamun', 'to eat'],
        ['ぬむん', 'numun', 'to drink'],
        ['ちゅー', 'chuu', 'today'],
        ['あちゃー', 'achaa', 'tomorrow'],
        ['ごーやー', 'gooyaa', 'bitter melon (goya)']
      ],
      phrases: [
        ['いっぺー/まーさん！', 'Ippee maasan!', "It's really delicious!"],
        ['まーさい/びーん。', 'Maasaibiin.', "It's delicious. (polite)"],
        ['みじ/ぬむん。', 'Miji numun.', 'I drink water.'],
        ['ごーやー/かむん。', 'Gooyaa kamun.', 'I eat bitter melon.'],
        ['てぃーち、/たーち、/みーち！', 'Tiichi, taachi, miichi!', 'One, two, three!']
      ] }
  ],
  stories: [
    { title: 'いっぺーまーさん', en: 'Really delicious', lines: [
      ['はいさい~hello (men)|！|わんねー~I (topic)|うちなーんちゅ~Okinawan person|やいびーん~am (polite)|。', 'Haisai! Wannee uchinaanchu yaibiin.', 'Hello! I am Okinawan.'],
      ['みじ~water|ぬむん~drink|。', 'Miji numun.', 'I drink water.'],
      ['ごーやー~bitter melon|いっぺー~very|まーさん~delicious|！', 'Gooyaa ippee maasan!', 'The goya is really delicious!'],
      ['にふぇーでーびる~thank you|！', 'Nifeedeebiru!', 'Thank you!']
    ] }
  ],
  script: {
    title: 'Kana guide for Okinawan',
    intro: [
      'Okinawan is usually written in Japanese <b>hiragana</b> and <b>katakana</b>, sometimes with kanji. There are no spaces between words.',
      'Okinawan has sounds Japanese lacks, so it uses <b>small kana</b> combinations like <b>てぃ</b> (ti) and <b>とぅ</b> (tu). The bar <b>ー</b> makes the vowel before it long.'
    ],
    sections: [
      { title: 'Basic hiragana', items: [
        ['あ', 'a'], ['い', 'i'], ['う', 'u'], ['え', 'e'], ['お', 'o'],
        ['か', 'ka'], ['さ', 'sa'], ['ち', 'chi'], ['な', 'na'], ['は', 'ha'],
        ['み', 'mi'], ['む', 'mu'], ['や', 'ya'], ['ゆ', 'yu'], ['わ', 'wa'], ['ん', 'n']
      ] },
      { title: 'Okinawan spellings', items: [
        ['てぃ', 'ti (てぃだ tida, sun)'], ['とぅ', 'tu (とぅー tuu, ten)'], ['どぅ', 'du (どぅし dushi, friend)'],
        ['ふぇ', 'fe (にふぇー nifee)'], ['ちゅ', 'chu (ちゅー chuu, today)'], ['ー', 'long vowel (まーさん maasan)']
      ] }
    ]
  }
});
