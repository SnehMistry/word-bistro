/* Hindi — Word Bistro data file. roman: true → simple, common romanisation (no special symbols).
   Word rows: [word, roman, english, example, exampleRoman, exampleEnglish]; Phrase rows: [phrase, roman, english] */
WordBistro.addLanguage({
  code: 'hi', name: 'Hindi', native: 'हिन्दी', speech: 'hi-IN', dir: 'ltr', roman: true,
  dish: 'thali', dishName: 'Thali', colors: ['#f2b632', '#e4572e'],
  blurb: 'A generous platter of little tastes. Devanagari reads left to right.',
  units: [
    { id: 'greetings', title: 'Greetings', words: [
      ['नमस्ते', 'namaste', 'hello', 'नमस्ते, राज जी!', 'Namaste, Raj ji!', 'Hello, Raj!'],
      ['अलविदा', 'alvida', 'goodbye', 'अलविदा, कल मिलते हैं।', 'Alvida, kal milte hain.', 'Goodbye, see you tomorrow.'],
      ['धन्यवाद', 'dhanyavaad', 'thank you', 'आपका बहुत धन्यवाद।', 'Aapka bahut dhanyavaad.', 'Thank you very much.'],
      ['कृपया', 'kripya', 'please', 'कृपया बैठिए।', 'Kripya baithiye.', 'Please sit down.'],
      ['हाँ', 'haan', 'yes', 'हाँ, ठीक है।', 'Haan, theek hai.', 'Yes, okay.'],
      ['नहीं', 'nahin', 'no / not', 'नहीं, धन्यवाद।', 'Nahin, dhanyavaad.', 'No, thank you.'],
      ['माफ़ कीजिए', 'maaf kijiye', 'sorry / excuse me', 'माफ़ कीजिए, शौचालय कहाँ है?', 'Maaf kijiye, shauchalay kahan hai?', 'Excuse me, where is the toilet?'],
      ['सुप्रभात', 'suprabhat', 'good morning', 'सुप्रभात, माँ!', 'Suprabhat, maa!', 'Good morning, Mum!'],
      ['शुभ रात्रि', 'shubh ratri', 'good night', 'शुभ रात्रि, पापा।', 'Shubh ratri, papa.', 'Good night, Dad.'],
      ['दोस्त', 'dost', 'friend', 'राज मेरा दोस्त है।', 'Raj mera dost hai.', 'Raj is my friend.']
    ], phrases: [
      ['आप कैसे हैं?', 'Aap kaise hain?', 'How are you?'],
      ['मैं ठीक हूँ, धन्यवाद।', 'Main theek hoon, dhanyavaad.', "I'm fine, thank you."],
      ['मेरा नाम राज है।', 'Mera naam Raj hai.', 'My name is Raj.'],
      ['आपसे मिलकर ख़ुशी हुई।', 'Aapse milkar khushi hui.', 'Nice to meet you.']
    ] },
    { id: 'numbers', title: 'Numbers', words: [
      ['एक', 'ek', 'one', 'एक चाय, कृपया।', 'Ek chai, kripya.', 'One tea, please.'],
      ['दो', 'do', 'two', 'दो कॉफ़ी, कृपया।', 'Do coffee, kripya.', 'Two coffees, please.'],
      ['तीन', 'teen', 'three', 'मेरे पास तीन किताबें हैं।', 'Mere paas teen kitaaben hain.', 'I have three books.'],
      ['चार', 'chaar', 'four', 'चार बजे हैं।', 'Chaar baje hain.', "It's four o'clock."],
      ['पाँच', 'paanch', 'five', 'पाँच रुपये।', 'Paanch rupaye.', 'Five rupees.'],
      ['छह', 'chhah', 'six', 'हम छह लोग हैं।', 'Hum chhah log hain.', 'There are six of us.'],
      ['सात', 'saat', 'seven', 'मैं सात बजे उठता हूँ।', 'Main saat baje uthta hoon.', 'I get up at seven.'],
      ['आठ', 'aath', 'eight', 'मैं आठ घंटे काम करता हूँ।', 'Main aath ghante kaam karta hoon.', 'I work eight hours.'],
      ['नौ', 'nau', 'nine', 'मेरा बेटा नौ साल का है।', 'Mera beta nau saal ka hai.', 'My son is nine years old.'],
      ['दस', 'das', 'ten', 'दस मिनट रुकिए।', 'Das minat rukiye.', 'Please wait ten minutes.']
    ], phrases: [
      ['यह कितने का है?', 'Yah kitne ka hai?', 'How much is this?'],
      ['दो लोगों के लिए टेबल, कृपया।', 'Do logon ke liye tebal, kripya.', 'A table for two, please.'],
      ['कितने बजे हैं?', 'Kitne baje hain?', 'What time is it?']
    ] },
    { id: 'food', title: 'Food & Drink', words: [
      ['पानी', 'paani', 'water', 'एक गिलास पानी, कृपया।', 'Ek gilaas paani, kripya.', 'A glass of water, please.'],
      ['रोटी', 'roti', 'bread (flatbread)', 'रोटी गरम है।', 'Roti garam hai.', 'The roti is hot.'],
      ['कॉफ़ी', 'kofi', 'coffee', 'मुझे कॉफ़ी पसंद है।', 'Mujhe kofi pasand hai.', 'I like coffee.'],
      ['चाय', 'chai', 'tea', 'चाय पीजिए।', 'Chai pijiye.', 'Please have some tea.'],
      ['चावल', 'chaaval', 'rice', 'चावल स्वादिष्ट है।', 'Chaaval svaadisht hai.', 'The rice is delicious.'],
      ['मांस', 'maans', 'meat', 'मैं मांस नहीं खाता।', 'Main maans nahin khaata.', "I don't eat meat."],
      ['मछली', 'machhli', 'fish', 'मछली ताज़ी है।', 'Machhli taazi hai.', 'The fish is fresh.'],
      ['फल', 'phal', 'fruit', 'मुझे फल पसंद हैं।', 'Mujhe phal pasand hain.', 'I like fruit.'],
      ['स्वादिष्ट', 'svaadisht', 'delicious', 'खाना बहुत स्वादिष्ट है!', 'Khaana bahut svaadisht hai!', 'The food is very delicious!'],
      ['खाना', 'khaana', 'food / to eat', 'चलो खाना खाते हैं।', 'Chalo khaana khaate hain.', "Let's eat."]
    ], phrases: [
      ['मुझे भूख लगी है।', 'Mujhe bhookh lagi hai.', "I'm hungry."],
      ['बिल दीजिए।', 'Bil dijiye.', 'The bill, please.'],
      ['मुझे पानी चाहिए।', 'Mujhe paani chahiye.', 'I need water.']
    ] },
    { id: 'travel', title: 'Travel', words: [
      ['ट्रेन', 'tren', 'train', 'ट्रेन आठ बजे जाती है।', 'Tren aath baje jaati hai.', 'The train leaves at eight.'],
      ['हवाई अड्डा', 'havaai adda', 'airport', 'मैं हवाई अड्डे जा रहा हूँ।', 'Main havaai adde ja raha hoon.', "I'm going to the airport."],
      ['होटल', 'hotal', 'hotel', 'होटल पास में है।', 'Hotal paas mein hai.', 'The hotel is nearby.'],
      ['टिकट', 'tikat', 'ticket', 'एक टिकट, कृपया।', 'Ek tikat, kripya.', 'One ticket, please.'],
      ['स्टेशन', 'steshan', 'station', 'स्टेशन कहाँ है?', 'Steshan kahan hai?', 'Where is the station?'],
      ['शौचालय', 'shauchalay', 'toilet', 'शौचालय कहाँ है?', 'Shauchalay kahan hai?', 'Where is the toilet?'],
      ['बाएँ', 'baayen', 'left', 'बाएँ मुड़िए।', 'Baayen mudiye.', 'Turn left.'],
      ['दाएँ', 'daayen', 'right', 'होटल दाएँ है।', 'Hotal daayen hai.', 'The hotel is on the right.'],
      ['कहाँ', 'kahan', 'where', 'आप कहाँ हैं?', 'Aap kahan hain?', 'Where are you?'],
      ['पासपोर्ट', 'paasport', 'passport', 'यह मेरा पासपोर्ट है।', 'Yah mera paasport hai.', 'This is my passport.']
    ], phrases: [
      ['मुझे समझ नहीं आया।', 'Mujhe samajh nahin aaya.', "I didn't understand."],
      ['क्या आप अंग्रेज़ी बोलते हैं?', 'Kya aap angrezi bolte hain?', 'Do you speak English?'],
      ['मुझे हवाई अड्डे जाना है।', 'Mujhe havaai adde jaana hai.', 'I need to go to the airport.']
    ] },
    { id: 'family', title: 'Family', words: [
      ['परिवार', 'parivaar', 'family', 'मेरा परिवार बड़ा है।', 'Mera parivaar bada hai.', 'My family is big.'],
      ['माँ', 'maa', 'mother', 'मेरी माँ अध्यापिका हैं।', 'Meri maa adhyaapika hain.', 'My mother is a teacher.'],
      ['पिता', 'pita', 'father', 'मेरे पिता बहुत काम करते हैं।', 'Mere pita bahut kaam karte hain.', 'My father works a lot.'],
      ['बेटा', 'beta', 'son', 'मेरा बेटा दस साल का है।', 'Mera beta das saal ka hai.', 'My son is ten years old.'],
      ['बेटी', 'beti', 'daughter', 'मेरी बेटी फल खाती है।', 'Meri beti phal khaati hai.', 'My daughter eats fruit.'],
      ['बच्चा', 'bachcha', 'child', 'बच्चा सो रहा है।', 'Bachcha so raha hai.', 'The child is sleeping.'],
      ['पति', 'pati', 'husband', 'मेरे पति अच्छे हैं।', 'Mere pati achchhe hain.', 'My husband is nice.'],
      ['पत्नी', 'patni', 'wife', 'मेरी पत्नी आज काम करती है।', 'Meri patni aaj kaam karti hai.', 'My wife works today.'],
      ['घर', 'ghar', 'house / home', 'मैं घर पर हूँ।', 'Main ghar par hoon.', "I'm at home."],
      ['नाम', 'naam', 'name', 'आपका नाम क्या है?', 'Aapka naam kya hai?', 'What is your name?']
    ], phrases: [
      ['यह मेरी माँ हैं।', 'Yah meri maa hain.', 'This is my mother.'],
      ['क्या आपके बच्चे हैं?', 'Kya aapke bachche hain?', 'Do you have children?'],
      ['मेरे दो बच्चे हैं।', 'Mere do bachche hain.', 'I have two children.']
    ] },
    { id: 'daily', title: 'Daily Life', words: [
      ['आज', 'aaj', 'today', 'आज मैं काम करता हूँ।', 'Aaj main kaam karta hoon.', 'Today I work.'],
      ['कल', 'kal', 'tomorrow / yesterday', 'कल मिलते हैं।', 'Kal milte hain.', 'See you tomorrow.'],
      ['सुबह', 'subah', 'morning', 'मैं सुबह चाय पीता हूँ।', 'Main subah chai peeta hoon.', 'I drink tea in the morning.'],
      ['काम', 'kaam', 'work', 'मुझे काम पसंद है।', 'Mujhe kaam pasand hai.', 'I like work.'],
      ['सोना', 'sona', 'to sleep', 'मैं दस बजे सोता हूँ।', 'Main das baje sota hoon.', 'I sleep at ten.'],
      ['पीना', 'peena', 'to drink', 'मैं पानी पीता हूँ।', 'Main paani peeta hoon.', 'I drink water.'],
      ['किताब', 'kitaab', 'book', 'मैं किताब पढ़ता हूँ।', 'Main kitaab padhta hoon.', 'I read a book.'],
      ['दिन', 'din', 'day', 'आज अच्छा दिन है।', 'Aaj achchha din hai.', 'Today is a good day.'],
      ['रात', 'raat', 'night', 'रात शांत है।', 'Raat shaant hai.', 'The night is quiet.'],
      ['अभी', 'abhi', 'now / right now', 'मैं अभी व्यस्त हूँ।', 'Main abhi vyast hoon.', "I'm busy right now."]
    ], phrases: [
      ['आज आप क्या कर रहे हैं?', 'Aaj aap kya kar rahe hain?', 'What are you doing today?'],
      ['मैं थक गया हूँ।', 'Main thak gaya hoon.', "I'm tired."],
      ['फिर मिलेंगे!', 'Phir milenge!', 'See you again!']
    ] }
  ],
  stories: [
    { title: 'राज को भूख लगी है', en: 'Raj is hungry', lines: [
      ['राज~Raj|को~to|भूख~hunger|लगी है~is felt|।', 'Raj ko bhookh lagi hai.', 'Raj is hungry.'],
      ['वह~he|रोटी~roti|और~and|फल~fruit|खाता है~eats|।', 'Vah roti aur phal khaata hai.', 'He eats roti and fruit.'],
      ['उसकी~his|माँ~mother|चाय~tea|पीती हैं~drinks|।', 'Uski maa chai peeti hain.', 'His mother drinks tea.'],
      ['राज~Raj|कहता है~says|,|“|बहुत~very|स्वादिष्ट~delicious|!|”', 'Raj kehta hai, “Bahut svaadisht!”', 'Raj says, "Very delicious!"']
    ] },
    { title: 'स्टेशन पर', en: 'At the station', lines: [
      ['प्रिया~Priya|स्टेशन~station|पर~at|है~is|।', 'Priya steshan par hai.', 'Priya is at the station.'],
      ['वह~she|ट्रेन~train|का~of|टिकट~ticket|ख़रीदती है~buys|।', 'Vah tren ka tikat kharidti hai.', 'She buys a train ticket.'],
      ['“|यह~this|कितने का~how much|है~is|?|”', '“Yah kitne ka hai?”', '"How much is this?"'],
      ['“|दस~ten|रुपये~rupees|।|”|“|धन्यवाद~thank you|!|”', '“Das rupaye.” “Dhanyavaad!”', '"Ten rupees." "Thank you!"']
    ] },
    { title: 'मेरा परिवार', en: 'My family', lines: [
      ['मेरा~my|नाम~name|राज~Raj|है~is|।', 'Mera naam Raj hai.', 'My name is Raj.'],
      ['मेरा~my|परिवार~family|बड़ा~big|है~is|।', 'Mera parivaar bada hai.', 'My family is big.'],
      ['मेरे~my|दो~two|बेटे~sons|और~and|एक~one|बेटी~daughter|हैं~are|।', 'Mere do bete aur ek beti hain.', 'I have two sons and a daughter.'],
      ['आज~today|हम~we|घर~home|पर~at|चावल~rice|खाते हैं~eat|।', 'Aaj hum ghar par chaaval khaate hain.', 'Today we eat rice at home.'],
      ['रात~night|को~at|बच्चे~children|सोते हैं~sleep|।', 'Raat ko bachche sote hain.', 'At night, the children sleep.']
    ] }
  ],
  script: {
    title: 'Devanagari guide',
    intro: [
      'Hindi is written in <b>Devanagari</b>, left to right. Letters hang from a line across the top called the <i>shirorekha</i>.',
      'Every consonant already contains a short "a" sound: क is <i>ka</i>. To change the vowel, you add a small mark called a <b>matra</b>: का <i>kaa</i>, कि <i>ki</i>. Tap any letter to hear it.'
    ],
    sections: [
      { title: 'Vowels (स्वर)', items: [['अ', 'a'], ['आ', 'aa'], ['इ', 'i'], ['ई', 'ee'], ['उ', 'u'], ['ऊ', 'oo'], ['ए', 'e'], ['ऐ', 'ai'], ['ओ', 'o'], ['औ', 'au']] },
      { title: 'Consonants (व्यंजन)', note: 'They are grouped by where your mouth makes them. Letters with "h" are breathy: ख kha has a puff of air after k. Dotted ट ṭ and ड ḍ are made with the tongue curled back.',
        items: [['क', 'ka'], ['ख', 'kha'], ['ग', 'ga'], ['घ', 'gha'], null,
          ['च', 'cha'], ['छ', 'chha'], ['ज', 'ja'], ['झ', 'jha'], null,
          ['ट', 'ṭa'], ['ठ', 'ṭha'], ['ड', 'ḍa'], ['ढ', 'ḍha'], ['ण', 'ṇa'],
          ['त', 'ta'], ['थ', 'tha'], ['द', 'da'], ['ध', 'dha'], ['न', 'na'],
          ['प', 'pa'], ['फ', 'pha'], ['ब', 'ba'], ['भ', 'bha'], ['म', 'ma'],
          ['य', 'ya'], ['र', 'ra'], ['ल', 'la'], ['व', 'va'], null,
          ['श', 'sha'], ['ष', 'sha'], ['स', 'sa'], ['ह', 'ha'], null] },
      { title: 'Vowel marks (मात्रा) on क', items: [['का', 'kaa'], ['कि', 'ki'], ['की', 'kee'], ['कु', 'ku'], ['कू', 'koo'], ['के', 'ke'], ['कै', 'kai'], ['को', 'ko'], ['कौ', 'kau'], ['कं', 'kan']] }
    ]
  }
});
