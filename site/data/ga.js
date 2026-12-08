/* Irish (Gaeilge) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'ga', name: 'Irish', native: 'Gaeilge', speech: 'ga-IE', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['dia duit', 'hello (lit. God be with you)'],
        ['slán', 'goodbye'],
        ['go raibh maith agat', 'thank you'],
        ['le do thoil', 'please'],
        ['tá', 'yes (lit. it is)'],
        ['níl', 'no (lit. it is not)'],
        ['tá brón orm', 'sorry'],
        ['gabh mo leithscéal', 'excuse me'],
        ['maidin mhaith', 'good morning'],
        ['oíche mhaith', 'good night'],
        ['cara', 'friend'],
        ['mé', 'I / me'],
        ['tú', 'you'],
        ['maith', 'good'],
        ['fear', 'man'],
        ['bean', 'woman']
      ],
      phrases: [
        ['Conas atá tú?', 'How are you?'],
        ['Tá mé go maith, go raibh maith agat.', "I'm fine, thank you."],
        ['Cad is ainm duit?', 'What is your name?'],
        ['Is mise Seán.', "My name is Seán. (lit. I am Seán)"],
        ['Tá áthas orm bualadh leat.', 'Nice to meet you.'],
        ['Ní thuigim.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['a haon', 'one'],
        ['a dó', 'two'],
        ['a trí', 'three'],
        ['a ceathair', 'four'],
        ['a cúig', 'five'],
        ['a sé', 'six'],
        ['a seacht', 'seven'],
        ['a hocht', 'eight'],
        ['a naoi', 'nine'],
        ['a deich', 'ten'],
        ['uisce', 'water'],
        ['bia', 'food'],
        ['blasta', 'delicious / tasty'],
        ['arán', 'bread'],
        ['tae', 'tea'],
        ['inniu', 'today'],
        ['amárach', 'tomorrow']
      ],
      phrases: [
        ['Cé mhéad atá air?', 'How much is it?'],
        ['Cá bhfuil an leithreas?', 'Where is the toilet?'],
        ['Tá ocras orm.', "I'm hungry. (lit. hunger is on me)"],
        ['Uisce, le do thoil.', 'Water, please.'],
        ['Feicfidh mé amárach thú!', 'See you tomorrow!'],
        ['Tá sé an-bhlasta!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Tá ocras ar Sheán', en: 'Seán is hungry', lines: [
      ['Dia duit~hello|!|Is~(it) is|mise~me|Seán~Seán|.', "Hello! I'm Seán."],
      ['Tá~is|ocras~hunger|orm~on me|.', "I'm hungry."],
      ['Tae~tea|agus~and|arán~bread|,|le do thoil~please|.', 'Tea and bread, please.'],
      ['Tá~is|an~the|bia~food|blasta~delicious|!|Go raibh maith agat~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
