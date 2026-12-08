/* Luganda — Word Bistro Tasting Menu data file. Not yet checked by a native speaker. */
WordBistro.addLanguage({
  code: 'lg', name: 'Luganda', native: 'Oluganda', speech: 'lg-UG', dir: 'ltr', roman: false, noSpaces: false,
  level: 'tasting',
  units: [
    { id: 'essentials', title: 'Greetings & Essentials',
      words: [
        ['gyebale ko', 'hello (lit. well done; greeting to someone at work)'],
        ['weeraba', 'goodbye'],
        ['webale', 'thank you'],
        ['mwattu', 'please'],
        ['yee', 'yes'],
        ['nedda', 'no'],
        ['nsonyiwa', 'sorry / excuse me (lit. forgive me)'],
        ['wasuze otya', 'good morning (lit. how did you sleep?)'],
        ['osiibye otya', 'good afternoon (lit. how have you spent the day?)'],
        ['sula bulungi', 'good night (lit. sleep well)'],
        ['mukwano', 'friend'],
        ['nze', 'I / me'],
        ['ggwe', 'you (one person)'],
        ['mmwe', 'you (plural)'],
        ['bulungi', 'good / well'],
        ['omusajja', 'man'],
        ['omukazi', 'woman (also: wife)'],
        ['omwana', 'child']
      ],
      phrases: [
        ['Oli otya?', 'How are you?'],
        ['Bulungi, webale.', "I'm fine, thank you. (lit. well, thanks)"],
        ['Erinnya lyo ggwe ani?', 'What is your name?'],
        ['Erinnya lyange nze Nakato.', 'My name is Nakato.'],
        ['Nsanyuse okukulaba.', 'Nice to meet you. (lit. I am happy to see you)'],
        ['Sitegedde.', "I don't understand."]
      ] },
    { id: 'everyday', title: 'Numbers, Food & Everyday',
      words: [
        ['emu', 'one'],
        ['bbiri', 'two'],
        ['ssatu', 'three'],
        ['nnya', 'four'],
        ['ttaano', 'five'],
        ['mukaaga', 'six'],
        ['musanvu', 'seven'],
        ['munaana', 'eight'],
        ['mwenda', 'nine'],
        ['kkumi', 'ten'],
        ['amazzi', 'water'],
        ['emmere', 'food'],
        ['leero', 'today'],
        ['enkya', 'tomorrow (also: morning)']
      ],
      phrases: [
        ['Ssente mmeka?', 'How much is it? (lit. how much money?)'],
        ['Enjala ennuma.', "I'm hungry. (lit. hunger is biting me)"],
        ['Mpa amazzi, mwattu.', 'Water, please. (lit. give me water, please)'],
        ['Tunaalabagana enkya!', 'See you tomorrow!'],
        ['Emmere ewooma!', 'The food is delicious!']
      ] }
  ],
  stories: [
    { title: 'Nakato alumwa enjala', en: 'Nakato is hungry', lines: [
      ['Oli~you are|otya~how|?|Erinnya~name|lyange~my|nze~I am|Nakato~Nakato|.', 'How are you? My name is Nakato.'],
      ['Enjala~hunger|ennuma~is biting me|.', "I'm hungry."],
      ['Mpa~give me|amazzi~water|,|mwattu~please|.', 'Water, please.'],
      ['Emmere~food|ewooma~is delicious|!|Webale~thank you|!', 'The food is delicious! Thank you!']
    ] }
  ]
});
