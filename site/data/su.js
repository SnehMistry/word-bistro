/* Sundanese — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'su', name: 'Sundanese', native: 'Basa Sunda', speech: 'su-ID', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['sampurasun', 'hello (traditional greeting)'],
        ['pamit', 'goodbye (lit. I take my leave)'],
        ['hatur nuhun', 'thank you (casual: nuhun)'],
        ['mangga', 'please / go ahead'],
        ['enya', 'yes (polite: muhun)'],
        ['henteu', 'no / not'],
        ['punten', 'excuse me'],
        ['hampura', 'sorry / forgive me'],
        ['wilujeng énjing', 'good morning'],
        ['wilujeng wengi', 'good night'],
        ['babaturan', 'friend'],
        ['abdi', 'I (polite; casual: urang)'],
        ['anjeun', 'you'],
        ['hadé', 'good (polite: saé)'],
        ['lalaki', 'man'],
        ['awéwé', 'woman']
      ],
      phrases: [
        ['Kumaha damang?', 'How are you? (polite)'],
        ['Damang, hatur nuhun.', "I'm fine, thank you."],
        ['Saha nami anjeun?', 'What is your name?'],
        ['Nami abdi Asep.', 'My name is Asep.'],
        ['Abdi teu ngartos.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['hiji', 'one'],
        ['dua', 'two'],
        ['tilu', 'three'],
        ['opat', 'four'],
        ['lima', 'five'],
        ['genep', 'six'],
        ['tujuh', 'seven'],
        ['dalapan', 'eight'],
        ['salapan', 'nine'],
        ['sapuluh', 'ten'],
        ['cai', 'water'],
        ['dahareun', 'food (polite: tuangeun)'],
        ['ngeunah', 'delicious / tasty'],
        ['poé ieu', 'today'],
        ['isukan', 'tomorrow (polite: énjing)']
      ],
      phrases: [
        ['Sabaraha hargana?', 'How much is it?'],
        ['WC di mana?', 'Where is the toilet?'],
        ['Abdi lapar.', "I'm hungry."],
        ['Nyuhunkeun cai.', 'Water, please. (lit. I request water)'],
        ['Abdi hoyong cai.', 'I want water.'],
        ['Ngeunah pisan!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Asep lapar', en: 'Asep is hungry', lines: [
      ['Sampurasun~hello|!|Nami~name|abdi~my|Asep~Asep|.', 'Hello! My name is Asep.'],
      ['Abdi~I|lapar~hungry|.', "I'm hungry."],
      ['Nyuhunkeun~I request|cai~water|.', 'Water, please.'],
      ['Ngeunah~delicious|pisan~very|!|Hatur~(I) offer|nuhun~thanks|!', "It's delicious! Thank you!"]
    ] }
  ]
});
