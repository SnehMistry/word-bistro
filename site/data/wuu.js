/* Wu Chinese (Shanghainese) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Simplified characters, using the common written forms for Shanghainese words (侬 you, 阿拉 we, 勿 not, 伐 question word).
   Romanisation: Wugniu (the Wu Chinese Society romanisation used by Wiktionary), written WITHOUT tone marks:
   Shanghainese tones change across whole words (tone sandhi), so beginners are best learning them by ear.
   q at the end = a short, cut-off syllable (glottal stop); gn = "ny"; zh = soft voiced "zh"; b, d, g, z, v, gh = murmured voiced sounds.
   Written without spaces, so "/" in phrases marks word-tile breaks (hidden on screen). */
WordBistro.addLanguage({
  code: 'wuu', name: 'Wu Chinese (Shanghainese)', native: '上海闲话', speech: 'wuu', dir: 'ltr', roman: true, noSpaces: true,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['侬好', 'non hau', 'hello (lit. you good)'],
        ['再会', 'tse we', 'goodbye'],
        ['谢谢侬', 'zhia zhia non', 'thank you'],
        ['请', 'chin', 'please'],
        ['是个', 'zy gheq', 'yes (lit. it is so)'],
        ['勿是', 'veq zy', 'no (lit. is not)'],
        ['对勿起', 'te veq chi', 'sorry'],
        ['朋友', 'baon yeu', 'friend'],
        ['我', 'ngu', 'I / me'],
        ['侬', 'non', 'you'],
        ['伊', 'yi', 'he / she'],
        ['阿拉', 'aq la', 'we / us'],
        ['好', 'hau', 'good'],
        ['男人', 'noe gnin', 'man'],
        ['女人', 'gny gnin', 'woman']
      ],
      phrases: [
        ['侬/好/伐？', 'non hau va?', 'How are you? (lit. are you well?)'],
        ['我/蛮好，/谢谢侬。', 'ngu me hau, zhia zhia non.', "I'm fine, thank you. (lit. I'm quite well)"],
        ['侬/叫/啥/名字？', 'non ciau sa min zy?', 'What is your name?'],
        ['我/叫/小明。', 'ngu ciau shiau min.', 'My name is Xiaoming.'],
        ['我/听/勿/懂。', 'ngu thin veq ton.', "I don't understand. (lit. I hear but don't understand)"]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['一', 'iq', 'one'],
        ['二', 'gni', 'two'],
        ['三', 'se', 'three'],
        ['四', 'sy', 'four'],
        ['五', 'ng', 'five'],
        ['六', 'loq', 'six'],
        ['七', 'chiq', 'seven'],
        ['八', 'paq', 'eight'],
        ['九', 'cieu', 'nine'],
        ['十', 'zeq', 'ten'],
        ['水', 'sy', 'water'],
        ['饭', 've', 'rice / meal'],
        ['吃', 'chiq', 'to eat / to drink'],
        ['好吃', 'hau chiq', 'delicious'],
        ['茶', 'zo', 'tea'],
        ['今朝', 'cin tsau', 'today'],
        ['明朝', 'min tsau', 'tomorrow']
      ],
      phrases: [
        ['几钿？', 'ci di?', 'How much is it?'],
        ['厕所/勒/啥地方？', 'tshy su leq sa di faon?', 'Where is the toilet? (lit. the toilet is at what place?)'],
        ['我/肚皮/饿了。', 'ngu du bi ngu leq.', "I'm hungry. (lit. my belly is hungry)"],
        ['请/拨/我/一杯/水。', 'chin peq ngu iq pe sy.', 'Water, please. (lit. please give me a glass of water)'],
        ['明朝/会！', 'min tsau we!', 'See you tomorrow!'],
        ['老/好吃/个！', 'lau hau chiq gheq!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: '小明肚皮饿了', en: 'Xiaoming is hungry', lines: [
      ['侬好~hello|！|我~I|叫~am called|小明~Xiaoming|。', 'Non hau! Ngu ciau Shiau-min.', 'Hello! My name is Xiaoming.'],
      ['我~I|肚皮~belly|饿了~hungry|。', 'Ngu du bi ngu leq.', "I'm hungry."],
      ['请~please|拨~give|我~me|一杯~a glass of|水~water|。', 'Chin peq ngu iq pe sy.', 'Water, please.'],
      ['老~very|好吃~delicious|个~(emphasis)|！|谢谢侬~thank you|！', 'Lau hau chiq gheq! Zhia zhia non!', "It's delicious! Thank you!"]
    ] }
  ],
  script: {
    title: 'Characters & Wugniu guide',
    intro: [
      'Shanghainese is written with <b>Simplified Chinese characters</b>, the same as Mandarin, plus a few special characters for Shanghainese words, like <b>侬</b> (you), <b>阿拉</b> (we) and <b>勿</b> (not). Each character is one syllable, and there are no spaces between words.',
      '<b>Wugniu</b> spells the sounds in Latin letters. Shanghainese keeps old <i>voiced</i> sounds (b, d, g, z, v) that Mandarin has lost, and short syllables ending in <b>q</b> are cut off sharply.'
    ],
    sections: [
      { title: 'Shanghainese words', items: [
        ['侬', 'non · you'], ['阿拉', 'aq la · we'], ['伊', 'yi · he / she'], ['勿', 'veq · not'],
        ['伐', 'va · question word (yes/no?)'], ['啥', 'sa · what'], ['个', 'gheq · of / emphasis'], ['拨', 'peq · to give']
      ] },
      { title: 'First characters', items: [
        ['人', 'gnin · person'], ['大', 'du · big'], ['小', 'shiau · small'], ['水', 'sy · water'],
        ['吃', 'chiq · eat / drink'], ['饭', 've · rice / meal'], ['好', 'hau · good'], ['我', 'ngu · I'],
        ['日', 'gniq · sun / day'], ['茶', 'zo · tea']
      ] }
    ]
  }
});
