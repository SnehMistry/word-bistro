/* Spanish (Spain) — Word Bistro data file.
   Word rows: [word, english, example, exampleEnglish]   (roman: false → no romanisation columns)
   Phrase rows: [phrase, english]
   Story lines: ['token~gloss|token~gloss|.', english]   ("|" separates tokens, "~" separates the gloss) */
WordBistro.addLanguage({
  code: 'es', name: 'Spanish', native: 'Español', speech: 'es-ES', dir: 'ltr', roman: false,
  dish: 'paella', dishName: 'Paella', colors: ['#f2b632', '#c8102e'],
  blurb: 'Saffron rice, sunshine and seafood: a bold, friendly first dish.',
  units: [
    { id: 'greetings', title: 'Greetings', words: [
      ['hola', 'hello', '¡Hola, Ana!', 'Hello, Ana!'],
      ['adiós', 'goodbye', 'Adiós, hasta mañana.', 'Goodbye, see you tomorrow.'],
      ['gracias', 'thank you / thanks', 'Muchas gracias.', 'Thank you very much.'],
      ['por favor', 'please', 'Un café, por favor.', 'A coffee, please.'],
      ['sí', 'yes', 'Sí, gracias.', 'Yes, thank you.'],
      ['no', 'no', 'No, gracias.', 'No, thank you.'],
      ['perdón', 'sorry / excuse me', 'Perdón, ¿dónde está el baño?', 'Excuse me, where is the bathroom?'],
      ['buenos días', 'good morning', 'Buenos días, señora.', 'Good morning, madam.'],
      ['buenas noches', 'good night / good evening', 'Buenas noches, mamá.', 'Good night, Mum.'],
      ['amigo', 'friend', 'Luis es mi amigo.', 'Luis is my friend.']
    ], phrases: [
      ['¿Cómo estás?', 'How are you?'],
      ['Estoy bien, gracias.', "I'm fine, thanks."],
      ['Me llamo Ana.', 'My name is Ana.'],
      ['Mucho gusto.', 'Nice to meet you.']
    ] },
    { id: 'numbers', title: 'Numbers', words: [
      ['uno', 'one', 'Solo uno, por favor.', 'Just one, please.'],
      ['dos', 'two', 'Dos cafés, por favor.', 'Two coffees, please.'],
      ['tres', 'three', 'Tengo tres libros.', 'I have three books.'],
      ['cuatro', 'four', 'Son las cuatro.', "It's four o'clock."],
      ['cinco', 'five', 'Cinco euros, por favor.', 'Five euros, please.'],
      ['seis', 'six', 'Somos seis.', 'There are six of us.'],
      ['siete', 'seven', 'Me levanto a las siete.', 'I get up at seven.'],
      ['ocho', 'eight', 'Trabajo ocho horas.', 'I work eight hours.'],
      ['nueve', 'nine', 'Mi hijo tiene nueve años.', 'My son is nine years old.'],
      ['diez', 'ten', 'Diez minutos, por favor.', 'Ten minutes, please.']
    ], phrases: [
      ['¿Cuánto cuesta?', 'How much is it?'],
      ['Una mesa para dos, por favor.', 'A table for two, please.'],
      ['¿Qué hora es?', 'What time is it?']
    ] },
    { id: 'food', title: 'Food & Drink', words: [
      ['agua', 'water', 'Un vaso de agua, por favor.', 'A glass of water, please.'],
      ['pan', 'bread', 'El pan está rico.', 'The bread is tasty.'],
      ['café', 'coffee', 'Me gusta el café.', 'I like coffee.'],
      ['té', 'tea', 'Un té, por favor.', 'A tea, please.'],
      ['arroz', 'rice', 'El arroz está delicioso.', 'The rice is delicious.'],
      ['carne', 'meat', 'No como carne.', "I don't eat meat."],
      ['pescado', 'fish', 'El pescado está fresco.', 'The fish is fresh.'],
      ['fruta', 'fruit', 'Me gusta la fruta.', 'I like fruit.'],
      ['delicioso', 'delicious', '¡Está delicioso!', "It's delicious!"],
      ['comer', 'to eat', 'Quiero comer.', 'I want to eat.']
    ], phrases: [
      ['Tengo hambre.', "I'm hungry."],
      ['La cuenta, por favor.', 'The bill, please.'],
      ['Quiero agua, por favor.', 'I want water, please.']
    ] },
    { id: 'travel', title: 'Travel', words: [
      ['tren', 'train', 'El tren sale a las ocho.', 'The train leaves at eight.'],
      ['aeropuerto', 'airport', 'Voy al aeropuerto.', "I'm going to the airport."],
      ['hotel', 'hotel', 'El hotel está cerca.', 'The hotel is nearby.'],
      ['billete', 'ticket', 'Un billete, por favor.', 'A ticket, please.'],
      ['estación', 'station', '¿Dónde está la estación?', 'Where is the station?'],
      ['baño', 'bathroom / toilet', '¿Dónde está el baño?', 'Where is the bathroom?'],
      ['izquierda', 'left', 'Gire a la izquierda.', 'Turn left.'],
      ['derecha', 'right', 'El hotel está a la derecha.', 'The hotel is on the right.'],
      ['dónde', 'where', '¿Dónde está el hotel?', 'Where is the hotel?'],
      ['pasaporte', 'passport', 'Aquí está mi pasaporte.', 'Here is my passport.']
    ], phrases: [
      ['No entiendo.', "I don't understand."],
      ['¿Habla inglés?', 'Do you speak English?'],
      ['Quiero ir al aeropuerto.', 'I want to go to the airport.']
    ] },
    { id: 'family', title: 'Family', words: [
      ['familia', 'family', 'Mi familia es grande.', 'My family is big.'],
      ['madre', 'mother', 'Mi madre se llama Ana.', "My mother's name is Ana."],
      ['padre', 'father', 'Mi padre trabaja mucho.', 'My father works a lot.'],
      ['hijo', 'son', 'Mi hijo tiene diez años.', 'My son is ten years old.'],
      ['hija', 'daughter', 'Mi hija come fruta.', 'My daughter eats fruit.'],
      ['niño', 'child / boy', 'El niño duerme.', 'The child is sleeping.'],
      ['esposo', 'husband', 'Mi esposo es simpático.', 'My husband is nice.'],
      ['esposa', 'wife', 'Mi esposa trabaja hoy.', 'My wife works today.'],
      ['casa', 'house / home', 'Estoy en casa.', "I'm at home."],
      ['nombre', 'name', '¿Cuál es tu nombre?', 'What is your name?']
    ], phrases: [
      ['Esta es mi madre.', 'This is my mother.'],
      ['¿Tienes hijos?', 'Do you have children?'],
      ['Tengo dos hijos.', 'I have two children.']
    ] },
    { id: 'daily', title: 'Daily Life', words: [
      ['hoy', 'today', 'Hoy trabajo.', "I'm working today."],
      ['mañana', 'tomorrow', 'Hasta mañana.', 'See you tomorrow.'],
      ['ayer', 'yesterday', 'Ayer comí pescado.', 'Yesterday I ate fish.'],
      ['trabajar', 'to work', 'Me gusta trabajar.', 'I like to work.'],
      ['dormir', 'to sleep', 'Quiero dormir.', 'I want to sleep.'],
      ['beber', 'to drink', 'Quiero beber agua.', 'I want to drink water.'],
      ['libro', 'book', 'Leo un libro.', "I'm reading a book."],
      ['día', 'day', 'Es un buen día.', "It's a good day."],
      ['noche', 'night', 'La noche es tranquila.', 'The night is quiet.'],
      ['ahora', 'now', 'Ahora no, gracias.', 'Not now, thanks.']
    ], phrases: [
      ['¿Qué haces hoy?', 'What are you doing today?'],
      ['Estoy cansado.', "I'm tired."],
      ['¡Hasta luego!', 'See you later!']
    ] }
  ],
  stories: [
    { title: 'Ana tiene hambre', en: 'Ana is hungry', lines: [
      ['Ana~Ana|tiene~has|hambre~hunger|.', 'Ana is hungry.'],
      ['Quiere~(she) wants|comer~to eat|pan~bread|y~and|fruta~fruit|.', 'She wants to eat bread and fruit.'],
      ['Su~her|madre~mother|bebe~drinks|café~coffee|.', 'Her mother drinks coffee.'],
      ['—¡Está~it is|delicioso~delicious|!|—dice~says|Ana~Ana|.', '"It\'s delicious!" says Ana.']
    ] },
    { title: 'En la estación', en: 'At the station', lines: [
      ['Luis~Luis|está~is|en~at|la~the|estación~station|.', 'Luis is at the station.'],
      ['Quiere~(he) wants|un~a|billete~ticket|de~of|tren~train|.', 'He wants a train ticket.'],
      ['—Un~a|billete~ticket|,|por favor~please|.|¿Cuánto~how much|cuesta~costs|?', '"A ticket, please. How much is it?"'],
      ['—Diez~ten|euros~euros|.|—Gracias~thank you|.', '"Ten euros." "Thank you."']
    ] },
    { title: 'Mi familia', en: 'My family', lines: [
      ['Me~myself|llamo~(I) call|Pedro~Pedro|.', 'My name is Pedro.'],
      ['Mi~my|familia~family|es~is|grande~big|.', 'My family is big.'],
      ['Tengo~I have|dos~two|hijos~sons|y~and|una~a|hija~daughter|.', 'I have two sons and a daughter.'],
      ['Hoy~today|comemos~we eat|arroz~rice|en~at|casa~home|.', 'Today we eat rice at home.'],
      ['Por la noche~at night|,|los~the|niños~children|duermen~sleep|.', 'At night, the children sleep.']
    ] }
  ]
});
