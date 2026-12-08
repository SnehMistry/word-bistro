/* Burmese — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Romanisation: simple learner-friendly spelling (no tone marks). Burmese has no spaces between words, so "/" in phrases marks word-tile breaks (hidden on screen). */
WordBistro.addLanguage({
  code: 'my', name: 'Burmese', native: 'မြန်မာ', speech: 'my-MM', dir: 'ltr', roman: true, noSpaces: true,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['မင်္ဂလာပါ', 'mingalaba', 'hello'],
        ['သွားတော့မယ်', 'thwa dau me', "goodbye (lit. I'm going now)"],
        ['ကျေးဇူးတင်ပါတယ်', 'kyay zu tin ba deh', 'thank you'],
        ['ဟုတ်ကဲ့', 'hoat keh', 'yes'],
        ['မဟုတ်ဘူး', 'ma hoat bu', "no (lit. it isn't so)"],
        ['တောင်းပန်ပါတယ်', 'taung ban ba deh', 'sorry (lit. I apologise)'],
        ['သူငယ်ချင်း', 'thu nge chin', 'friend'],
        ['ကျွန်တော်', 'kya naw', 'I (said by a man)'],
        ['ကျွန်မ', 'kya ma', 'I (said by a woman)'],
        ['ခင်ဗျား', 'khin bya', 'you (polite, said by a man)'],
        ['ရှင်', 'shin', 'you (polite, said by a woman)'],
        ['ကောင်း', 'kaung', 'good'],
        ['ယောက်ျား', 'yauk kya', 'man'],
        ['မိန်းမ', 'mein ma', 'woman'],
        ['ဆရာ', 'hsaya', 'teacher']
      ],
      phrases: [
        ['နေ/ကောင်း/လား', 'nay kaung la?', 'How are you? (lit. are you well?)'],
        ['နေ/ကောင်း/ပါ/တယ်/ကျေးဇူးတင်ပါတယ်', 'nay kaung ba deh, kyay zu tin ba deh.', "I'm fine, thank you."],
        ['ခင်ဗျား/နာမည်/ဘယ်လို/ခေါ်/လဲ', 'khin bya na meh beh lo khaw leh?', 'What is your name? (man speaking)'],
        ['ကျွန်တော့်/နာမည်/အောင်အောင်/ပါ', 'kya naw na meh Aung Aung ba.', 'My name is Aung Aung. (man speaking)'],
        ['တွေ့/ရ/တာ/ဝမ်းသာ/ပါ/တယ်', 'tway ya da wun tha ba deh.', 'Nice to meet you.'],
        ['နား/မ/လည်/ဘူး', 'na ma leh bu.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['တစ်', 'tit', 'one'],
        ['နှစ်', 'hnit', 'two'],
        ['သုံး', 'thoun', 'three'],
        ['လေး', 'lay', 'four'],
        ['ငါး', 'nga', 'five'],
        ['ခြောက်', 'chauk', 'six'],
        ['ခုနစ်', 'khun hnit', 'seven'],
        ['ရှစ်', 'shit', 'eight'],
        ['ကိုး', 'ko', 'nine'],
        ['တစ်ဆယ်', 'ta seh', 'ten'],
        ['ရေ', 'yay', 'water'],
        ['အစားအစာ', 'a sa a sa', 'food'],
        ['ထမင်း', 'htamin', 'rice / meal'],
        ['လက်ဖက်ရည်', 'laphet yay', 'tea'],
        ['ဒီနေ့', 'di nay', 'today'],
        ['မနက်ဖြန်', 'mane phyan', 'tomorrow']
      ],
      phrases: [
        ['ဘယ်လောက်/လဲ', 'beh lauk leh?', 'How much is it?'],
        ['အိမ်သာ/ဘယ်မှာ/လဲ', 'ein tha beh hma leh?', 'Where is the toilet?'],
        ['ဗိုက်/ဆာ/တယ်', 'baik hsa deh.', "I'm hungry. (lit. stomach is hungry)"],
        ['ရေ/ပေး/ပါ', 'yay pay ba.', 'Water, please. (lit. please give water)'],
        ['မနက်ဖြန်/တွေ့/မယ်', 'mane phyan tway meh!', 'See you tomorrow!'],
        ['စား/လို့/ကောင်း/တယ်', 'sa lo kaung deh!', "It's delicious! (lit. it's good to eat)"]
      ] }
  ],
  stories: [
    { title: 'အောင်အောင် ဗိုက်ဆာတယ်', en: 'Aung Aung is hungry', lines: [
      ['မင်္ဂလာပါ~hello|ကျွန်တော့်~my|နာမည်~name|အောင်အောင်~Aung Aung|ပါ~(polite)|။', 'Mingalaba. Kya naw na meh Aung Aung ba.', 'Hello. My name is Aung Aung.'],
      ['ဗိုက်~stomach|ဆာ~is hungry|တယ်~(statement)|။', 'Baik hsa deh.', "I'm hungry."],
      ['ရေ~water|ပေး~give|ပါ~(polite)|။', 'Yay pay ba.', 'Water, please.'],
      ['စားလို့~to eat|ကောင်း~good|တယ်~(statement)|ကျေးဇူးတင်ပါတယ်~thank you|။', 'Sa lo kaung deh. Kyay zu tin ba deh.', "It's delicious! Thank you."]
    ] }
  ],
  script: {
    title: 'Burmese script guide',
    intro: [
      'Burmese is written left to right in the round <b>Myanmar script</b>. Each consonant carries a built-in "a" sound; other vowels and tones are shown by marks above, below, before or after it. Words are written <b>without spaces</b>.',
      'Burmese has tones (low, high, creaky). The simple romanisation used here does not mark them, so listen closely.'
    ],
    sections: [
      { title: 'Basic consonants', items: [['က', 'k'], ['ခ', 'kh'], ['ဂ', 'g'], ['င', 'ng'], ['စ', 's'], ['ဆ', 'hs'], ['တ', 't'], ['ထ', 'ht'], ['န', 'n'], ['ပ', 'p'], ['ဗ', 'b'], ['မ', 'm'], ['ယ', 'y'], ['ရ', 'y (r in loanwords)'], ['လ', 'l'], ['သ', 'th (as in "thin")'], ['ဟ', 'h'], ['အ', 'vowel carrier (a)']] }
    ]
  }
});
