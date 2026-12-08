/* Chichewa — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ny', name: 'Chichewa', native: 'Chichewa', speech: 'ny-MW', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['moni', 'hello'],
        ['tsalani bwino', 'goodbye (said by the one leaving; lit. stay well)'],
        ['pitani bwino', 'go well (goodbye, said to the one leaving)'],
        ['zikomo', 'thank you'],
        ['chonde', 'please'],
        ['inde', 'yes'],
        ['ayi', 'no'],
        ['pepani', 'sorry / excuse me'],
        ['mwadzuka bwanji', 'good morning (lit. how did you wake up?)'],
        ['gonani bwino', 'good night (lit. sleep well)'],
        ['bwenzi', 'friend'],
        ['ine', 'I / me'],
        ['inu', 'you (polite or plural)'],
        ['iwe', 'you (informal, one person)'],
        ['bwino', 'well / fine'],
        ['mwamuna', 'man (also: husband)'],
        ['mkazi', 'woman (also: wife)'],
        ['mwana', 'child']
      ],
      phrases: [
        ['Muli bwanji?', 'How are you? (polite)'],
        ['Ndili bwino, zikomo.', "I'm fine, thank you."],
        ['Dzina lanu ndani?', 'What is your name?'],
        ['Dzina langa ndi Chikondi.', 'My name is Chikondi.'],
        ['Ndasangalala kukudziwani.', 'Nice to meet you.'],
        ['Sindikumvetsa.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['chimodzi', 'one'],
        ['ziwiri', 'two'],
        ['zitatu', 'three'],
        ['zinayi', 'four'],
        ['zisanu', 'five'],
        ['zisanu ndi chimodzi', 'six (lit. five and one)'],
        ['zisanu ndi ziwiri', 'seven (lit. five and two)'],
        ['zisanu ndi zitatu', 'eight (lit. five and three)'],
        ['zisanu ndi zinayi', 'nine (lit. five and four)'],
        ['khumi', 'ten'],
        ['madzi', 'water'],
        ['chakudya', 'food'],
        ['chokoma', 'delicious / tasty (agrees with chakudya)'],
        ['lero', 'today'],
        ['mawa', 'tomorrow']
      ],
      phrases: [
        ['Ndi ndalama zingati?', 'How much is it? (lit. how much money is it?)'],
        ['Chimbudzi chili kuti?', 'Where is the toilet?'],
        ['Ndili ndi njala.', "I'm hungry."],
        ['Ndipatseni madzi, chonde.', 'Water, please. (lit. give me water, please)'],
        ['Tionana mawa!', 'See you tomorrow!'],
        ['Ndi chokoma!', "It's delicious! (of food)"]
      ] }
  ],
  stories: [
    { title: 'Chikondi ali ndi njala', en: 'Chikondi is hungry', lines: [
      ['Moni~hello|!|Dzina~name|langa~my|ndi~is|Chikondi~Chikondi|.', 'Hello! My name is Chikondi.'],
      ['Ndili~I have|ndi~with|njala~hunger|.', "I'm hungry."],
      ['Ndipatseni~give me|madzi~water|,|chonde~please|.', 'Water, please.'],
      ['Chakudya~food|ndi~is|chokoma~delicious|!|Zikomo~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
