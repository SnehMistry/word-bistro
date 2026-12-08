/* Amharic — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'am', name: 'Amharic', native: 'አማርኛ', speech: 'am-ET', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['ሰላም', 'selam', 'hello (lit. peace)'],
        ['ደህና ሁን', 'dehna hun', 'goodbye (to a man)'],
        ['አመሰግናለሁ', 'ameseginalehu', 'thank you'],
        ['እባክዎ', 'ebakwo', 'please (polite)'],
        ['አዎ', 'awo', 'yes'],
        ['አይ', 'ay', 'no'],
        ['ይቅርታ', 'yiqirta', 'sorry / excuse me'],
        ['እንደምን አደርክ', 'endemin aderk', 'good morning (to a man)'],
        ['ደህና እደር', 'dehna eder', 'good night (to a man)'],
        ['ጓደኛ', 'gwadegna', 'friend'],
        ['እኔ', 'ene', 'I'],
        ['አንተ', 'ante', 'you (to a man)'],
        ['አንቺ', 'anchi', 'you (to a woman)'],
        ['ጥሩ', 'tiru', 'good'],
        ['ወንድ', 'wend', 'man'],
        ['ሴት', 'set', 'woman']
      ],
      phrases: [
        ['እንዴት ነህ?', 'endet neh?', 'How are you? (to a man)'],
        ['ደህና ነኝ፣ አመሰግናለሁ።', 'dehna negn, ameseginalehu.', "I'm fine, thank you."],
        ['ስምህ ማን ነው?', 'simih man new?', 'What is your name? (to a man)'],
        ['ስሜ አበበ ነው።', 'sime Abebe new.', 'My name is Abebe.'],
        ['ስለተዋወቅን ደስ ብሎኛል።', 'siletewawekin des bilognal.', 'Nice to meet you.'],
        ['አልገባኝም።', 'algebagnim.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['አንድ', 'and', 'one'],
        ['ሁለት', 'hulet', 'two'],
        ['ሶስት', 'sost', 'three'],
        ['አራት', 'arat', 'four'],
        ['አምስት', 'amist', 'five'],
        ['ስድስት', 'sidist', 'six'],
        ['ሰባት', 'sebat', 'seven'],
        ['ስምንት', 'simint', 'eight'],
        ['ዘጠኝ', 'zetegn', 'nine'],
        ['አስር', 'asir', 'ten'],
        ['ውሃ', 'wuha', 'water'],
        ['ምግብ', 'migib', 'food'],
        ['ጣፋጭ', 'tafach', 'delicious (also: sweet)'],
        ['እንጀራ', 'injera', 'injera (sourdough flatbread)'],
        ['ቡና', 'buna', 'coffee'],
        ['ዛሬ', 'zare', 'today'],
        ['ነገ', 'nege', 'tomorrow']
      ],
      phrases: [
        ['ስንት ነው?', 'sint new?', 'How much is it?'],
        ['ሽንት ቤት የት ነው?', 'shint bet yet new?', 'Where is the toilet?'],
        ['ርቦኛል።', 'rabognal.', "I'm hungry."],
        ['እባክዎ ውሃ ይስጡኝ።', 'ebakwo wuha yistugn.', 'Water, please. (lit. please give me water)'],
        ['ነገ እንገናኝ!', 'nege engenagn!', "See you tomorrow! (lit. let's meet tomorrow)"],
        ['በጣም ጣፋጭ ነው!', 'betam tafach new!', "It's delicious! (lit. it's very tasty)"]
      ] }
  ],
  stories: [
    { title: 'አበበ ርቦታል', en: 'Abebe is hungry', lines: [
      ['ሰላም~hello|!|ስሜ~my name|አበበ~Abebe|ነው~is|።', 'Selam! Sime Abebe new.', 'Hello! My name is Abebe.'],
      ['ርቦኛል~I am hungry|።', 'Rabognal.', "I'm hungry."],
      ['እባክዎ~please|ውሃ~water|ይስጡኝ~give me|።', 'Ebakwo wuha yistugn.', 'Water, please.'],
      ['ምግቡ~the food|በጣም~very|ጣፋጭ~delicious|ነው~is|!|አመሰግናለሁ~thank you|!', 'Migibu betam tafach new! Ameseginalehu!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Ge\'ez (Ethiopic) script guide',
    intro: [
      'Amharic is written in the <b>Ge\'ez</b> (Ethiopic) script, called <i>fidel</i>, from left to right. Each symbol stands for a whole <b>syllable</b>: a consonant plus a vowel.',
      'Every consonant has <b>7 forms</b>, one for each vowel, made by adding small marks or changing the shape a little. Learn one row and you can spot the pattern in the others.'
    ],
    sections: [
      { title: 'One full row: l + 7 vowels', items: [['ለ', 'le'], ['ሉ', 'lu'], ['ሊ', 'li'], ['ላ', 'la'], ['ሌ', 'lé'], ['ል', 'l / li (short)'], ['ሎ', 'lo']] },
      { title: 'Base letters (first form)', items: [['ሀ', 'he'], ['መ', 'me'], ['ረ', 're'], ['ሰ', 'se'], ['ሸ', 'she'], ['በ', 'be'], ['ተ', 'te'], ['ነ', 'ne'], ['አ', 'a (vowel carrier)'], ['ከ', 'ke'], ['ወ', 'we'], ['ዘ', 'ze'], ['የ', 'ye'], ['ደ', 'de'], ['ገ', 'ge'], ['ጠ', 'te (with a pop, like t\')'], ['ፈ', 'fe']] }
    ]
  }
});
