/* Turkmen — Word Bistro Tasting Menu data file (Latin alphabet). Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'tk', name: 'Turkmen', native: 'Türkmençe', speech: 'tk-TM', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['salam', 'hello'],
        ['hoş gal', 'goodbye (lit. stay well)'],
        ['sag boluň', 'thank you'],
        ['haýyş edýärin', 'please (lit. I request)'],
        ['hawa', 'yes'],
        ['ýok', 'no'],
        ['bagyşlaň', 'sorry / excuse me'],
        ['dost', 'friend'],
        ['men', 'I'],
        ['siz', 'you (polite)'],
        ['sen', 'you (informal)'],
        ['gowy', 'good / fine'],
        ['erkek', 'man'],
        ['aýal', 'woman']
      ],
      phrases: [
        ['Ýagdaýlaryňyz nähili?', 'How are you? (lit. how are your circumstances)'],
        ['Gowy, sag boluň.', "I'm fine, thank you."],
        ['Adyňyz näme?', 'What is your name?'],
        ['Meniň adym Maral.', 'My name is Maral.'],
        ['Tanyşanyma şat.', 'Nice to meet you.'],
        ['Men düşünmeýärin.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['bir', 'one'],
        ['iki', 'two'],
        ['üç', 'three'],
        ['dört', 'four'],
        ['bäş', 'five'],
        ['alty', 'six'],
        ['ýedi', 'seven'],
        ['sekiz', 'eight'],
        ['dokuz', 'nine'],
        ['on', 'ten'],
        ['suw', 'water'],
        ['nahar', 'food / meal'],
        ['tagamly', 'delicious / tasty'],
        ['çörek', 'bread'],
        ['çaý', 'tea'],
        ['şu gün', 'today'],
        ['ertir', 'tomorrow']
      ],
      phrases: [
        ['Bu näçe?', 'How much is it?'],
        ['Hajathana nirede?', 'Where is the toilet?'],
        ['Men aç.', "I'm hungry."],
        ['Suw, haýyş edýärin.', 'Water, please.'],
        ['Ertir görüşeris!', "See you tomorrow! (lit. we'll meet tomorrow)"],
        ['Örän tagamly!', "It's delicious! (lit. very tasty)"]
      ] }
  ],
  stories: [
    { title: 'Maral aç', en: 'Maral is hungry', lines: [
      ['Salam~hello|!|Meniň~my|adym~name|Maral~Maral|.', 'Hello! My name is Maral.'],
      ['Men~I|aç~(am) hungry|.', "I'm hungry."],
      ['Suw~water|we~and|çörek~bread|,|haýyş~request (= please)|edýärin~I make|.', 'Water and bread, please.'],
      ['Nahar~the food|örän~very|tagamly~tasty|!|Sag~healthy|boluň~be (= thank you)|!', 'The food is very tasty! Thank you!']
    ] }
  ]
});
