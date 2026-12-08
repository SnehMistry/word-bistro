/* Taiwanese Hokkien — Word Bistro Tasting Menu data file. Not yet checked by a native speaker.
   Romanisation: Tâi-lô with tone marks. Written without spaces, so "/" in phrases marks word-tile breaks (hidden on screen).
   Characters follow the Taiwan Ministry of Education recommended forms. */
WordBistro.addLanguage({
  code: 'nan', name: 'Taiwanese Hokkien', native: '台語', speech: 'zh-TW', dir: 'ltr', roman: true, noSpaces: true,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['你好', 'lí hó', 'hello'],
        ['再會', 'tsài-huē', 'goodbye'],
        ['多謝', 'to-siā', 'thank you'],
        ['感謝', 'kám-siā', 'thanks (more formal) / to be grateful'],
        ['請', 'tshiánn', 'please'],
        ['是', 'sī', 'yes (lit. is)'],
        ['毋是', 'm̄-sī', 'no (lit. is not)'],
        ['歹勢', 'pháinn-sè', 'sorry / excuse me'],
        ['暗安', 'àm-an', 'good night'],
        ['朋友', 'pîng-iú', 'friend'],
        ['我', 'guá', 'I / me'],
        ['你', 'lí', 'you'],
        ['好', 'hó', 'good'],
        ['查埔人', 'tsa-poo-lâng', 'man'],
        ['查某人', 'tsa-bóo-lâng', 'woman']
      ],
      phrases: [
        ['你/好無？', 'lí hó--bô?', 'How are you? (lit. are you well?)'],
        ['我/真/好，/多謝。', 'guá tsin hó, to-siā.', "I'm fine, thank you. (lit. I'm very well)"],
        ['你/叫做/啥物/名？', 'lí kiò-tsò siánn-mih miâ?', 'What is your name?'],
        ['我/叫做/阿明。', 'guá kiò-tsò A-bîng.', 'My name is A-bîng.'],
        ['我/聽無。', 'guá thiann-bô.', "I don't understand. (lit. I hear but don't get it)"],
        ['真/感謝！', 'tsin kám-siā!', 'Thank you very much!']
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['一', 'it', 'one'],
        ['二', 'jī', 'two'],
        ['三', 'sann', 'three'],
        ['四', 'sì', 'four'],
        ['五', 'gōo', 'five'],
        ['六', 'la̍k', 'six'],
        ['七', 'tshit', 'seven'],
        ['八', 'peh', 'eight'],
        ['九', 'káu', 'nine'],
        ['十', 'tsa̍p', 'ten'],
        ['水', 'tsuí', 'water'],
        ['食物', 'tsia̍h-mi̍h', 'food'],
        ['好食', 'hó-tsia̍h', 'delicious'],
        ['食飯', 'tsia̍h-pn̄g', 'to eat a meal (lit. eat rice)'],
        ['啉', 'lim', 'to drink'],
        ['今仔日', 'kin-á-ji̍t', 'today'],
        ['明仔載', 'bîn-á-tsài', 'tomorrow']
      ],
      phrases: [
        ['偌濟/錢？', 'guā-tsē tsînn?', 'How much is it? (lit. how much money?)'],
        ['便所/佇/佗位？', 'piān-sóo tī tó-uī?', 'Where is the toilet?'],
        ['我/腹肚/枵。', 'guá pak-tóo iau.', "I'm hungry. (lit. my belly is hungry)"],
        ['請/予/我/一杯/水。', 'tshiánn hōo guá tsi̍t pue tsuí.', 'Water, please. (lit. please give me a glass of water)'],
        ['真/好食！', 'tsin hó-tsia̍h!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: '阿明腹肚枵', en: 'A-bîng is hungry', lines: [
      ['你好~hello|！|我~I|叫做~am called|阿明~A-bîng|。', 'Lí hó! Guá kiò-tsò A-bîng.', 'Hello! My name is A-bîng.'],
      ['我~I|腹肚~belly|枵~hungry|。', 'Guá pak-tóo iau.', "I'm hungry."],
      ['請~please|予~give|我~me|一杯~a glass of|水~water|。', 'Tshiánn hōo guá tsi̍t pue tsuí.', 'Water, please.'],
      ['真~very|好食~delicious|！|多謝~thank you|！', 'Tsin hó-tsia̍h! To-siā!', "It's delicious! Thank you!"]
    ] }
  ],
  script: {
    title: 'Characters & Tâi-lô guide',
    intro: [
      'Taiwanese is written in <b>Traditional Chinese characters</b>. Each character is one syllable, and there are no spaces between words. Some characters are special to Taiwanese, like 毋 (not) and 枵 (hungry).',
      '<b>Tâi-lô</b> spells each syllable in Latin letters, with a <b>tone mark</b> on the vowel. Syllables ending in -p, -t, -k or -h are short "checked" tones. A classic way to remember the tones is a list of animals.'
    ],
    sections: [
      { title: 'The tones (with animals)', items: [
        ['獅', 'sai · tone 1, high level (lion)'],
        ['虎', 'hóo · tone 2, falling (tiger)'],
        ['豹', 'pà · tone 3, low (leopard)'],
        ['鱉', 'pih · tone 4, short low (turtle)'],
        ['猴', 'kâu · tone 5, rising (monkey)'],
        ['象', 'tshiūnn · tone 7, mid level (elephant)'],
        ['鹿', 'lo̍k · tone 8, short high (deer)']
      ] },
      { title: 'First characters', items: [
        ['人', 'lâng · person'], ['大', 'tuā · big'], ['細', 'sè · small'], ['水', 'tsuí · water'],
        ['食', 'tsia̍h · eat'], ['飯', 'pn̄g · rice / meal'], ['好', 'hó · good'], ['毋', 'm̄ · not'],
        ['我', 'guá · I'], ['你', 'lí · you'], ['日', 'ji̍t · sun / day'], ['錢', 'tsînn · money']
      ] }
    ]
  }
});
