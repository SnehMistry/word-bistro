/* Quechua (Southern Quechua, Cusco / standard spelling) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'qu', name: 'Quechua', native: 'Runasimi', speech: 'qu-PE', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['napaykullayki', 'hello (formal, lit. I greet you)'],
        ['tupananchiskama', 'goodbye (lit. until we meet)'],
        ['sulpayki', 'thank you'],
        ['añay', 'thanks (Cusco)'],
        ['ama hina kaspa', 'please'],
        ['arí', 'yes'],
        ['manan', 'no'],
        ['pampachaykuway', 'sorry (lit. forgive me)'],
        ["allin p'unchaw", 'good morning / good day'],
        ['allin tuta', 'good night'],
        ['ñuqa', 'I / me'],
        ['qam', 'you (one person)'],
        ['allin', 'good'],
        ['qhari', 'man'],
        ['warmi', 'woman'],
        ['wasi', 'house']
      ],
      phrases: [
        ['Allillanchu?', 'How are you? (lit. are you well?)'],
        ['Allillanmi.', "I'm fine."],
        ['Ima sutiyki?', 'What is your name?'],
        ['Sutiyqa Rosa.', 'My name is Rosa.'],
        ['Mana yachanichu.', "I don't know."],
        ['Tupananchiskama!', 'See you! (lit. until we meet)']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['huk', 'one'],
        ['iskay', 'two'],
        ['kimsa', 'three'],
        ['tawa', 'four'],
        ['pichqa', 'five'],
        ['suqta', 'six'],
        ['qanchis', 'seven'],
        ['pusaq', 'eight'],
        ['isqun', 'nine'],
        ['chunka', 'ten'],
        ['yaku', 'water'],
        ['mikhuna', 'food'],
        ["misk'i", 'delicious / sweet'],
        ['kunan', 'now'],
        ["kunan p'unchaw", 'today'],
        ['paqarin', 'tomorrow'],
        ['papa', 'potato'],
        ["t'anta", 'bread']
      ],
      phrases: [
        ['Yarqawan.', "I'm hungry."],
        ["Ch'akiwan.", "I'm thirsty."],
        ['Yakuta quway, ama hina kaspa.', 'Water, please. (lit. give me water)'],
        ['Mikhunata munani.', 'I want food.'],
        ['Paqarinkama!', 'See you tomorrow! (lit. until tomorrow)'],
        ["Ancha misk'im!", "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'Rosa yarqasqa', en: 'Rosa is hungry', lines: [
      ['Allillanchu~how are you / hello|?|Sutiyqa~my name (topic)|Rosa~Rosa|.', 'Hello! My name is Rosa.'],
      ['Yarqawan~I am hungry|.', "I'm hungry."],
      ['Yakuta~water (object)|quway~give me|,|ama hina kaspa~please|.', 'Water, please.'],
      ["Mikhunaqa~the food (topic)|ancha~very|misk'im~(is) delicious|!|Sulpayki~thank you|!", 'The food is very delicious! Thank you!']
    ] }
  ]
});
