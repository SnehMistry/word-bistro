/* Plains Cree (nēhiyawēwin, Y-dialect) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Written here in Standard Roman Orthography (SRO). Plains Cree is also written in Cree syllabics (e.g. ᓀᐦᐃᔭᐍᐏᐣ). */
WordBistro.addLanguage({
  code: 'cr', name: 'Plains Cree', native: 'ᓀᐦᐃᔭᐍᐏᐣ (nēhiyawēwin)', speech: '', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['tānisi', 'hello (lit. how)'],
        ['kihtwām ka-wāpamitin', 'goodbye (lit. I will see you again)'],
        ['hiy hiy', 'thank you'],
        ['kinanāskomitin', 'I thank you (formal)'],
        ['ēha', 'yes'],
        ['namōya', 'no / not'],
        ['ēkosi', "that's all / that's it"],
        ['niya', 'I / me'],
        ['kiya', 'you'],
        ['miywāsin', 'it is good'],
        ['nāpēw', 'man'],
        ['iskwēw', 'woman'],
        ['awāsis', 'child'],
        ['nēhiyaw', 'Cree person'],
        ['nitōtēm', 'my friend'],
        ['nōhkom', 'my grandmother']
      ],
      phrases: [
        ['tānisi kitisiyihkāson?', 'What is your name?'],
        ['Louise nitisiyihkāson.', 'My name is Louise. (lit. I am called Louise)'],
        ['namōya nānitaw.', "I'm fine. (lit. nothing is wrong)"],
        ['nēhiyaw niya.', 'I am Cree.'],
        ['namōya nikiskēyihtēn.', "I don't know."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['pēyak', 'one'],
        ['nīso', 'two'],
        ['nisto', 'three'],
        ['nēwo', 'four'],
        ['niyānan', 'five'],
        ['nikotwāsik', 'six'],
        ['tēpakohp', 'seven'],
        ['ayēnānēw', 'eight'],
        ['kēkā-mitātaht', 'nine'],
        ['mitātaht', 'ten'],
        ['nipiy', 'water'],
        ['mīciwin', 'food'],
        ['pahkwēsikan', 'bannock / bread'],
        ['maskihkīwāpoy', 'tea'],
        ['anohc', 'now / today'],
        ['wāpahki', 'tomorrow']
      ],
      phrases: [
        ['ninōhtēhkatān.', "I'm hungry."],
        ['nimīcison.', "I'm eating."],
        ['niminihkwān.', "I'm drinking."],
        ['wīhkasin!', "It's delicious! (lit. it tastes good)"],
        ['wāpahki ka-wāpamitin!', 'See you tomorrow!']
      ] }
  ],
  stories: [
    { title: 'ninōhtēhkatān', en: "I'm hungry", lines: [
      ['tānisi~hello|!|Louise~Louise|nitisiyihkāson~I am called|.', 'Hello! My name is Louise.'],
      ['ninōhtēhkatān~I am hungry|.', "I'm hungry."],
      ['nimīcison~I am eating|.', "I'm eating."],
      ['wīhkasin~it tastes good|!|hiy hiy~thank you|!', "It's delicious! Thank you!"]
    ] }
  ]
});
