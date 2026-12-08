/* French — Word Bistro data file. See ADDING_A_LANGUAGE.md for the format. */
WordBistro.addLanguage({
  code: 'fr', name: 'French', native: 'Français', speech: 'fr-FR', dir: 'ltr', roman: false,
  dish: 'croissant', dishName: 'Croissant', colors: ['#e0a24a', '#1f4e8c'],
  blurb: 'Buttery, flaky and elegant: start your morning the Parisian way.',
  units: [
    { id: 'greetings', title: 'Greetings', words: [
      ['bonjour', 'hello / good morning', 'Bonjour, madame !', 'Hello, madam!'],
      ['salut', 'hi', 'Salut, Marie !', 'Hi, Marie!'],
      ['au revoir', 'goodbye', 'Au revoir, à demain !', 'Goodbye, see you tomorrow!'],
      ['merci', 'thank you / thanks', 'Merci beaucoup.', 'Thank you very much.'],
      ["s'il vous plaît", 'please', "Un café, s'il vous plaît.", 'A coffee, please.'],
      ['oui', 'yes', 'Oui, merci.', 'Yes, thank you.'],
      ['non', 'no', 'Non, merci.', 'No, thank you.'],
      ['pardon', 'sorry / excuse me', 'Pardon, où sont les toilettes ?', 'Excuse me, where is the toilet?'],
      ['bonsoir', 'good evening', 'Bonsoir, monsieur.', 'Good evening, sir.'],
      ['ami', 'friend', 'Paul est mon ami.', 'Paul is my friend.']
    ], phrases: [
      ['Comment ça va ?', 'How are you?'],
      ['Ça va bien, merci.', "I'm fine, thanks."],
      ["Je m'appelle Marie.", 'My name is Marie.'],
      ['Enchanté.', 'Nice to meet you.']
    ] },
    { id: 'numbers', title: 'Numbers', words: [
      ['un', 'one', "Juste un, s'il vous plaît.", 'Just one, please.'],
      ['deux', 'two', "Deux cafés, s'il vous plaît.", 'Two coffees, please.'],
      ['trois', 'three', "J'ai trois livres.", 'I have three books.'],
      ['quatre', 'four', 'Il est quatre heures.', "It's four o'clock."],
      ['cinq', 'five', "Cinq euros, s'il vous plaît.", 'Five euros, please.'],
      ['six', 'six', 'Nous sommes six.', 'There are six of us.'],
      ['sept', 'seven', 'Je me lève à sept heures.', 'I get up at seven.'],
      ['huit', 'eight', 'Je travaille huit heures.', 'I work eight hours.'],
      ['neuf', 'nine', 'Mon fils a neuf ans.', 'My son is nine years old.'],
      ['dix', 'ten', "Dix minutes, s'il vous plaît.", 'Ten minutes, please.']
    ], phrases: [
      ["C'est combien ?", 'How much is it?'],
      ["Une table pour deux, s'il vous plaît.", 'A table for two, please.'],
      ['Quelle heure est-il ?', 'What time is it?']
    ] },
    { id: 'food', title: 'Food & Drink', words: [
      ['eau', 'water', "Un verre d'eau, s'il vous plaît.", 'A glass of water, please.'],
      ['pain', 'bread', 'Le pain est bon.', 'The bread is good.'],
      ['café', 'coffee', "J'aime le café.", 'I like coffee.'],
      ['thé', 'tea', "Un thé, s'il vous plaît.", 'A tea, please.'],
      ['riz', 'rice', 'Le riz est délicieux.', 'The rice is delicious.'],
      ['viande', 'meat', 'Je ne mange pas de viande.', "I don't eat meat."],
      ['poisson', 'fish', 'Le poisson est frais.', 'The fish is fresh.'],
      ['fruit', 'fruit', "J'aime les fruits.", 'I like fruit.'],
      ['délicieux', 'delicious', "C'est délicieux !", "It's delicious!"],
      ['manger', 'to eat', 'Je veux manger.', 'I want to eat.']
    ], phrases: [
      ["J'ai faim.", "I'm hungry."],
      ["L'addition, s'il vous plaît.", 'The bill, please.'],
      ["Je voudrais de l'eau, s'il vous plaît.", "I'd like some water, please."]
    ] },
    { id: 'travel', title: 'Travel', words: [
      ['train', 'train', 'Le train part à huit heures.', 'The train leaves at eight.'],
      ['aéroport', 'airport', "Je vais à l'aéroport.", "I'm going to the airport."],
      ['hôtel', 'hotel', "L'hôtel est près d'ici.", 'The hotel is near here.'],
      ['billet', 'ticket', "Un billet, s'il vous plaît.", 'A ticket, please.'],
      ['gare', 'station', 'Où est la gare ?', 'Where is the station?'],
      ['toilettes', 'toilet / restroom', 'Où sont les toilettes ?', 'Where is the toilet?'],
      ['gauche', 'left', 'Tournez à gauche.', 'Turn left.'],
      ['droite', 'right', "L'hôtel est à droite.", 'The hotel is on the right.'],
      ['où', 'where', "Où est l'hôtel ?", 'Where is the hotel?'],
      ['passeport', 'passport', 'Voici mon passeport.', 'Here is my passport.']
    ], phrases: [
      ['Je ne comprends pas.', "I don't understand."],
      ['Vous parlez anglais ?', 'Do you speak English?'],
      ["Je voudrais aller à l'aéroport.", "I'd like to go to the airport."]
    ] },
    { id: 'family', title: 'Family', words: [
      ['famille', 'family', 'Ma famille est grande.', 'My family is big.'],
      ['mère', 'mother', "Ma mère s'appelle Anne.", "My mother's name is Anne."],
      ['père', 'father', 'Mon père travaille beaucoup.', 'My father works a lot.'],
      ['fils', 'son', 'Mon fils a dix ans.', 'My son is ten years old.'],
      ['fille', 'daughter / girl', 'Ma fille mange un fruit.', 'My daughter is eating a piece of fruit.'],
      ['enfant', 'child', "L'enfant dort.", 'The child is sleeping.'],
      ['mari', 'husband', 'Mon mari est gentil.', 'My husband is kind.'],
      ['femme', 'wife / woman', "Ma femme travaille aujourd'hui.", 'My wife works today.'],
      ['maison', 'house / home', 'Je suis à la maison.', "I'm at home."],
      ['nom', 'name', 'Quel est votre nom ?', 'What is your name?']
    ], phrases: [
      ['Voici ma mère.', 'This is my mother.'],
      ['Vous avez des enfants ?', 'Do you have children?'],
      ["J'ai deux enfants.", 'I have two children.']
    ] },
    { id: 'daily', title: 'Daily Life', words: [
      ["aujourd'hui", 'today', "Aujourd'hui, je travaille.", "Today I'm working."],
      ['demain', 'tomorrow', 'À demain !', 'See you tomorrow!'],
      ['hier', 'yesterday', "Hier, j'ai mangé du poisson.", 'Yesterday I ate fish.'],
      ['travailler', 'to work', "J'aime travailler.", 'I like to work.'],
      ['dormir', 'to sleep', 'Je veux dormir.', 'I want to sleep.'],
      ['boire', 'to drink', "Je veux boire de l'eau.", 'I want to drink some water.'],
      ['livre', 'book', 'Je lis un livre.', "I'm reading a book."],
      ['jour', 'day', 'Il y a sept jours dans une semaine.', 'There are seven days in a week.'],
      ['nuit', 'night', 'Bonne nuit !', 'Good night!'],
      ['maintenant', 'now', 'Pas maintenant, merci.', 'Not now, thanks.']
    ], phrases: [
      ["Qu'est-ce que tu fais aujourd'hui ?", 'What are you doing today?'],
      ['Je suis fatigué.', "I'm tired."],
      ['À plus tard !', 'See you later!']
    ] }
  ],
  stories: [
    { title: 'Marie a faim', en: 'Marie is hungry', lines: [
      ['Marie~Marie|a~has|faim~hunger|.', 'Marie is hungry.'],
      ['Elle~she|veut~wants|manger~to eat|du~some|pain~bread|et~and|un~a|fruit~fruit|.', 'She wants to eat some bread and a piece of fruit.'],
      ['Sa~her|mère~mother|boit~drinks|un~a|café~coffee|.', 'Her mother drinks a coffee.'],
      ["—|C'est~it's|délicieux~delicious|!|dit~says|Marie~Marie|.", '"It\'s delicious!" says Marie.']
    ] },
    { title: 'À la gare', en: 'At the station', lines: [
      ['Paul~Paul|est~is|à~at|la~the|gare~station|.', 'Paul is at the station.'],
      ['Il~he|veut~wants|un~a|billet~ticket|de~of|train~train|.', 'He wants a train ticket.'],
      ["—|Un~a|billet~ticket|,|s'il vous plaît~please|.|C'est~it is|combien~how much|?", '"A ticket, please. How much is it?"'],
      ['—|Dix~ten|euros~euros|.|—|Merci~thank you|!', '"Ten euros." "Thank you!"']
    ] },
    { title: 'Ma famille', en: 'My family', lines: [
      ["Je~I|m'appelle~am called|Pierre~Pierre|.", 'My name is Pierre.'],
      ['Ma~my|famille~family|est~is|grande~big|.', 'My family is big.'],
      ["J'ai~I have|deux~two|fils~sons|et~and|une~a|fille~daughter|.", 'I have two sons and a daughter.'],
      ["Aujourd'hui~today|,|nous~we|mangeons~eat|du~some|riz~rice|à la maison~at home|.", 'Today we are eating rice at home.'],
      ['La~the|nuit~night|,|les~the|enfants~children|dorment~sleep|.', 'At night, the children sleep.']
    ] }
  ]
});
