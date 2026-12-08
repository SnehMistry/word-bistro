/* Greek — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Romanisation: simple learner style based on modern pronunciation. */
WordBistro.addLanguage({
  code: 'el', name: 'Greek', native: 'Ελληνικά', speech: 'el-GR', dir: 'ltr', roman: true, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['γεια σου', 'yia sou', 'hello / bye (informal)'],
        ['αντίο', 'adío', 'goodbye'],
        ['ευχαριστώ', 'efcharistó', 'thank you'],
        ['παρακαλώ', 'parakaló', "please / you're welcome"],
        ['ναι', 'ne', 'yes'],
        ['όχι', 'óchi', 'no'],
        ['συγγνώμη', 'signómi', 'sorry / excuse me'],
        ['καλημέρα', 'kaliméra', 'good morning'],
        ['καληνύχτα', 'kaliníchta', 'good night'],
        ['φίλος', 'fílos', 'friend (male)'],
        ['εγώ', 'egó', 'I'],
        ['εσύ', 'esí', 'you (informal)'],
        ['καλός', 'kalós', 'good'],
        ['άντρας', 'ádras', 'man'],
        ['γυναίκα', 'yinéka', 'woman']
      ],
      phrases: [
        ['Τι κάνεις;', 'Ti kánis?', 'How are you?'],
        ['Καλά, ευχαριστώ.', 'Kalá, efcharistó.', "I'm fine, thank you."],
        ['Πώς σε λένε;', 'Pos se léne?', 'What is your name?'],
        ['Με λένε Νίκο.', 'Me léne Níko.', 'My name is Nikos.'],
        ['Χάρηκα.', 'Chárika.', 'Nice to meet you.'],
        ['Δεν καταλαβαίνω.', 'Den katalavéno.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['ένα', 'éna', 'one'],
        ['δύο', 'dío', 'two'],
        ['τρία', 'tría', 'three'],
        ['τέσσερα', 'téssera', 'four'],
        ['πέντε', 'pénde', 'five'],
        ['έξι', 'éxi', 'six'],
        ['επτά', 'eptá', 'seven'],
        ['οκτώ', 'októ', 'eight'],
        ['εννέα', 'ennéa', 'nine'],
        ['δέκα', 'déka', 'ten'],
        ['νερό', 'neró', 'water'],
        ['φαγητό', 'fayitó', 'food'],
        ['νόστιμο', 'nóstimo', 'delicious'],
        ['ψωμί', 'psomí', 'bread'],
        ['σήμερα', 'símera', 'today'],
        ['αύριο', 'ávrio', 'tomorrow']
      ],
      phrases: [
        ['Πόσο κάνει;', 'Póso káni?', 'How much is it?'],
        ['Πού είναι η τουαλέτα;', 'Pou íne i toualéta?', 'Where is the toilet?'],
        ['Πεινάω.', 'Pináo.', "I'm hungry."],
        ['Νερό, παρακαλώ.', 'Neró, parakaló.', 'Water, please.'],
        ['Τα λέμε αύριο!', 'Ta léme ávrio!', 'See you tomorrow!'],
        ['Είναι πολύ νόστιμο!', 'Íne polí nóstimo!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Ο Νίκος πεινάει', en: 'Nikos is hungry', lines: [
      ['Γεια σου~hi|!|Με~me|λένε~they call|Νίκο~Nikos|.', 'Yia sou! Me léne Níko.', 'Hi! My name is Nikos.'],
      ['Πεινάω~I am hungry|.', 'Pináo.', "I'm hungry."],
      ['Νερό~water|και~and|ψωμί~bread|,|παρακαλώ~please|.', 'Neró ke psomí, parakaló.', 'Water and bread, please.'],
      ['Το~the|φαγητό~food|είναι~is|νόστιμο~delicious|!|Ευχαριστώ~thank you|!', 'To fayitó íne nóstimo! Efcharistó!', 'The food is delicious! Thank you!']
    ] }
  ],
  script: {
    title: 'Greek alphabet guide',
    intro: [
      'Greek has its own <b>24-letter alphabet</b>, written left to right. Many letters gave us Latin and Cyrillic ones, so some will look familiar.',
      'The accent mark (´) shows which syllable is stressed. A question mark looks like an English semicolon: <b>;</b>'
    ],
    sections: [
      { title: 'Letters', items: [['Α α', 'a'], ['Β β', 'v'], ['Γ γ', 'gh / y'], ['Δ δ', 'th (as in this)'], ['Ε ε', 'e'], ['Ζ ζ', 'z'], ['Η η', 'i'], ['Θ θ', 'th (as in thin)'], ['Ι ι', 'i'], ['Κ κ', 'k'], ['Λ λ', 'l'], ['Μ μ', 'm'], ['Ν ν', 'n'], ['Ξ ξ', 'x (ks)'], ['Ο ο', 'o'], ['Π π', 'p'], ['Ρ ρ', 'r'], ['Σ σ ς', 's'], ['Τ τ', 't'], ['Υ υ', 'i'], ['Φ φ', 'f'], ['Χ χ', 'ch (as in loch)'], ['Ψ ψ', 'ps'], ['Ω ω', 'o']] }
    ]
  }
});
