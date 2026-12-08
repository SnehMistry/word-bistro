/* Javanese — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Everyday ngoko (casual) Javanese, with common krama (polite) forms marked "(polite)".
   Standard spelling: "a" is often said like "o" (sega = sego, kanca = konco). */
WordBistro.addLanguage({
  code: 'jv', name: 'Javanese', native: 'Basa Jawa', speech: 'jv-ID', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['sugeng rawuh', 'welcome (polite)'],
        ['pamit', 'goodbye (said when leaving)'],
        ['matur nuwun', 'thank you (polite)'],
        ['mangga', 'please / go ahead (polite)'],
        ['iya', 'yes'],
        ['inggih', 'yes (polite)'],
        ['ora', 'no / not'],
        ['mboten', 'no (polite)'],
        ['nyuwun sewu', 'excuse me (polite)'],
        ['sugeng enjing', 'good morning (polite)'],
        ['sugeng dalu', 'good night (polite)'],
        ['kanca', 'friend'],
        ['aku', 'I'],
        ['kula', 'I (polite)'],
        ['kowe', 'you (casual)'],
        ['panjenengan', 'you (polite)'],
        ['apik', 'good'],
        ['wong lanang', 'man'],
        ['wong wadon', 'woman']
      ],
      phrases: [
        ['Piye kabare?', 'How are you? (casual)'],
        ['Apik, matur nuwun.', "I'm fine, thank you."],
        ['Jenengmu sapa?', 'What is your name? (casual)'],
        ['Jenengku Budi.', 'My name is Budi.'],
        ['Aku ora ngerti.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['siji', 'one'],
        ['loro', 'two'],
        ['telu', 'three'],
        ['papat', 'four'],
        ['lima', 'five'],
        ['enem', 'six'],
        ['pitu', 'seven'],
        ['wolu', 'eight'],
        ['sanga', 'nine'],
        ['sepuluh', 'ten'],
        ['banyu', 'water'],
        ['panganan', 'food'],
        ['enak', 'delicious'],
        ['dina iki', 'today'],
        ['sesuk', 'tomorrow'],
        ['sega', 'cooked rice'],
        ['mangan', 'to eat']
      ],
      phrases: [
        ['Regane pira?', 'How much is it? (lit. what is the price?)'],
        ['Aku luwe.', "I'm hungry."],
        ['Aku njaluk banyu.', 'Water, please. (lit. I ask for water)'],
        ['Aku mangan sega.', 'I eat rice.'],
        ['Sesuk ketemu maneh!', 'See you tomorrow!'],
        ['Enak tenan!', "It's really delicious!"]
      ] }
  ],
  stories: [
    { title: 'Budi luwe', en: 'Budi is hungry', lines: [
      ['Sugeng~good (polite)|enjing~morning|!|Jenengku~my name|Budi~Budi|.', 'Good morning! My name is Budi.'],
      ['Aku~I|luwe~hungry|.', "I'm hungry."],
      ['Aku~I|njaluk~ask for|banyu~water|.', 'Water, please.'],
      ['Segane~the rice|enak~delicious|tenan~really|!|Matur~thank|nuwun~you|!', 'The rice is really delicious! Thank you!']
    ] }
  ]
});
