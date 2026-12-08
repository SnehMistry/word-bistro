/* Ainu (Hokkaido Ainu, mainly Saru dialect) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Ainu is taught in two writing systems: the standard Latin romanisation (shown here in the romanisation column, with "=" marking
   person prefixes such as ku= "I" and e= "you") and Japanese katakana with extra small letters for final consonants
   (ㇰ k, ㇱ s, ㇷ゚ p, ㇺ m, ㇻ ㇼ ㇽ r). This file uses katakana with the Latin romanisation alongside.
   Words differ between local dialects. Ainu is normally written with spaces in both systems; here "/" in phrases marks word-tile breaks (hidden on screen). */
WordBistro.addLanguage({
  code: 'ain', name: 'Ainu', native: 'アイヌ・イタㇰ (Aynu itak)', speech: '', dir: 'ltr', roman: true, noSpaces: true,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['イランカラㇷ゚テ', 'irankarapte', 'hello'],
        ['イヤイライケレ', 'iyayraykere', 'thank you'],
        ['エ', 'e', 'yes'],
        ['ソモ', 'somo', 'no / not'],
        ['クアニ', 'kuani', 'I / me'],
        ['エアニ', 'eani', 'you (one person)'],
        ['アイヌ', 'aynu', 'Ainu / human being'],
        ['オッカヨ', 'okkayo', 'man'],
        ['メノコ', 'menoko', 'woman'],
        ['エカシ', 'ekasi', 'grandfather / elder (man)'],
        ['フチ', 'huci', 'grandmother / elder (woman)'],
        ['ピㇼカ', 'pirka', 'good / beautiful'],
        ['ポロ', 'poro', 'big'],
        ['ポン', 'pon', 'small'],
        ['カムイ', 'kamuy', 'god / spirit'],
        ['チセ', 'cise', 'house'],
        ['セタ', 'seta', 'dog']
      ],
      phrases: [
        ['イランカラㇷ゚テ、/エカシ！', 'Irankarapte, ekasi!', 'Hello, grandfather!'],
        ['イヤイライケレ、/フチ！', 'Iyayraykere, huci!', 'Thank you, grandmother!'],
        ['クアニ/アナㇰネ/アイヌ/クネ。', 'Kuani anakne aynu ku=ne.', 'I am Ainu.'],
        ['エアニ/アナㇰネ/アイヌ/エネ/ヤ？', 'Eani anakne aynu e=ne ya?', 'Are you Ainu?'],
        ['ク/エラムシカリ。', 'Ku=eramiskari.', "I don't know."],
        ['ピㇼカ/メノコ', 'pirka menoko', 'a beautiful woman']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['シネ', 'sine', 'one'],
        ['トゥ', 'tu', 'two'],
        ['レ', 're', 'three'],
        ['イネ', 'ine', 'four'],
        ['アシㇰネ', 'asikne', 'five'],
        ['イワン', 'iwan', 'six'],
        ['アㇻワン', 'arwan', 'seven'],
        ['トゥペサン', 'tupesan', 'eight'],
        ['シネペサン', 'sinepesan', 'nine'],
        ['ワン', 'wan', 'ten'],
        ['ワッカ', 'wakka', 'water'],
        ['アエㇷ゚', 'aep', 'food'],
        ['オハウ', 'ohaw', 'soup'],
        ['チェㇷ゚', 'cep', 'fish'],
        ['カㇺ', 'kam', 'meat'],
        ['ケラアン', 'keraan', 'delicious (lit. it has taste)'],
        ['タント', 'tanto', 'today'],
        ['ニサッタ', 'nisatta', 'tomorrow']
      ],
      phrases: [
        ['ワッカ/クク/ルスイ。', 'Wakka ku=ku rusuy.', 'I want to drink water.'],
        ['アエㇷ゚/クエ/ルスイ。', 'Aep ku=e rusuy.', 'I want to eat (food).'],
        ['オハウ/ケラアン！', 'Ohaw keraan!', 'The soup is delicious!'],
        ['シネ、/トゥ、/レ！', 'Sine, tu, re!', 'One, two, three!']
      ] }
  ],
  stories: [
    { title: 'オハウ ケラアン', en: 'The soup is delicious', lines: [
      ['イランカラㇷ゚テ~hello|！|クアニ~I|アナㇰネ~as for|アイヌ~Ainu|クネ~I am|。', 'Irankarapte! Kuani anakne aynu ku=ne.', 'Hello! I am Ainu.'],
      ['アエㇷ゚~food|クエ~I eat|ルスイ~want|。', 'Aep ku=e rusuy.', 'I want to eat.'],
      ['オハウ~soup|ケラアン~is delicious|！', 'Ohaw keraan!', 'The soup is delicious!'],
      ['イヤイライケレ~thank you|！', 'Iyayraykere!', 'Thank you!']
    ] }
  ],
  script: {
    title: 'Ainu katakana guide',
    intro: [
      'Ainu is written in <b>katakana</b> (as in Japan) or in <b>Latin letters</b>. Both are used in Ainu teaching today.',
      'Ainu words can end in consonants, so Ainu katakana adds <b>small letters</b> for final sounds: <b>アㇰ</b> = ak, <b>アㇷ゚</b> = ap. In Latin spelling, <b>c</b> sounds like "ch" or "ts", and <b>y</b> and <b>w</b> are glides.'
    ],
    sections: [
      { title: 'Basic katakana', items: [
        ['ア', 'a'], ['イ', 'i'], ['ウ', 'u'], ['エ', 'e'], ['オ', 'o'],
        ['カ', 'ka'], ['シ', 'si'], ['セ', 'se'], ['チ', 'ci'], ['ト', 'to'],
        ['トゥ', 'tu'], ['ネ', 'ne'], ['ポ', 'po'], ['メ', 'me'], ['ワ', 'wa'], ['ン', 'n']
      ] },
      { title: 'Small final letters', items: [
        ['ㇰ', 'k (アナㇰネ anakne)'], ['ㇱ', 's'], ['ㇳ', 't'], ['ㇷ゚', 'p (アエㇷ゚ aep)'],
        ['ㇺ', 'm (カㇺ kam)'], ['ㇻ', 'r after a (アㇻワン arwan)'], ['ㇼ', 'r after i (ピㇼカ pirka)'], ['ㇽ', 'r after u']
      ] }
    ]
  }
});
