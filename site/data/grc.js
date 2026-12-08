/* Ancient Greek (Attic) — Word Bistro Tasting Menu data file. Not yet checked by a specialist.
   Classical usage for learners: greetings and phrases are forms found in Attic writers
   (χαῖρε, ἔρρωσο, χάριν οἶδα, οὐ μανθάνω). Modern-life phrases without an ancient equivalent are left out.
   Romanisation is the usual scholarly transliteration (kh = χ, ē = η, ō = ω, y = υ, h = rough breathing). */
WordBistro.addLanguage({
  code: 'grc', name: 'Ancient Greek', native: 'Ἑλληνική', speech: 'el-GR', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['χαῖρε', 'khaîre', 'hello (to one person; lit. rejoice)'],
        ['χαίρετε', 'khaírete', 'hello (to several people)'],
        ['ἔρρωσο', 'érrhōso', 'goodbye (lit. be strong)'],
        ['χάριν οἶδα', 'khárin oîda', 'thank you (lit. I owe thanks)'],
        ['ναί', 'naí', 'yes'],
        ['οὐ', 'ou', 'no / not'],
        ['φίλος', 'phílos', 'friend'],
        ['ἐγώ', 'egṓ', 'I'],
        ['σύ', 'sý', 'you (one person)'],
        ['ἀγαθός', 'agathós', 'good'],
        ['καλός', 'kalós', 'beautiful / fine'],
        ['ἀνήρ', 'anḗr', 'man'],
        ['γυνή', 'gynḗ', 'woman'],
        ['παῖς', 'paîs', 'child'],
        ['θεός', 'theós', 'god']
      ],
      phrases: [
        ['Πῶς ἔχεις;', 'pôs ékheis?', 'How are you? (lit. how do you have it?)'],
        ['Καλῶς ἔχω.', 'kalôs ékhō.', "I'm well."],
        ['Τί σοι ὄνομα;', 'tí soi ónoma?', 'What is your name?'],
        ['Ὄνομά μοι Σωκράτης.', 'ónomá moi Sōkrátēs.', 'My name is Socrates.'],
        ['Οὐ μανθάνω.', 'ou manthánō.', "I don't understand."],
        ['Γνῶθι σεαυτόν.', 'gnôthi seautón.', 'Know yourself.']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['εἷς', 'heîs', 'one'],
        ['δύο', 'dýo', 'two'],
        ['τρεῖς', 'treîs', 'three'],
        ['τέτταρες', 'téttares', 'four'],
        ['πέντε', 'pénte', 'five'],
        ['ἕξ', 'héx', 'six'],
        ['ἑπτά', 'heptá', 'seven'],
        ['ὀκτώ', 'oktṓ', 'eight'],
        ['ἐννέα', 'ennéa', 'nine'],
        ['δέκα', 'déka', 'ten'],
        ['ὕδωρ', 'hýdōr', 'water'],
        ['σῖτος', 'sîtos', 'food (grain)'],
        ['ἄρτος', 'ártos', 'bread'],
        ['οἶνος', 'oînos', 'wine'],
        ['ἡδύς', 'hēdýs', 'sweet / pleasant'],
        ['τήμερον', 'tḗmeron', 'today'],
        ['αὔριον', 'aúrion', 'tomorrow']
      ],
      phrases: [
        ['Πεινῶ.', 'peinô.', "I'm hungry."],
        ['Διψῶ.', 'dipsô.', "I'm thirsty."],
        ['Ὕδωρ φέρε.', 'hýdōr phére.', 'Bring water.'],
        ['Ὁ οἶνος ἡδύς.', 'ho oînos hēdýs.', 'The wine is sweet.'],
        ['Ὁ ἄρτος ἀγαθός.', 'ho ártos agathós.', 'The bread is good.'],
        ['Ἄριστον μὲν ὕδωρ.', 'áriston mèn hýdōr.', 'Best of all is water. (Pindar)']
      ] }
  ],
  stories: [
    { title: 'Σωκράτης πεινῇ', en: 'Socrates is hungry', lines: [
      ['Χαῖρε~hello|!|Ὄνομά~name|μοι~to me|Σωκράτης~Socrates|.', 'khaîre! ónomá moi Sōkrátēs.', 'Hello! My name is Socrates.'],
      ['Πεινῶ~I am hungry|καὶ~and|διψῶ~I am thirsty|.', 'peinô kaì dipsô.', "I'm hungry and thirsty."],
      ['Ἄρτον~bread|καὶ~and|ὕδωρ~water|φέρε~bring|.', 'árton kaì hýdōr phére.', 'Bring bread and water.'],
      ['Ὁ~the|ἄρτος~bread|ἀγαθός~good|.|Χάριν~thanks|οἶδα~I owe|!', 'ho ártos agathós. khárin oîda!', 'The bread is good. Thank you!']
    ] }
  ],
  script: {
    title: 'Greek alphabet guide (polytonic)',
    intro: [
      'Ancient Greek uses the <b>24-letter Greek alphabet</b>, written left to right. A question mark looks like an English semicolon: <b>;</b>',
      'Small marks sit on vowels: a <b>breathing</b> on a word-initial vowel (ἁ = h-sound, ἀ = no sound) and an <b>accent</b> showing pitch (ά acute, ὰ grave, ᾶ circumflex).'
    ],
    sections: [
      { title: 'Letters', items: [['Α α', 'a'], ['Β β', 'b'], ['Γ γ', 'g'], ['Δ δ', 'd'], ['Ε ε', 'e (short)'], ['Ζ ζ', 'z (zd)'], ['Η η', 'ē (long e)'], ['Θ θ', 'th'], ['Ι ι', 'i'], ['Κ κ', 'k'], ['Λ λ', 'l'], ['Μ μ', 'm'], ['Ν ν', 'n'], ['Ξ ξ', 'x (ks)'], ['Ο ο', 'o (short)'], ['Π π', 'p'], ['Ρ ρ', 'r (ῥ = rh)'], ['Σ σ ς', 's (ς at word end)'], ['Τ τ', 't'], ['Υ υ', 'y (French u)'], ['Φ φ', 'ph'], ['Χ χ', 'kh'], ['Ψ ψ', 'ps'], ['Ω ω', 'ō (long o)']] },
      { title: 'Breathings & accents', items: [['ἁ', 'rough breathing: h before the vowel'], ['ἀ', 'smooth breathing: no h'], ['ά', 'acute accent (rising pitch)'], ['ὰ', 'grave accent'], ['ᾶ', 'circumflex (rise then fall)'], ['ᾳ', 'iota subscript (silent ι under the vowel)']] }
    ]
  }
});
