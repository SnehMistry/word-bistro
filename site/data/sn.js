/* Shona — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'sn', name: 'Shona', native: 'chiShona', speech: 'sn-ZW', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['mhoro', 'hello (informal; polite or plural: mhoroi)'],
        ['mangwanani', 'good morning'],
        ['masikati', 'good afternoon'],
        ['manheru', 'good evening'],
        ['chisarai', 'goodbye (said by the one leaving; lit. stay well)'],
        ['fambai zvakanaka', 'go well (goodbye, said to the one leaving)'],
        ['ndatenda', 'thank you'],
        ['ndapota', 'please'],
        ['hongu', 'yes'],
        ['kwete', 'no'],
        ['pamusoroi', 'excuse me'],
        ['ndine urombo', "sorry (lit. I'm sorry)"],
        ['shamwari', 'friend'],
        ['ini', 'I / me'],
        ['iwe', 'you (informal, one person)'],
        ['imi', 'you (polite or plural)'],
        ['zvakanaka', 'good / well'],
        ['murume', 'man (also: husband)'],
        ['mukadzi', 'woman (also: wife)'],
        ['mwana', 'child']
      ],
      phrases: [
        ['Makadii?', 'How are you? (polite)'],
        ['Ndiripo, ndatenda.', "I'm fine, thank you."],
        ['Zita renyu ndiani?', 'What is your name? (polite)'],
        ['Zita rangu ndiTendai.', 'My name is Tendai.'],
        ['Ndafara kukuzivai.', 'Nice to meet you.'],
        ['Handinzwisisi.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['poshi', 'one'],
        ['piri', 'two'],
        ['tatu', 'three'],
        ['ina', 'four'],
        ['shanu', 'five'],
        ['tanhatu', 'six'],
        ['nomwe', 'seven'],
        ['sere', 'eight'],
        ['pfumbamwe', 'nine'],
        ['gumi', 'ten'],
        ['mvura', 'water (also: rain)'],
        ['chikafu', 'food'],
        ['nhasi', 'today'],
        ['mangwana', 'tomorrow']
      ],
      phrases: [
        ['Imarii?', 'How much is it?'],
        ['Chimbuzi chiri kupi?', 'Where is the toilet?'],
        ['Ndine nzara.', "I'm hungry."],
        ['Ndapota, ndipeiwo mvura.', 'Water, please. (lit. please give me water)'],
        ['Tichaonana mangwana!', 'See you tomorrow!'],
        ['Chinonaka!', "It's delicious! (of food)"]
      ] }
  ],
  stories: [
    { title: 'Tendai ane nzara', en: 'Tendai is hungry', lines: [
      ['Mhoro~hello|!|Zita~name|rangu~my|ndiTendai~is Tendai|.', 'Hello! My name is Tendai.'],
      ['Ndine~I have|nzara~hunger|.', "I'm hungry."],
      ['Ndapota~please|,|ndipeiwo~give me|mvura~water|.', 'Please give me water.'],
      ['Chikafu~food|chinonaka~is delicious|!|Ndatenda~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
