/* Scots — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'sco', name: 'Scots', native: 'Scots', speech: 'en-GB', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['hullo', 'hello'],
        ['cheerio', 'goodbye'],
        ['ta', 'thanks'],
        ['aye', 'yes'],
        ['naw', 'no'],
        ['guid mornin', 'good morning'],
        ['guid nicht', 'good night'],
        ['freend', 'friend'],
        ['A', 'I'],
        ['ye', 'you'],
        ['guid', 'good'],
        ['man', 'man'],
        ['wumman', 'woman'],
        ['bairn', 'child']
      ],
      phrases: [
        ["Hoo's it gaun?", "How's it going?"],
        ['No bad, ta.', 'Not bad, thanks.'],
        ["Whit's yer name?", 'What is your name?'],
        ["Ma name's Morag.", 'My name is Morag.'],
        ['A dinnae ken.', "I don't know."],
        ['A dinnae unnerstaun.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ane', 'one'],
        ['twa', 'two'],
        ['three', 'three'],
        ['fower', 'four'],
        ['five', 'five'],
        ['sax', 'six'],
        ['seiven', 'seven'],
        ['aicht', 'eight'],
        ['nine', 'nine'],
        ['ten', 'ten'],
        ['watter', 'water'],
        ['scran', 'food (informal)'],
        ['braw', 'fine / lovely'],
        ['breid', 'bread'],
        ['the day', 'today'],
        ['the morra', 'tomorrow']
      ],
      phrases: [
        ['Hoo muckle is it?', 'How much is it?'],
        ["A'm stairvin!", "I'm starving!"],
        ['Watter, please.', 'Water, please.'],
        ['See ye the morra!', 'See you tomorrow!'],
        ["That's braw!", "That's lovely!"]
      ] }
  ],
  stories: [
    { title: "Morag's stairvin", en: 'Morag is starving', lines: [
      ["Hullo~hello|!|Ma~my|name's~name is|Morag~Morag|.", 'Hello! My name is Morag.'],
      ["A'm~I'm|stairvin~starving|.", "I'm starving."],
      ['Watter~water|an~and|breid~bread|,|please~please|.', 'Water and bread, please.'],
      ["That's~that's|braw~lovely|!|Ta~thanks|!", "That's lovely! Thanks!"]
    ] }
  ]
});
