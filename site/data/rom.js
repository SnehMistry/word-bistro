/* Romani — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Variety: Vlax Romani (Kalderash / Lovari type, the most widely spoken Romani group), in the common Latin spelling:
   č = ch, š = sh, ž = zh (as in "pleasure"), dž = j, x = throaty h (as in Scottish "loch"),
   h after a consonant = a puff of air (čh, kh, ph, th). Romani varies a lot from place to place, so other varieties may use different words.
   Where the form changes, we use the form for speaking to (or said by) a man and say so in the English. */
WordBistro.addLanguage({
  code: 'rom', name: 'Romani', native: 'Romani čhib', speech: '', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['lačho dives', 'hello (lit. good day)'],
        ['te aves baxtalo', 'be lucky (friendly greeting, to a man)'],
        ['ža devlesa', 'goodbye (to someone leaving, lit. go with God)'],
        ['ačh devlesa', 'goodbye (to someone staying, lit. stay with God)'],
        ['najis tuke', 'thank you'],
        ['mangav tut', 'please (lit. I beg you)'],
        ['va', 'yes'],
        ['na', 'no'],
        ['lačhi rat', 'good night'],
        ['amal', 'friend'],
        ['me', 'I / me'],
        ['tu', 'you'],
        ['lačho', 'good'],
        ['rom', 'man (Romani man) / husband'],
        ['romni', 'woman (Romani woman) / wife']
      ],
      phrases: [
        ['Sar san?', 'How are you?'],
        ['Mišto sim, najis tuke.', "I'm fine, thank you."],
        ['Sar bušos?', 'What is your name? (lit. how are you called?)'],
        ['Bušov Mario.', 'My name is Mario. (lit. I am called Mario)'],
        ['Na haljovav.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['jekh', 'one'],
        ['duj', 'two'],
        ['trin', 'three'],
        ['štar', 'four'],
        ['pandž', 'five'],
        ['šov', 'six'],
        ['efta', 'seven'],
        ['oxto', 'eight'],
        ['inja', 'nine'],
        ['deš', 'ten'],
        ['pani', 'water'],
        ['xabe', 'food'],
        ['manro', 'bread'],
        ['adjes', 'today'],
        ['tehara', 'tomorrow'],
        ['bokhalo', 'hungry (of a man)']
      ],
      phrases: [
        ['Bokhalo sim.', "I'm hungry. (said by a man)"],
        ['De man pani, mangav tut.', 'Water, please. (lit. give me water, I beg you)'],
        ['Lačho si o xabe!', "The food is good! / It's delicious!"],
        ['So si kado?', 'What is this?'],
        ['Mišto!', 'Good! / Fine!']
      ] }
  ],
  stories: [
    { title: 'O Mario si bokhalo', en: 'Mario is hungry', lines: [
      ['Lačho~good|dives~day|!|Bušov~I am called|Mario~Mario|.', 'Hello! My name is Mario.'],
      ['Bokhalo~hungry|sim~I am|.', "I'm hungry."],
      ['De~give|man~me|pani~water|,|mangav~I beg|tut~you|.', 'Water, please.'],
      ['Lačho~good|si~is|o~the|xabe~food|!|Najis~thanks|tuke~to you|!', 'The food is good! Thank you!']
    ] }
  ]
});
