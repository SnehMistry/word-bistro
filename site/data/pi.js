/* Pali — Word Bistro Tasting Menu data file. Not yet checked by a specialist.
   Classical usage for learners: words and phrases come from the Pali Canon and standard chanting
   (e.g. Namo tassa…, Dhammapada verses, the greeting "kacci khamanīyaṃ"). Pali has no everyday
   "hello"/"please"/"where is the toilet", so those are replaced with attested forms.
   Written in the standard romanised Pali used by learners (ā = long a, ṃ = nasal, ṭ ḍ ṇ ḷ = tongue curled back). */
WordBistro.addLanguage({
  code: 'pi', name: 'Pali', native: 'Pāḷi', speech: '', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['namo', 'homage (respectful greeting)'],
        ['sādhu', 'well done / good'],
        ['bhante', 'venerable sir'],
        ['āvuso', 'friend (as a form of address)'],
        ['āma', 'yes'],
        ['na', 'no / not'],
        ['ahaṃ', 'I'],
        ['tvaṃ', 'you'],
        ['mitto', 'friend (companion)'],
        ['puriso', 'man'],
        ['itthī', 'woman'],
        ['bhikkhu', 'monk'],
        ['buddho', 'the Buddha (lit. awakened one)'],
        ['dhammo', 'teaching (Dhamma)'],
        ['sukhī', 'happy']
      ],
      phrases: [
        ['Kacci, bhante, khamanīyaṃ?', 'Are you well, venerable sir? (lit. is it bearable?)'],
        ['Khamanīyaṃ, bhante.', "I'm well, venerable sir."],
        ['Namo tassa bhagavato arahato sammāsambuddhassa.', 'Homage to the Blessed One, the Worthy One, the Fully Awakened One.'],
        ['Buddhaṃ saraṇaṃ gacchāmi.', 'I go to the Buddha for refuge.'],
        ['Sabbe sattā bhavantu sukhitattā.', 'May all beings be happy at heart.'],
        ['Ehi, bhikkhu.', 'Come, monk.']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['eka', 'one'],
        ['dve', 'two'],
        ['tīṇi', 'three'],
        ['cattāri', 'four'],
        ['pañca', 'five'],
        ['cha', 'six'],
        ['satta', 'seven'],
        ['aṭṭha', 'eight'],
        ['nava', 'nine'],
        ['dasa', 'ten'],
        ['udakaṃ', 'water'],
        ['pānīyaṃ', 'drinking water'],
        ['bhattaṃ', 'meal / cooked rice'],
        ['khīraṃ', 'milk'],
        ['madhu', 'honey'],
        ['ajja', 'today'],
        ['suve', 'tomorrow']
      ],
      phrases: [
        ['Pānīyaṃ āhara.', 'Bring drinking water.'],
        ['Pipāsitosmi.', "I'm thirsty."],
        ['Jighacchā paramā rogā.', 'Hunger is the worst illness. (Dhammapada)'],
        ['Sabbe saṅkhārā aniccā.', 'All conditioned things are impermanent. (Dhammapada)'],
        ['Appamādena sampādetha.', 'Strive on with care. (the Buddha\'s last words)']
      ] }
  ],
  stories: [
    { title: 'Pānīyaṃ', en: 'Drinking water', lines: [
      ['Kacci~I hope|,|bhante~venerable sir|,|khamanīyaṃ~it is bearable|?', 'Are you well, venerable sir?'],
      ['Khamanīyaṃ~it is bearable|,|āvuso~friend|.', "I'm well, friend."],
      ['Pānīyaṃ~drinking water|āhara~bring|,|pipāsitosmi~I am thirsty|.', "Bring drinking water, I'm thirsty."],
      ['Sādhu~good|,|bhante~venerable sir|!', 'Very well, venerable sir!']
    ] }
  ]
});
