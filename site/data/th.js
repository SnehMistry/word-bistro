/* Thai — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Romanisation: RTGS (no tone marks). Thai has no spaces between words, so "/" in phrases marks word-tile breaks (hidden on screen). */
WordBistro.addLanguage({
  code: 'th', name: 'Thai', native: 'ไทย', speech: 'th-TH', dir: 'ltr', roman: true, noSpaces: true,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['สวัสดี', 'sawatdi', 'hello (add khrap/kha to be polite)'],
        ['ลาก่อน', 'la kon', 'goodbye (for a long time)'],
        ['ขอบคุณ', 'khop khun', 'thank you (add khrap/kha to be polite)'],
        ['กรุณา', 'karuna', 'please (formal)'],
        ['ใช่', 'chai', "yes (lit. that's right)"],
        ['ไม่', 'mai', 'no / not'],
        ['ขอโทษ', 'kho thot', 'sorry / excuse me'],
        ['อรุณสวัสดิ์', 'arun sawat', 'good morning (formal)'],
        ['ราตรีสวัสดิ์', 'ratri sawat', 'good night (formal)'],
        ['เพื่อน', 'phuean', 'friend'],
        ['ผม', 'phom', 'I (said by a man)'],
        ['ฉัน', 'chan', 'I (said by a woman)'],
        ['คุณ', 'khun', 'you (polite)'],
        ['ดี', 'di', 'good'],
        ['ผู้ชาย', 'phu chai', 'man'],
        ['ผู้หญิง', 'phu ying', 'woman'],
        ['ครับ', 'khrap', 'polite word (said by a man)'],
        ['ค่ะ', 'kha', 'polite word (said by a woman)']
      ],
      phrases: [
        ['สบาย/ดี/ไหม/ครับ', 'sabai di mai khrap?', 'How are you? (man speaking)'],
        ['สบาย/ดี/ครับ/ขอบคุณ/ครับ', 'sabai di khrap, khop khun khrap.', "I'm fine, thank you. (man speaking)"],
        ['คุณ/ชื่อ/อะไร/ครับ', 'khun chue arai khrap?', 'What is your name? (man speaking)'],
        ['ผม/ชื่อ/สมชาย/ครับ', 'phom chue Somchai khrap.', 'My name is Somchai. (man speaking)'],
        ['ยินดี/ที่ได้/รู้จัก/ครับ', 'yindi thi dai ruchak khrap.', 'Nice to meet you. (man speaking)'],
        ['ผม/ไม่/เข้าใจ/ครับ', 'phom mai khaochai khrap.', "I don't understand. (man speaking)"]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['หนึ่ง', 'nueng', 'one'],
        ['สอง', 'song', 'two'],
        ['สาม', 'sam', 'three'],
        ['สี่', 'si', 'four'],
        ['ห้า', 'ha', 'five'],
        ['หก', 'hok', 'six'],
        ['เจ็ด', 'chet', 'seven'],
        ['แปด', 'paet', 'eight'],
        ['เก้า', 'kao', 'nine'],
        ['สิบ', 'sip', 'ten'],
        ['น้ำ', 'nam', 'water'],
        ['อาหาร', 'ahan', 'food'],
        ['อร่อย', 'aroi', 'delicious'],
        ['ข้าว', 'khao', 'rice'],
        ['วันนี้', 'wanni', 'today'],
        ['พรุ่งนี้', 'phrungni', 'tomorrow']
      ],
      phrases: [
        ['ราคา/เท่าไร/ครับ', 'rakha thaorai khrap?', 'How much is it? (man speaking)'],
        ['ห้องน้ำ/อยู่/ที่ไหน/ครับ', 'hong nam yu thinai khrap?', 'Where is the toilet? (man speaking)'],
        ['ผม/หิว/ครับ', 'phom hiu khrap.', "I'm hungry. (man speaking)"],
        ['ขอ/น้ำ/หน่อย/ครับ', 'kho nam noi khrap.', 'Water, please. (man speaking)'],
        ['เจอ/กัน/พรุ่งนี้/นะ', 'choe kan phrungni na!', 'See you tomorrow!'],
        ['อร่อย/มาก', 'aroi mak!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'สมชายหิว', en: 'Somchai is hungry', lines: [
      ['สวัสดี~hello|ครับ~(polite)|ผม~I|ชื่อ~am named|สมชาย~Somchai|ครับ~(polite)', 'Sawatdi khrap. Phom chue Somchai khrap.', 'Hello. My name is Somchai.'],
      ['ผม~I|หิว~am hungry|ครับ~(polite)', 'Phom hiu khrap.', "I'm hungry."],
      ['ขอ~may I have|น้ำ~water|หน่อย~a little|ครับ~(polite)', 'Kho nam noi khrap.', 'Water, please.'],
      ['อร่อย~delicious|มาก~very|ขอบคุณ~thank you|ครับ~(polite)', 'Aroi mak. Khop khun khrap.', "It's delicious! Thank you."]
    ] }
  ],
  script: {
    title: 'Thai script guide',
    intro: [
      'Thai is written left to right with <b>consonant letters</b> plus <b>vowel marks</b> that can sit before, after, above or below the consonant. Words are written <b>without spaces</b>; a space marks the end of a phrase or sentence.',
      'Thai has five tones. Tone marks above the letters and the class of the consonant together show the tone. The romanisation here (RTGS) does not mark tones, so listen closely.'
    ],
    sections: [
      { title: 'Common consonants', items: [['ก', 'k (g)'], ['ข', 'kh'], ['ค', 'kh'], ['ง', 'ng'], ['จ', 'ch (j)'], ['ช', 'ch'], ['ด', 'd'], ['ต', 't'], ['ท', 'th'], ['น', 'n'], ['บ', 'b'], ['ป', 'p'], ['พ', 'ph'], ['ม', 'm'], ['ย', 'y'], ['ร', 'r'], ['ล', 'l'], ['ว', 'w'], ['ส', 's'], ['ห', 'h'], ['อ', 'silent (vowel carrier)']] },
      { title: 'Vowel marks (shown on ก)', items: [['กา', 'ka (long a)'], ['กี', 'ki (long i)'], ['กู', 'ku (long u)'], ['เก', 'ke (long e)'], ['แก', 'kae'], ['โก', 'ko (long o)']] }
    ]
  }
});
