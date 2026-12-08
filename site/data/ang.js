/* Old English (West Saxon) — Word Bistro Tasting Menu data file. Not yet checked by a specialist.
   Classical/reconstructed usage for learners, in normalised textbook spelling (ā = long a, ċ = ch, ġ = y).
   The greeting "wes hāl" and the Ælfric's Colloquy lines are attested; modern-life phrases are left out. */
WordBistro.addLanguage({
  code: 'ang', name: 'Old English', native: 'Ænglisc', speech: '', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['wes hāl', 'hello (lit. be healthy)'],
        ['iċ þancie þē', 'thank you (lit. I thank you)'],
        ['þancas', 'thanks'],
        ['ġēa', 'yes'],
        ['nā', 'no'],
        ['frēond', 'friend'],
        ['iċ', 'I'],
        ['þū', 'you (one person)'],
        ['ġē', 'you (several people)'],
        ['gōd', 'good'],
        ['wer', 'man'],
        ['wīf', 'woman'],
        ['mann', 'person / human being'],
        ['ċild', 'child'],
        ['cyning', 'king'],
        ['hūs', 'house']
      ],
      phrases: [
        ['Hū færst þū?', 'How are you? (lit. how do you fare?)'],
        ['Hwæt hātest þū?', 'What is your name? (lit. what are you called?)'],
        ['Iċ hātte Ælfrēd.', 'My name is Alfred. (lit. I am called Alfred)'],
        ['Iċ nāt.', "I don't know."],
        ['Þū eart mīn frēond.', 'You are my friend.'],
        ['Hwǣr is se cyning?', 'Where is the king?']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ān', 'one'],
        ['twā', 'two'],
        ['þrēo', 'three'],
        ['fēower', 'four'],
        ['fīf', 'five'],
        ['siex', 'six'],
        ['seofon', 'seven'],
        ['eahta', 'eight'],
        ['nigon', 'nine'],
        ['tīen', 'ten'],
        ['wæter', 'water'],
        ['hlāf', 'bread / loaf'],
        ['mete', 'food'],
        ['ealu', 'ale'],
        ['meolc', 'milk'],
        ['huniġ', 'honey']
      ],
      phrases: [
        ['Mē hingreð.', "I'm hungry. (lit. it hungers me)"],
        ['Sele mē wæter.', 'Give me water.'],
        ['Se hlāf is gōd.', 'The bread is good.'],
        ['Hwæt drincst þū?', 'What do you drink?'],
        ['Ealu, ġif iċ hæbbe, oþþe wæter.', 'Ale, if I have it, or water.']
      ] }
  ],
  stories: [
    { title: 'Ælfrēd and se hlāf', en: 'Alfred and the bread', lines: [
      ['Wes~be|hāl~healthy|!|Iċ~I|hātte~am called|Ælfrēd~Alfred|.', 'Hello! My name is Alfred.'],
      ['Mē~to me|hingreð~it hungers|.', "I'm hungry."],
      ['Sele~give|mē~me|hlāf~bread|and~and|wæter~water|.', 'Give me bread and water.'],
      ['Se~the|hlāf~bread|is~is|gōd~good|.|Iċ~I|þancie~thank|þē~you|!', 'The bread is good. Thank you!']
    ] }
  ]
});
