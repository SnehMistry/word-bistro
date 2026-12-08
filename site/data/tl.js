/* Filipino (Tagalog) — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'tl', name: 'Filipino', native: 'Filipino', speech: 'fil-PH', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['kumusta', 'hello'],
        ['paalam', 'goodbye'],
        ['salamat', 'thank you'],
        ['pakiusap', 'please'],
        ['oo', 'yes'],
        ['opo', 'yes (polite, to elders)'],
        ['hindi', 'no / not'],
        ['pasensya na', 'sorry'],
        ['magandang umaga', 'good morning'],
        ['magandang gabi', 'good evening / good night'],
        ['kaibigan', 'friend'],
        ['ako', 'I'],
        ['ikaw', 'you'],
        ['mabuti', 'good / fine'],
        ['lalaki', 'man'],
        ['babae', 'woman']
      ],
      phrases: [
        ['Kumusta ka?', 'How are you?'],
        ['Mabuti naman, salamat.', "I'm fine, thank you."],
        ['Ano ang pangalan mo?', 'What is your name?'],
        ['Ako si Maria.', 'My name is Maria. (lit. I am Maria)'],
        ['Ikinagagalak kitang makilala.', 'Nice to meet you.'],
        ['Hindi ko maintindihan.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['isa', 'one'],
        ['dalawa', 'two'],
        ['tatlo', 'three'],
        ['apat', 'four'],
        ['lima', 'five'],
        ['anim', 'six'],
        ['pito', 'seven'],
        ['walo', 'eight'],
        ['siyam', 'nine'],
        ['sampu', 'ten'],
        ['tubig', 'water'],
        ['pagkain', 'food'],
        ['kanin', 'rice (cooked)'],
        ['masarap', 'delicious'],
        ['ngayon', 'today / now'],
        ['bukas', 'tomorrow']
      ],
      phrases: [
        ['Magkano ito?', 'How much is it?'],
        ['Nasaan ang banyo?', 'Where is the toilet?'],
        ['Gutom na ako.', "I'm hungry."],
        ['Pahingi po ng tubig.', 'Water, please. (po = polite)'],
        ['Kita tayo bukas!', 'See you tomorrow!'],
        ['Ang sarap!', "It's delicious!"]
      ] }
  ],
  stories: [
    { title: 'Gutom si Maria', en: 'Maria is hungry', lines: [
      ['Kumusta~hello|!|Ako~I|si~(name marker)|Maria~Maria|.', "Hello! I'm Maria."],
      ['Gutom~hungry|na~already|ako~I|.', "I'm hungry."],
      ['Pahingi~may I have|po~(polite)|ng~some|tubig~water|.', 'Water, please.'],
      ['Masarap~delicious|ang~the|pagkain~food|!|Salamat~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
