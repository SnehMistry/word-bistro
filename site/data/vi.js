/* Vietnamese — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Standard (Hanoi-based) spelling with full tone marks. */
WordBistro.addLanguage({
  code: 'vi', name: 'Vietnamese', native: 'Tiếng Việt', speech: 'vi-VN', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['xin chào', 'hello'],
        ['tạm biệt', 'goodbye'],
        ['cảm ơn', 'thank you'],
        ['làm ơn', 'please'],
        ['vâng', 'yes (polite)'],
        ['không', 'no'],
        ['xin lỗi', 'sorry / excuse me'],
        ['chào buổi sáng', 'good morning'],
        ['chúc ngủ ngon', 'good night'],
        ['bạn', 'friend / you (to a friend or peer)'],
        ['tôi', 'I'],
        ['tốt', 'good'],
        ['đàn ông', 'man'],
        ['phụ nữ', 'woman'],
        ['rất', 'very'],
        ['tên', 'name']
      ],
      phrases: [
        ['Bạn có khỏe không?', 'How are you?'],
        ['Tôi khỏe, cảm ơn.', "I'm fine, thank you."],
        ['Bạn tên là gì?', 'What is your name?'],
        ['Tôi tên là Lan.', 'My name is Lan.'],
        ['Rất vui được gặp bạn.', 'Nice to meet you.'],
        ['Tôi không hiểu.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['một', 'one'],
        ['hai', 'two'],
        ['ba', 'three'],
        ['bốn', 'four'],
        ['năm', 'five'],
        ['sáu', 'six'],
        ['bảy', 'seven'],
        ['tám', 'eight'],
        ['chín', 'nine'],
        ['mười', 'ten'],
        ['nước', 'water'],
        ['đồ ăn', 'food'],
        ['ngon', 'delicious'],
        ['hôm nay', 'today'],
        ['ngày mai', 'tomorrow'],
        ['cơm', 'cooked rice / meal'],
        ['cà phê', 'coffee'],
        ['phở', 'pho (noodle soup)']
      ],
      phrases: [
        ['Cái này bao nhiêu tiền?', 'How much is this?'],
        ['Nhà vệ sinh ở đâu?', 'Where is the toilet?'],
        ['Tôi đói.', "I'm hungry."],
        ['Làm ơn cho tôi nước.', 'Water, please. (lit. please give me water)'],
        ['Hẹn gặp lại ngày mai!', 'See you tomorrow!'],
        ['Ngon quá!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Lan đói', en: 'Lan is hungry', lines: [
      ['Xin chào~hello|,|tôi~I|tên là~am named|Lan~Lan|.', "Hello, I'm Lan."],
      ['Tôi~I|đói~hungry|.', "I'm hungry."],
      ['Làm ơn~please|cho~give|tôi~me|nước~water|.', 'Water, please.'],
      ['Phở~pho|ngon quá~so delicious|!|Cảm ơn~thank you|!', 'The pho is so delicious! Thank you!']
    ] }
  ]
});
