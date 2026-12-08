/* Lakota (Lakȟótiyapi, New Lakota Dictionary orthography) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Some Lakota words differ for male and female speakers; this is noted in brackets. */
WordBistro.addLanguage({
  code: 'lkt', name: 'Lakota', native: 'Lakȟótiyapi', speech: '', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['háu', 'hello (said by men)'],
        ['háŋ', 'yes / hello (said by women)'],
        ['hiyá', 'no'],
        ['philámayaye', 'thank you'],
        ['tókša akhé', 'see you later (lit. later again)'],
        ['aŋpétu wašté', 'good day'],
        ['wašté', 'good'],
        ['miyé', 'I / me'],
        ['niyé', 'you'],
        ['kȟolá', 'friend (said by men)'],
        ['wičháša', 'man'],
        ['wíŋyaŋ', 'woman'],
        ['hokšíla', 'boy'],
        ['wičhíŋčala', 'girl'],
        ['Lakȟóta', 'Lakota person']
      ],
      phrases: [
        ['Háu, kȟolá!', 'Hello, friend! (said by men)'],
        ['Táku eníčiyapi he?', 'What is your name?'],
        ['Waŋblí emáčiyapi.', 'My name is Waŋblí. (lit. they call me Eagle)'],
        ['Lakȟóta hemáčha.', 'I am Lakota.'],
        ['Slolwáye šni.', "I don't know."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['waŋží', 'one'],
        ['núŋpa', 'two'],
        ['yámni', 'three'],
        ['tópa', 'four'],
        ['záptaŋ', 'five'],
        ['šákpe', 'six'],
        ['šakówiŋ', 'seven'],
        ['šaglóǧaŋ', 'eight'],
        ['napčíyuŋka', 'nine'],
        ['wikčémna', 'ten'],
        ['mní', 'water'],
        ['wóyute', 'food'],
        ['aguyapi', 'bread'],
        ['tȟaló', 'meat'],
        ['wóžapi', 'berry pudding'],
        ['híŋhaŋni', 'tomorrow / morning']
      ],
      phrases: [
        ['Lowáčhiŋ.', "I'm hungry."],
        ['Wawáte.', "I'm eating."],
        ['Mní wačhíŋ.', 'I want water.'],
        ['Mní blatkáŋ.', "I'm drinking water."],
        ['Wóyute kiŋ wašté!', 'The food is good!']
      ] }
  ],
  stories: [
    { title: 'Lowáčhiŋ', en: "I'm hungry", lines: [
      ['Háu~hello (men)|!|Waŋblí~Waŋblí (Eagle)|emáčiyapi~they call me|.', 'Hello! My name is Waŋblí.'],
      ['Lowáčhiŋ~I am hungry|.', "I'm hungry."],
      ['Mní~water|wačhíŋ~I want|.', 'I want water.'],
      ['Wóyute~food|kiŋ~the|wašté~good|!|Philámayaye~thank you|!', 'The food is good! Thank you!']
    ] }
  ]
});
