/* Balinese — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Balinese has speech levels: a common everyday register (basa andap / kepara) and polite registers (basa alus) used with elders, strangers and in formal settings.
   We use the common everyday register, plus the polite word where it is the standard greeting or courtesy (Om Swastiastu, Suksma, Nggih, Rahajeng semeng),
   and mark those "(polite)". Latin script, standard modern spelling. */
WordBistro.addLanguage({
  code: 'ban', name: 'Balinese', native: 'Basa Bali', speech: 'ban-ID', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['Om Swastiastu', 'hello (polite, traditional Hindu greeting)'],
        ['Om Santih Santih Santih Om', 'goodbye (polite, traditional closing greeting)'],
        ['suksma', 'thank you (polite)'],
        ['durus', 'please / go ahead (polite)'],
        ['nggih', 'yes (polite)'],
        ['sing', 'no / not'],
        ['nenten', 'no (polite)'],
        ['ampura', 'sorry / excuse me'],
        ['rahajeng semeng', 'good morning (polite)'],
        ['rahajeng wengi', 'good night / good evening (polite)'],
        ['timpal', 'friend'],
        ['tiang', 'I / me'],
        ['ragane', 'you (polite)'],
        ['cai', 'you (casual, to an equal)'],
        ['luung', 'good'],
        ['anak muani', 'man'],
        ['anak luh', 'woman']
      ],
      phrases: [
        ['Kenken kabare?', 'How are you? (lit. how is the news?)'],
        ['Becik, suksma.', "I'm fine, thank you. (polite)"],
        ['Sira wastan ragane?', 'What is your name? (polite)'],
        ['Wastan tiange Wayan.', 'My name is Wayan.'],
        ['Tiang sing ngerti.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['besik', 'one'],
        ['dua', 'two'],
        ['telu', 'three'],
        ['papat', 'four'],
        ['lima', 'five'],
        ['nem', 'six'],
        ['pitu', 'seven'],
        ['kutus', 'eight'],
        ['sia', 'nine'],
        ['dasa', 'ten'],
        ['yeh', 'water'],
        ['nasi', 'rice (cooked) / food'],
        ['jaen', 'delicious'],
        ['dinane jani', 'today'],
        ['buin mani', 'tomorrow'],
        ['kopi', 'coffee'],
        ['seduk', 'hungry']
      ],
      phrases: [
        ['Aji kuda?', 'How much is it?'],
        ['Dija toilete?', 'Where is the toilet?'],
        ['Tiang seduk.', "I'm hungry."],
        ['Nunas yeh.', 'Water, please. (lit. I ask for water)'],
        ['Jaen gati!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'Wayan seduk', en: 'Wayan is hungry', lines: [
      ['Om~(sacred syllable)|Swastiastu~hello|!|Wastan~name|tiange~my|Wayan~Wayan|.', 'Hello! My name is Wayan.'],
      ['Tiang~I|seduk~hungry|.', "I'm hungry."],
      ['Nunas~I ask for|yeh~water|.', 'Water, please.'],
      ['Jaen~delicious|gati~very|!|Suksma~thank you|!', "It's delicious! Thank you!"]
    ] }
  ]
});
