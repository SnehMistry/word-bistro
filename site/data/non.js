/* Old Norse (Old West Norse / Old Icelandic) — Word Bistro Tasting Menu data file. Not yet checked by a specialist.
   Classical usage for learners, in standard normalised saga spelling (ǫ = open o, á = long a, þ ð = th).
   Greetings follow saga usage (heill, far heill); modern-life phrases are left out. */
WordBistro.addLanguage({
  code: 'non', name: 'Old Norse', native: 'Dǫnsk tunga', speech: '', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['heill', 'hello (lit. healthy, to a man)'],
        ['far heill', 'goodbye (lit. go in health)'],
        ['þǫkk', 'thanks'],
        ['já', 'yes'],
        ['nei', 'no'],
        ['vinr', 'friend'],
        ['ek', 'I'],
        ['þú', 'you (one person)'],
        ['góðr', 'good'],
        ['maðr', 'man / person'],
        ['kona', 'woman'],
        ['barn', 'child'],
        ['konungr', 'king'],
        ['hús', 'house'],
        ['dagr', 'day']
      ],
      phrases: [
        ['Hvat heitir þú?', 'What is your name? (lit. what are you called?)'],
        ['Ek heiti Ragnarr.', 'My name is Ragnar.'],
        ['Ek veit eigi.', "I don't know."],
        ['Þú ert vinr minn.', 'You are my friend.'],
        ['Hvar er konungr?', 'Where is the king?']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['einn', 'one'],
        ['tveir', 'two'],
        ['þrír', 'three'],
        ['fjórir', 'four'],
        ['fimm', 'five'],
        ['sex', 'six'],
        ['sjau', 'seven'],
        ['átta', 'eight'],
        ['níu', 'nine'],
        ['tíu', 'ten'],
        ['vatn', 'water'],
        ['brauð', 'bread'],
        ['matr', 'food'],
        ['ǫl', 'ale'],
        ['mjǫðr', 'mead'],
        ['mjǫlk', 'milk'],
        ['í dag', 'today'],
        ['á morgin', 'tomorrow']
      ],
      phrases: [
        ['Mik hungrar.', "I'm hungry. (lit. it hungers me)"],
        ['Gef mér vatn.', 'Give me water.'],
        ['Brauðit er gott.', 'The bread is good.'],
        ['Ek drekk ǫl.', 'I drink ale.'],
        ['Mjǫðrinn er góðr.', 'The mead is good.']
      ] }
  ],
  stories: [
    { title: 'Ragnarr ok brauðit', en: 'Ragnar and the bread', lines: [
      ['Heill~hello|!|Ek~I|heiti~am called|Ragnarr~Ragnar|.', 'Hello! My name is Ragnar.'],
      ['Mik~me|hungrar~it hungers|.', "I'm hungry."],
      ['Gef~give|mér~me|brauð~bread|ok~and|vatn~water|.', 'Give me bread and water.'],
      ['Brauðit~the bread|er~is|gott~good|.|Þǫkk~thanks|!', 'The bread is good. Thanks!']
    ] }
  ]
});
