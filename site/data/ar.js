/* Arabic (Modern Standard Arabic) — Word Bistro data file. Right-to-left (dir: 'rtl').
   roman: true → simple transliteration (ʿ = the ʿayn sound). Where the form changes,
   we use the form for speaking to a man and say so in the English.
   Word rows: [word, roman, english, example, exampleRoman, exampleEnglish]; Phrase rows: [phrase, roman, english] */
WordBistro.addLanguage({
  code: 'ar', name: 'Arabic', native: 'العربية', speech: 'ar-SA', dir: 'rtl', roman: true,
  dish: 'mezze', dishName: 'Mezze platter', colors: ['#c4a160', '#2f6f6a'],
  blurb: 'Hummus, falafel and olives to share. Arabic reads right to left.',
  units: [
    { id: 'greetings', title: 'Greetings', words: [
      ['مرحبا', 'marḥaban', 'hello', 'مرحبا يا سارة!', 'Marḥaban yā Sāra!', 'Hello, Sara!'],
      ['مع السلامة', 'maʿa as-salāma', 'goodbye', 'مع السلامة، أراك غدا.', 'Maʿa as-salāma, arāka ghadan.', 'Goodbye, see you tomorrow.'],
      ['شكرا', 'shukran', 'thank you / thanks', 'شكرا جزيلا.', 'Shukran jazīlan.', 'Thank you very much.'],
      ['من فضلك', 'min faḍlak', 'please (to a man)', 'قهوة من فضلك.', 'Qahwa min faḍlak.', 'A coffee, please.'],
      ['نعم', 'naʿam', 'yes', 'نعم، شكرا.', 'Naʿam, shukran.', 'Yes, thank you.'],
      ['لا', 'lā', 'no', 'لا، شكرا.', 'Lā, shukran.', 'No, thank you.'],
      ['آسف', 'āsif', 'sorry (said by a man)', 'آسف، أنا متأخر.', 'Āsif, anā mutaʾakhkhir.', "Sorry, I'm late."],
      ['صباح الخير', 'ṣabāḥ al-khayr', 'good morning', 'صباح الخير يا أمي!', 'Ṣabāḥ al-khayr yā ummī!', 'Good morning, Mum!'],
      ['تصبح على خير', 'tuṣbiḥ ʿalā khayr', 'good night (to a man)', 'تصبح على خير يا أبي.', 'Tuṣbiḥ ʿalā khayr yā abī.', 'Good night, Dad.'],
      ['صديق', 'ṣadīq', 'friend', 'أحمد صديقي.', 'Aḥmad ṣadīqī.', 'Ahmed is my friend.']
    ], phrases: [
      ['كيف حالك؟', 'Kayfa ḥāluk?', 'How are you?'],
      ['أنا بخير، شكرا.', 'Anā bikhayr, shukran.', "I'm fine, thanks."],
      ['اسمي سارة.', 'Ismī Sāra.', 'My name is Sara.'],
      ['تشرفنا.', 'Tasharrafnā.', 'Nice to meet you.']
    ] },
    { id: 'numbers', title: 'Numbers', words: [
      ['واحد', 'wāḥid', 'one', 'واحد، اثنان، ثلاثة!', 'Wāḥid, ithnān, thalātha!', 'One, two, three!'],
      ['اثنان', 'ithnān', 'two', 'عندي اثنان.', 'ʿIndī ithnān.', 'I have two.'],
      ['ثلاثة', 'thalātha', 'three', 'عندي ثلاثة كتب.', 'ʿIndī thalāthat kutub.', 'I have three books.'],
      ['أربعة', 'arbaʿa', 'four', 'سأبقى أربعة أيام.', 'Sa-abqā arbaʿat ayyām.', "I'll stay four days."],
      ['خمسة', 'khamsa', 'five', 'خمسة ريالات.', 'Khamsat riyālāt.', 'Five riyals.'],
      ['ستة', 'sitta', 'six', 'نحن ستة.', 'Naḥnu sitta.', 'There are six of us.'],
      ['سبعة', 'sabʿa', 'seven', 'في الأسبوع سبعة أيام.', 'Fī al-usbūʿ sabʿat ayyām.', 'There are seven days in a week.'],
      ['ثمانية', 'thamāniya', 'eight', 'عندي ثمانية أقلام.', 'ʿIndī thamāniyat aqlām.', 'I have eight pens.'],
      ['تسعة', 'tisʿa', 'nine', 'بقيت تسعة أيام.', 'Baqaytu tisʿat ayyām.', 'I stayed nine days.'],
      ['عشرة', 'ʿashara', 'ten', 'الثمن عشرة ريالات.', 'Ath-thaman ʿasharat riyālāt.', 'The price is ten riyals.']
    ], phrases: [
      ['بكم هذا؟', 'Bikam hādhā?', 'How much is this?'],
      ['طاولة لشخصين من فضلك.', 'Ṭāwila li-shakhṣayn min faḍlak.', 'A table for two, please.'],
      ['كم الساعة؟', 'Kam as-sāʿa?', 'What time is it?']
    ] },
    { id: 'food', title: 'Food & Drink', words: [
      ['ماء', 'māʾ', 'water', 'كوب ماء من فضلك.', 'Kūb māʾ min faḍlak.', 'A glass of water, please.'],
      ['خبز', 'khubz', 'bread', 'الخبز طازج.', 'Al-khubz ṭāzaj.', 'The bread is fresh.'],
      ['قهوة', 'qahwa', 'coffee', 'أحب القهوة.', 'Uḥibbu al-qahwa.', 'I like coffee.'],
      ['شاي', 'shāy', 'tea', 'شاي من فضلك.', 'Shāy min faḍlak.', 'Tea, please.'],
      ['أرز', 'aruzz', 'rice', 'الأرز لذيذ.', 'Al-aruzz ladhīdh.', 'The rice is delicious.'],
      ['لحم', 'laḥm', 'meat', 'لا آكل اللحم.', 'Lā ākulu al-laḥm.', "I don't eat meat."],
      ['سمك', 'samak', 'fish', 'السمك طازج.', 'As-samak ṭāzaj.', 'The fish is fresh.'],
      ['فاكهة', 'fākiha', 'fruit', 'أحب الفاكهة.', 'Uḥibbu al-fākiha.', 'I like fruit.'],
      ['لذيذ', 'ladhīdh', 'delicious', 'الطعام لذيذ جدا!', 'Aṭ-ṭaʿām ladhīdh jiddan!', 'The food is very delicious!'],
      ['طعام', 'ṭaʿām', 'food', 'الطعام جاهز.', 'Aṭ-ṭaʿām jāhiz.', 'The food is ready.']
    ], phrases: [
      ['أنا جائع.', 'Anā jāʾiʿ.', "I'm hungry (said by a man)."],
      ['الحساب من فضلك.', 'Al-ḥisāb min faḍlak.', 'The bill, please.'],
      ['أريد ماء من فضلك.', 'Urīdu māʾ min faḍlak.', 'I want water, please.']
    ] },
    { id: 'travel', title: 'Travel', words: [
      ['قطار', 'qiṭār', 'train', 'القطار يغادر الساعة الثامنة.', 'Al-qiṭār yughādir as-sāʿa ath-thāmina.', 'The train leaves at eight.'],
      ['مطار', 'maṭār', 'airport', 'أنا ذاهب إلى المطار.', 'Anā dhāhib ilā al-maṭār.', "I'm going to the airport."],
      ['فندق', 'funduq', 'hotel', 'الفندق قريب.', 'Al-funduq qarīb.', 'The hotel is nearby.'],
      ['تذكرة', 'tadhkara', 'ticket', 'تذكرة واحدة من فضلك.', 'Tadhkara wāḥida min faḍlak.', 'One ticket, please.'],
      ['محطة', 'maḥaṭṭa', 'station', 'أين المحطة؟', 'Ayna al-maḥaṭṭa?', 'Where is the station?'],
      ['حمام', 'ḥammām', 'bathroom / toilet', 'أين الحمام؟', 'Ayna al-ḥammām?', 'Where is the bathroom?'],
      ['يسار', 'yasār', 'left', 'اذهب إلى اليسار.', 'Idhhab ilā al-yasār.', 'Go left.'],
      ['يمين', 'yamīn', 'right', 'الفندق على اليمين.', 'Al-funduq ʿalā al-yamīn.', 'The hotel is on the right.'],
      ['أين', 'ayna', 'where', 'أين أنت؟', 'Ayna anta?', 'Where are you?'],
      ['جواز سفر', 'jawāz safar', 'passport', 'هذا جواز سفري.', 'Hādhā jawāz safarī.', 'This is my passport.']
    ], phrases: [
      ['لا أفهم.', 'Lā afham.', "I don't understand."],
      ['هل تتكلم الإنجليزية؟', 'Hal tatakallam al-injlīziyya?', 'Do you speak English?'],
      ['أريد أن أذهب إلى المطار.', 'Urīdu an adhhaba ilā al-maṭār.', 'I want to go to the airport.']
    ] },
    { id: 'family', title: 'Family', words: [
      ['عائلة', 'ʿāʾila', 'family', 'عائلتي كبيرة.', 'ʿĀʾilatī kabīra.', 'My family is big.'],
      ['أم', 'umm', 'mother', 'أمي معلمة.', 'Ummī muʿallima.', 'My mother is a teacher.'],
      ['أب', 'ab', 'father', 'أبي يعمل كثيرا.', 'Abī yaʿmalu kathīran.', 'My father works a lot.'],
      ['ابن', 'ibn', 'son', 'ابني عمره عشر سنوات.', 'Ibnī ʿumruhu ʿashr sanawāt.', 'My son is ten years old.'],
      ['ابنة', 'ibna', 'daughter', 'ابنتي تأكل الفاكهة.', 'Ibnatī taʾkulu al-fākiha.', 'My daughter eats fruit.'],
      ['طفل', 'ṭifl', 'child', 'الطفل نائم.', 'Aṭ-ṭifl nāʾim.', 'The child is asleep.'],
      ['زوج', 'zawj', 'husband', 'زوجي لطيف.', 'Zawjī laṭīf.', 'My husband is kind.'],
      ['زوجة', 'zawja', 'wife', 'زوجتي تعمل اليوم.', 'Zawjatī taʿmalu al-yawm.', 'My wife works today.'],
      ['بيت', 'bayt', 'house / home', 'أنا في البيت.', 'Anā fī al-bayt.', "I'm at home."],
      ['اسم', 'ism', 'name', 'ما اسمك؟', 'Mā ismuk?', "What's your name?"]
    ], phrases: [
      ['هذه أمي.', 'Hādhihi ummī.', 'This is my mother.'],
      ['هل عندك أطفال؟', 'Hal ʿindak aṭfāl?', 'Do you have children?'],
      ['عندي طفلان.', 'ʿIndī ṭiflān.', 'I have two children.']
    ] },
    { id: 'daily', title: 'Daily Life', words: [
      ['اليوم', 'al-yawm', 'today', 'أعمل اليوم.', 'Aʿmalu al-yawm.', "I'm working today."],
      ['غدا', 'ghadan', 'tomorrow', 'أراك غدا.', 'Arāka ghadan.', 'See you tomorrow.'],
      ['أمس', 'ams', 'yesterday', 'أكلت السمك أمس.', 'Akaltu as-samak ams.', 'I ate fish yesterday.'],
      ['عمل', 'ʿamal', 'work', 'أحب عملي.', 'Uḥibbu ʿamalī.', 'I love my work.'],
      ['نوم', 'nawm', 'sleep', 'أريد النوم.', 'Urīdu an-nawm.', 'I want to sleep.'],
      ['أشرب', 'ashrab', 'I drink', 'أشرب الماء.', 'Ashrabu al-māʾ.', 'I drink water.'],
      ['كتاب', 'kitāb', 'book', 'أقرأ كتابا.', 'Aqraʾu kitāban.', "I'm reading a book."],
      ['يوم', 'yawm', 'day', 'يوم سعيد!', 'Yawm saʿīd!', 'Have a nice day!'],
      ['ليل', 'layl', 'night', 'الليل هادئ.', 'Al-layl hādiʾ.', 'The night is quiet.'],
      ['الآن', 'al-ān', 'now', 'أنا مشغول الآن.', 'Anā mashghūl al-ān.', "I'm busy now."]
    ], phrases: [
      ['ماذا تفعل اليوم؟', 'Mādhā tafʿal al-yawm?', 'What are you doing today?'],
      ['أنا متعب.', 'Anā mutʿab.', "I'm tired (said by a man)."],
      ['إلى اللقاء!', 'Ilā al-liqāʾ!', 'See you later!']
    ] }
  ],
  stories: [
    { title: 'سارة جائعة', en: 'Sara is hungry', lines: [
      ['سارة~Sara|جائعة~hungry|.', 'Sāra jāʾiʿa.', 'Sara is hungry.'],
      ['تأكل~she eats|خبزا~bread|وفاكهة~and fruit|.', 'Taʾkulu khubzan wa-fākiha.', 'She eats bread and fruit.'],
      ['أمها~her mother|تشرب~drinks|القهوة~the coffee|.', 'Ummuhā tashrabu al-qahwa.', 'Her mother drinks coffee.'],
      ['تقول~says|سارة~Sara|:|«|لذيذ~delicious|جدا~very|!|»', 'Taqūlu Sāra: «Ladhīdh jiddan!»', 'Sara says: "Very delicious!"']
    ] },
    { title: 'في المحطة', en: 'At the station', lines: [
      ['أحمد~Ahmed|في~in|المحطة~the station|.', 'Aḥmad fī al-maḥaṭṭa.', 'Ahmed is at the station.'],
      ['يريد~he wants|تذكرة~ticket|قطار~train|.', 'Yurīdu tadhkarat qiṭār.', 'He wants a train ticket.'],
      ['«|بكم~how much|هذه~this|؟|»', '«Bikam hādhihi?»', '"How much is this?"'],
      ['«|عشرة~ten|ريالات~riyals|.|»|«|شكرا~thank you|!|»', '«ʿAsharat riyālāt.» «Shukran!»', '"Ten riyals." "Thank you!"']
    ] },
    { title: 'عائلتي', en: 'My family', lines: [
      ['اسمي~my name|أحمد~Ahmed|.', 'Ismī Aḥmad.', 'My name is Ahmed.'],
      ['عائلتي~my family|كبيرة~big|.', 'ʿĀʾilatī kabīra.', 'My family is big.'],
      ['عندي~I have|ابنان~two sons|وابنة~and a daughter|.', 'ʿIndī ibnān wa-ibna.', 'I have two sons and a daughter.'],
      ['اليوم~today|نأكل~we eat|الأرز~the rice|في~in|البيت~the house|.', 'Al-yawm naʾkulu al-aruzz fī al-bayt.', 'Today we eat rice at home.'],
      ['في الليل~at night|ينام~sleep|الأطفال~the children|.', 'Fī al-layl yanāmu al-aṭfāl.', 'At night, the children sleep.']
    ] }
  ],
  script: {
    title: 'Arabic alphabet guide',
    intro: [
      'Arabic is written <b>right to left</b> with 28 letters. Most letters join to the next one, so each letter has slightly different shapes at the start, middle and end of a word.',
      'Short vowels are usually <i>not written</i>. You learn them with the word, and the romanisation in our courses shows them. Tap a letter to hear it.'
    ],
    sections: [
      { title: 'The 28 letters', note: 'Shown in alphabetical order, reading right to left. Letters with dots under the romanisation (ḥ, ṣ, ḍ, ṭ, ẓ) are "heavy" sounds made deeper in the throat. ʿ is ʿayn, a tight sound from the throat.',
        items: [['ا', 'alif · ā'], ['ب', 'bāʾ · b'], ['ت', 'tāʾ · t'], ['ث', 'thāʾ · th'], ['ج', 'jīm · j'], ['ح', 'ḥāʾ · ḥ'], ['خ', 'khāʾ · kh'], ['د', 'dāl · d'], ['ذ', 'dhāl · dh'], ['ر', 'rāʾ · r'], ['ز', 'zāy · z'], ['س', 'sīn · s'], ['ش', 'shīn · sh'], ['ص', 'ṣād · ṣ'], ['ض', 'ḍād · ḍ'], ['ط', 'ṭāʾ · ṭ'], ['ظ', 'ẓāʾ · ẓ'], ['ع', 'ʿayn · ʿ'], ['غ', 'ghayn · gh'], ['ف', 'fāʾ · f'], ['ق', 'qāf · q'], ['ك', 'kāf · k'], ['ل', 'lām · l'], ['م', 'mīm · m'], ['ن', 'nūn · n'], ['ه', 'hāʾ · h'], ['و', 'wāw · w / ū'], ['ي', 'yāʾ · y / ī']] },
      { title: 'Short vowel marks', note: 'These small marks appear in children’s books and the Quran, and help beginners.',
        items: [['بَ', 'ba (fatḥa)'], ['بِ', 'bi (kasra)'], ['بُ', 'bu (ḍamma)'], ['بْ', 'b (sukūn: no vowel)']] },
      { title: 'Letters joining together', wide: true, items: [
        ['بـ ـبـ ـب', 'bāʾ at the start, middle and end of a word', 'ب'],
        ['كتاب', 'k + t + ā + b = kitāb (book). Read it right to left!'],
        ['سلام', 's + l + ā + m = salām (peace)'],
        ['شكرا', 'sh + k + r + ā = shukran (thank you)']
      ] }
    ]
  }
});
