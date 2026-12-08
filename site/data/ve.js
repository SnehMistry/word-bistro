/* Venda (Tshivenḓa) — Word Bistro Tasting Menu data file. Standard South African orthography
   (ḓ, ḽ, ṋ, ṅ, ṱ are "dental" sounds, made with the tongue against the teeth).
   Polite forms (vha-, inwi) are used for "you", as is usual with adults. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 've', name: 'Venda', native: 'Tshivenḓa', speech: 've-ZA', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['ndaa', 'hello (said by a man)'],
        ['aa', 'hi (said by a woman)'],
        ['ndi matsheloni', 'good morning'],
        ['ndo livhuwa', 'thank you'],
        ['ee', 'yes'],
        ['hai', 'no'],
        ['nṋe', 'I / me'],
        ['inwi', 'you (polite / plural)'],
        ['iwe', 'you (one person, informal)'],
        ['khonani', 'friend'],
        ['zwavhuḓi', 'well / fine'],
        ['munna', 'man'],
        ['musadzi', 'woman'],
        ['ṅwana', 'child']
      ],
      phrases: [
        ['Vho vuwa hani?', 'How are you? (polite, in the morning; lit. how did you wake up?)'],
        ['Ndo vuwa zwavhuḓi.', "I'm fine. (lit. I woke up well)"],
        ['Dzina ḽanga ndi Mpho.', 'My name is Mpho.'],
        ['Ndo livhuwa nga maanḓa!', 'Thank you very much!'],
        ['Kha vha sale zwavhuḓi.', 'Goodbye. (polite, said by the one leaving; lit. stay well)']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['nthihi', 'one'],
        ['mbili', 'two'],
        ['raru', 'three'],
        ['iṋa', 'four'],
        ['ṱhanu', 'five'],
        ['rathi', 'six'],
        ['sumbe', 'seven'],
        ['malo', 'eight'],
        ['ṱahe', 'nine'],
        ['fumi', 'ten'],
        ['maḓi', 'water'],
        ['zwiḽiwa', 'food'],
        ['ṋamusi', 'today'],
        ['matshelo', 'tomorrow']
      ],
      phrases: [
        ['Ndi na nḓala.', "I'm hungry. (lit. I have hunger)"],
        ['Ndi khou ṱoḓa maḓi.', 'I want water.'],
        ['Ndi khou ṱoḓa zwiḽiwa.', 'I want food.'],
        ['Ri ḓo vhonana matshelo!', 'See you tomorrow!'],
        ['Kha vha tshimbile zwavhuḓi.', 'Go well. (polite goodbye to the one leaving)']
      ] }
  ],
  stories: [
    { title: 'Mpho u na nḓala', en: 'Mpho is hungry', lines: [
      ['Ndaa~hello|!|Dzina~name|ḽanga~my|ndi~is|Mpho~Mpho|.', 'Hello! My name is Mpho.'],
      ['Ndi~I|na~have|nḓala~hunger|.', "I'm hungry."],
      ['Ndi~I|khou~am|ṱoḓa~wanting|maḓi~water|.', 'I want water.'],
      ['Ndo~I|livhuwa~thank (you)|!', 'Thank you!']
    ] }
  ]
});
