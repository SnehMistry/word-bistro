/* German — Word Bistro data file. See ADDING_A_LANGUAGE.md for the format. */
WordBistro.addLanguage({
  code: 'de', name: 'German', native: 'Deutsch', speech: 'de-DE', dir: 'ltr', roman: false,
  dish: 'pretzel', dishName: 'Pretzel', colors: ['#c27a3a', '#2b2b2b'],
  blurb: 'A twisty, salty classic that is easier to bite into than it looks.',
  units: [
    { id: 'greetings', title: 'Greetings', words: [
      ['hallo', 'hello', 'Hallo, Anna!', 'Hello, Anna!'],
      ['tschüss', 'bye', 'Tschüss, bis morgen!', 'Bye, see you tomorrow!'],
      ['danke', 'thank you / thanks', 'Danke schön!', 'Thank you very much!'],
      ['bitte', "please / you're welcome", 'Einen Kaffee, bitte.', 'A coffee, please.'],
      ['ja', 'yes', 'Ja, gern.', 'Yes, gladly.'],
      ['nein', 'no', 'Nein, danke.', 'No, thank you.'],
      ['Entschuldigung', 'excuse me / sorry', 'Entschuldigung, wo ist die Toilette?', 'Excuse me, where is the toilet?'],
      ['guten Morgen', 'good morning', 'Guten Morgen, Frau Müller!', 'Good morning, Mrs Müller!'],
      ['gute Nacht', 'good night', 'Gute Nacht, Mama!', 'Good night, Mum!'],
      ['Freund', 'friend', 'Er ist ein Freund von mir.', 'He is a friend of mine.']
    ], phrases: [
      ["Wie geht's?", 'How are you?'],
      ["Mir geht's gut, danke.", "I'm fine, thanks."],
      ['Ich heiße Anna.', 'My name is Anna.'],
      ['Freut mich.', 'Nice to meet you.']
    ] },
    { id: 'numbers', title: 'Numbers', words: [
      ['eins', 'one', 'Eins, zwei, drei!', 'One, two, three!'],
      ['zwei', 'two', 'Zwei Kaffee, bitte.', 'Two coffees, please.'],
      ['drei', 'three', 'Ich habe drei Bücher.', 'I have three books.'],
      ['vier', 'four', 'Es ist vier Uhr.', "It's four o'clock."],
      ['fünf', 'five', 'Fünf Euro, bitte.', 'Five euros, please.'],
      ['sechs', 'six', 'Wir sind sechs.', 'There are six of us.'],
      ['sieben', 'seven', 'Ich stehe um sieben Uhr auf.', 'I get up at seven.'],
      ['acht', 'eight', 'Ich arbeite acht Stunden.', 'I work eight hours.'],
      ['neun', 'nine', 'Mein Sohn ist neun Jahre alt.', 'My son is nine years old.'],
      ['zehn', 'ten', 'Zehn Minuten, bitte.', 'Ten minutes, please.']
    ], phrases: [
      ['Wie viel kostet das?', 'How much does it cost?'],
      ['Einen Tisch für zwei, bitte.', 'A table for two, please.'],
      ['Wie spät ist es?', 'What time is it?']
    ] },
    { id: 'food', title: 'Food & Drink', words: [
      ['Wasser', 'water', 'Ein Glas Wasser, bitte.', 'A glass of water, please.'],
      ['Brot', 'bread', 'Das Brot ist frisch.', 'The bread is fresh.'],
      ['Kaffee', 'coffee', 'Ich trinke gern Kaffee.', 'I like drinking coffee.'],
      ['Tee', 'tea', 'Einen Tee, bitte.', 'A tea, please.'],
      ['Reis', 'rice', 'Der Reis ist lecker.', 'The rice is tasty.'],
      ['Fleisch', 'meat', 'Ich esse kein Fleisch.', "I don't eat meat."],
      ['Fisch', 'fish', 'Der Fisch ist frisch.', 'The fish is fresh.'],
      ['Obst', 'fruit', 'Ich esse gern Obst.', 'I like eating fruit.'],
      ['lecker', 'delicious / tasty', 'Das ist lecker!', "That's delicious!"],
      ['essen', 'to eat', 'Ich möchte essen.', "I'd like to eat."]
    ], phrases: [
      ['Ich habe Hunger.', "I'm hungry."],
      ['Die Rechnung, bitte.', 'The bill, please.'],
      ['Ich möchte Wasser, bitte.', "I'd like water, please."]
    ] },
    { id: 'travel', title: 'Travel', words: [
      ['Zug', 'train', 'Der Zug fährt um acht Uhr.', 'The train leaves at eight.'],
      ['Flughafen', 'airport', 'Ich fahre zum Flughafen.', "I'm going to the airport."],
      ['Hotel', 'hotel', 'Das Hotel ist in der Nähe.', 'The hotel is nearby.'],
      ['Fahrkarte', 'ticket', 'Eine Fahrkarte, bitte.', 'A ticket, please.'],
      ['Bahnhof', 'station', 'Wo ist der Bahnhof?', 'Where is the station?'],
      ['Toilette', 'toilet', 'Wo ist die Toilette?', 'Where is the toilet?'],
      ['links', 'left', 'Gehen Sie nach links.', 'Go left.'],
      ['rechts', 'right', 'Das Hotel ist rechts.', 'The hotel is on the right.'],
      ['wo', 'where', 'Wo ist das Hotel?', 'Where is the hotel?'],
      ['Reisepass', 'passport', 'Hier ist mein Reisepass.', 'Here is my passport.']
    ], phrases: [
      ['Ich verstehe nicht.', "I don't understand."],
      ['Sprechen Sie Englisch?', 'Do you speak English?'],
      ['Ich möchte zum Flughafen.', "I'd like to go to the airport."]
    ] },
    { id: 'family', title: 'Family', words: [
      ['Familie', 'family', 'Meine Familie ist groß.', 'My family is big.'],
      ['Mutter', 'mother', 'Meine Mutter heißt Anna.', "My mother's name is Anna."],
      ['Vater', 'father', 'Mein Vater arbeitet viel.', 'My father works a lot.'],
      ['Sohn', 'son', 'Mein Sohn ist zehn Jahre alt.', 'My son is ten years old.'],
      ['Tochter', 'daughter', 'Meine Tochter isst Obst.', 'My daughter is eating fruit.'],
      ['Kind', 'child', 'Das Kind schläft.', 'The child is sleeping.'],
      ['Mann', 'husband / man', 'Mein Mann ist nett.', 'My husband is nice.'],
      ['Frau', 'wife / woman', 'Meine Frau arbeitet heute.', 'My wife works today.'],
      ['Haus', 'house', 'Das Haus ist groß.', 'The house is big.'],
      ['Name', 'name', 'Wie ist Ihr Name?', 'What is your name?']
    ], phrases: [
      ['Das ist meine Mutter.', 'This is my mother.'],
      ['Haben Sie Kinder?', 'Do you have children?'],
      ['Ich habe zwei Kinder.', 'I have two children.']
    ] },
    { id: 'daily', title: 'Daily Life', words: [
      ['heute', 'today', 'Heute arbeite ich.', "Today I'm working."],
      ['morgen', 'tomorrow', 'Bis morgen!', 'See you tomorrow!'],
      ['gestern', 'yesterday', 'Gestern habe ich Fisch gegessen.', 'Yesterday I ate fish.'],
      ['arbeiten', 'to work', 'Ich arbeite gern.', 'I like working.'],
      ['schlafen', 'to sleep', 'Ich möchte schlafen.', "I'd like to sleep."],
      ['trinken', 'to drink', 'Ich möchte Wasser trinken.', "I'd like to drink water."],
      ['Buch', 'book', 'Ich lese ein Buch.', "I'm reading a book."],
      ['Tag', 'day', 'Guten Tag!', 'Hello! (literally: good day)'],
      ['Nacht', 'night', 'Die Nacht ist ruhig.', 'The night is quiet.'],
      ['jetzt', 'now', 'Nicht jetzt, danke.', 'Not now, thanks.']
    ], phrases: [
      ['Was machst du heute?', 'What are you doing today?'],
      ['Ich bin müde.', "I'm tired."],
      ['Bis später!', 'See you later!']
    ] }
  ],
  stories: [
    { title: 'Anna hat Hunger', en: 'Anna is hungry', lines: [
      ['Anna~Anna|hat~has|Hunger~hunger|.', 'Anna is hungry.'],
      ['Sie~she|möchte~would like|Brot~bread|und~and|Obst~fruit|essen~to eat|.', 'She would like to eat bread and fruit.'],
      ['Ihre~her|Mutter~mother|trinkt~drinks|Kaffee~coffee|.', 'Her mother drinks coffee.'],
      ['—|Das~that|ist~is|lecker~delicious|!|sagt~says|Anna~Anna|.', '"That\'s delicious!" says Anna.']
    ] },
    { title: 'Am Bahnhof', en: 'At the station', lines: [
      ['Paul~Paul|ist~is|am~at the|Bahnhof~station|.', 'Paul is at the station.'],
      ['Er~he|möchte~would like|eine~a|Fahrkarte~ticket|.', 'He would like a ticket.'],
      ['—|Eine~a|Fahrkarte~ticket|,|bitte~please|.|Wie viel~how much|kostet~costs|das~that|?', '"A ticket, please. How much is it?"'],
      ['—|Zehn~ten|Euro~euros|.|—|Danke~thanks|!', '"Ten euros." "Thanks!"']
    ] },
    { title: 'Meine Familie', en: 'My family', lines: [
      ['Ich~I|heiße~am called|Peter~Peter|.', 'My name is Peter.'],
      ['Meine~my|Familie~family|ist~is|groß~big|.', 'My family is big.'],
      ['Ich~I|habe~have|zwei~two|Söhne~sons|und~and|eine~a|Tochter~daughter|.', 'I have two sons and a daughter.'],
      ['Heute~today|essen~eat|wir~we|Reis~rice|.', 'Today we are eating rice.'],
      ['In der Nacht~at night|schlafen~sleep|die~the|Kinder~children|.', 'At night the children sleep.']
    ] }
  ]
});
