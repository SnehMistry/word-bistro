/* Japanese — Word Bistro data file. roman: true → rows include Hepburn romanisation.
   Word rows: [word, romaji, english, example, exampleRomaji, exampleEnglish]
   Phrase rows: [phrase, romaji, english]. Japanese has no spaces, so "/" marks word-tile breaks (hidden on screen). */
(function () {
  function kana(s) { return s.split(' ').map(function (x) { return x === '-' ? null : [x.charAt(0), x.slice(1)]; }); }
  WordBistro.addLanguage({
    code: 'ja', name: 'Japanese', native: '日本語', speech: 'ja-JP', dir: 'ltr', roman: true, noSpaces: true,
    dish: 'sushi', dishName: 'Sushi', colors: ['#e4572e', '#1f2a44'],
    blurb: 'Neat, precise and beautiful. Learn kana first, one bite at a time.',
    units: [
      { id: 'greetings', title: 'Greetings', words: [
        ['こんにちは', 'konnichiwa', 'hello', 'こんにちは、田中さん。', 'Konnichiwa, Tanaka-san.', 'Hello, Mr/Ms Tanaka.'],
        ['さようなら', 'sayōnara', 'goodbye', 'さようなら、また明日。', 'Sayōnara, mata ashita.', 'Goodbye, see you tomorrow.'],
        ['ありがとう', 'arigatō', 'thank you / thanks', 'どうもありがとう。', 'Dōmo arigatō.', 'Thank you very much.'],
        ['お願いします', 'onegai shimasu', 'please', 'コーヒーをお願いします。', 'Kōhī o onegai shimasu.', 'A coffee, please.'],
        ['はい', 'hai', 'yes', 'はい、そうです。', 'Hai, sō desu.', "Yes, that's right."],
        ['いいえ', 'iie', 'no', 'いいえ、けっこうです。', 'Iie, kekkō desu.', "No, thank you."],
        ['すみません', 'sumimasen', 'excuse me / sorry', 'すみません、トイレはどこですか。', 'Sumimasen, toire wa doko desu ka.', 'Excuse me, where is the toilet?'],
        ['おはようございます', 'ohayō gozaimasu', 'good morning', '先生、おはようございます。', 'Sensei, ohayō gozaimasu.', 'Good morning, teacher.'],
        ['おやすみなさい', 'oyasumi nasai', 'good night', 'お母さん、おやすみなさい。', 'Okāsan, oyasumi nasai.', 'Good night, Mum.'],
        ['友達', 'tomodachi', 'friend', '田中さんは友達です。', 'Tanaka-san wa tomodachi desu.', 'Mr/Ms Tanaka is a friend.']
      ], phrases: [
        ['お元気/ですか？', 'O-genki desu ka?', 'How are you?'],
        ['元気/です、/ありがとう。', 'Genki desu, arigatō.', "I'm fine, thanks."],
        ['私は/アンナ/です。', 'Watashi wa Anna desu.', "I'm Anna."],
        ['はじめ/まして。', 'Hajimemashite.', 'Nice to meet you.']
      ] },
      { id: 'numbers', title: 'Numbers', words: [
        ['一', 'ichi', 'one', '一、二、三！', 'Ichi, ni, san!', 'One, two, three!'],
        ['二', 'ni', 'two', '二時です。', 'Ni-ji desu.', "It's two o'clock."],
        ['三', 'san', 'three', '三人です。', 'San-nin desu.', 'There are three of us.'],
        ['四', 'yon / shi', 'four', '四百円です。', 'Yonhyaku en desu.', "It's 400 yen."],
        ['五', 'go', 'five', '五百円です。', 'Gohyaku en desu.', "It's 500 yen."],
        ['六', 'roku', 'six', '六時に起きます。', 'Roku-ji ni okimasu.', 'I get up at six.'],
        ['七', 'nana / shichi', 'seven', '七時です。', 'Shichi-ji desu.', "It's seven o'clock."],
        ['八', 'hachi', 'eight', '八時間働きます。', 'Hachi-jikan hatarakimasu.', 'I work eight hours.'],
        ['九', 'kyū / ku', 'nine', '息子は九歳です。', 'Musuko wa kyū-sai desu.', 'My son is nine years old.'],
        ['十', 'jū', 'ten', '十分待ってください。', 'Juppun matte kudasai.', 'Please wait ten minutes.']
      ], phrases: [
        ['いくら/ですか？', 'Ikura desu ka?', 'How much is it?'],
        ['二人/です。', 'Futari desu.', 'There are two of us.'],
        ['今/何時/ですか？', 'Ima nan-ji desu ka?', 'What time is it now?']
      ] },
      { id: 'food', title: 'Food & Drink', words: [
        ['水', 'mizu', 'water', '水をください。', 'Mizu o kudasai.', 'Water, please.'],
        ['パン', 'pan', 'bread', 'パンを食べます。', 'Pan o tabemasu.', 'I eat bread.'],
        ['コーヒー', 'kōhī', 'coffee', 'コーヒーが好きです。', 'Kōhī ga suki desu.', 'I like coffee.'],
        ['お茶', 'ocha', 'tea (green tea)', 'お茶をください。', 'Ocha o kudasai.', 'Tea, please.'],
        ['ご飯', 'gohan', 'rice / meal', 'ご飯を食べます。', 'Gohan o tabemasu.', 'I eat rice.'],
        ['肉', 'niku', 'meat', '肉は食べません。', 'Niku wa tabemasen.', "I don't eat meat."],
        ['魚', 'sakana', 'fish', '魚が好きです。', 'Sakana ga suki desu.', 'I like fish.'],
        ['果物', 'kudamono', 'fruit', '果物を買います。', 'Kudamono o kaimasu.', 'I buy fruit.'],
        ['おいしい', 'oishii', 'delicious / tasty', 'とてもおいしいです。', 'Totemo oishii desu.', "It's very delicious."],
        ['食べる', 'taberu', 'to eat', '一緒に食べましょう。', 'Issho ni tabemashō.', "Let's eat together."]
      ], phrases: [
        ['お腹が/すきました。', 'Onaka ga sukimashita.', "I'm hungry."],
        ['お会計/お願いします。', 'O-kaikei onegai shimasu.', 'The bill, please.'],
        ['いただき/ます。', 'Itadakimasu.', "Let's eat! (said before a meal)"]
      ] },
      { id: 'travel', title: 'Travel', words: [
        ['電車', 'densha', 'train', '電車で行きます。', 'Densha de ikimasu.', 'I go by train.'],
        ['空港', 'kūkō', 'airport', '空港へ行きます。', 'Kūkō e ikimasu.', "I'm going to the airport."],
        ['ホテル', 'hoteru', 'hotel', 'ホテルは近いです。', 'Hoteru wa chikai desu.', 'The hotel is close.'],
        ['切符', 'kippu', 'ticket', '切符を買います。', 'Kippu o kaimasu.', 'I buy a ticket.'],
        ['駅', 'eki', 'station', '駅はどこですか。', 'Eki wa doko desu ka.', 'Where is the station?'],
        ['トイレ', 'toire', 'toilet', 'トイレはどこですか。', 'Toire wa doko desu ka.', 'Where is the toilet?'],
        ['左', 'hidari', 'left', '左に曲がってください。', 'Hidari ni magatte kudasai.', 'Please turn left.'],
        ['右', 'migi', 'right', 'ホテルは右です。', 'Hoteru wa migi desu.', 'The hotel is on the right.'],
        ['どこ', 'doko', 'where', 'どこですか。', 'Doko desu ka.', 'Where is it?'],
        ['パスポート', 'pasupōto', 'passport', 'パスポートはここです。', 'Pasupōto wa koko desu.', 'The passport is here.']
      ], phrases: [
        ['わかり/ません。', 'Wakarimasen.', "I don't understand."],
        ['英語を/話せ/ますか？', 'Eigo o hanasemasu ka?', 'Can you speak English?'],
        ['空港へ/行きたい/です。', 'Kūkō e ikitai desu.', 'I want to go to the airport.']
      ] },
      { id: 'family', title: 'Family', words: [
        ['家族', 'kazoku', 'family', '私の家族は四人です。', 'Watashi no kazoku wa yonin desu.', 'There are four people in my family.'],
        ['母', 'haha', 'mother (my own)', '母は先生です。', 'Haha wa sensei desu.', 'My mother is a teacher.'],
        ['父', 'chichi', 'father (my own)', '父はよく働きます。', 'Chichi wa yoku hatarakimasu.', 'My father works a lot.'],
        ['息子', 'musuko', 'son', '息子は十歳です。', 'Musuko wa jussai desu.', 'My son is ten years old.'],
        ['娘', 'musume', 'daughter', '娘は果物を食べます。', 'Musume wa kudamono o tabemasu.', 'My daughter eats fruit.'],
        ['子供', 'kodomo', 'child', '子供が寝ています。', 'Kodomo ga nete imasu.', 'The child is sleeping.'],
        ['夫', 'otto', 'husband (my own)', '夫は優しいです。', 'Otto wa yasashii desu.', 'My husband is kind.'],
        ['妻', 'tsuma', 'wife (my own)', '妻は今日働きます。', 'Tsuma wa kyō hatarakimasu.', 'My wife works today.'],
        ['家', 'ie', 'house / home', '家にいます。', 'Ie ni imasu.', "I'm at home."],
        ['名前', 'namae', 'name', 'お名前は？', 'O-namae wa?', "What's your name?"]
      ], phrases: [
        ['こちらは/母/です。', 'Kochira wa haha desu.', 'This is my mother.'],
        ['お子さんは/いますか？', 'Okosan wa imasu ka?', 'Do you have children?'],
        ['子供が/二人/います。', 'Kodomo ga futari imasu.', 'I have two children.']
      ] },
      { id: 'daily', title: 'Daily Life', words: [
        ['今日', 'kyō', 'today', '今日は働きます。', 'Kyō wa hatarakimasu.', "I'm working today."],
        ['明日', 'ashita', 'tomorrow', 'また明日。', 'Mata ashita.', 'See you tomorrow.'],
        ['昨日', 'kinō', 'yesterday', '昨日、魚を食べました。', 'Kinō, sakana o tabemashita.', 'Yesterday I ate fish.'],
        ['働く', 'hataraku', 'to work', '毎日働きます。', 'Mainichi hatarakimasu.', 'I work every day.'],
        ['寝る', 'neru', 'to sleep', '十時に寝ます。', 'Jū-ji ni nemasu.', 'I go to bed at ten.'],
        ['飲む', 'nomu', 'to drink', '水を飲みます。', 'Mizu o nomimasu.', 'I drink water.'],
        ['本', 'hon', 'book', '本を読みます。', 'Hon o yomimasu.', 'I read a book.'],
        ['日', 'hi', 'day', 'いい日ですね。', 'Ii hi desu ne.', "It's a nice day, isn't it?"],
        ['夜', 'yoru', 'night', '夜は静かです。', 'Yoru wa shizuka desu.', 'The night is quiet.'],
        ['今', 'ima', 'now', '今、忙しいです。', 'Ima, isogashii desu.', "I'm busy now."]
      ], phrases: [
        ['今日は/何を/しますか？', 'Kyō wa nani o shimasu ka?', 'What are you doing today?'],
        ['疲れ/ました。', 'Tsukaremashita.', "I'm tired."],
        ['また/後で！', 'Mata ato de!', 'See you later!']
      ] }
    ],
    stories: [
      { title: 'ハナのごはん', en: "Hana's meal", lines: [
        ['ハナ~Hana|は~(topic)|お腹が~stomach|すきました~got empty|。', 'Hana wa onaka ga sukimashita.', 'Hana is hungry.'],
        ['パン~bread|と~and|果物~fruit|を~(object)|食べます~eats|。', 'Pan to kudamono o tabemasu.', 'She eats bread and fruit.'],
        ['母~mother|は~(topic)|コーヒー~coffee|を~(object)|飲みます~drinks|。', 'Haha wa kōhī o nomimasu.', 'Her mother drinks coffee.'],
        ['「|おいしい~delicious|！|」|と~(quote)|ハナ~Hana|は~(topic)|言いました~said|。', '"Oishii!" to Hana wa iimashita.', '"Delicious!" said Hana.']
      ] },
      { title: '駅で', en: 'At the station', lines: [
        ['ケン~Ken|は~(topic)|駅~station|に~at|います~is|。', 'Ken wa eki ni imasu.', 'Ken is at the station.'],
        ['電車~train|の~of|切符~ticket|を~(object)|買います~buys|。', 'Densha no kippu o kaimasu.', 'He buys a train ticket.'],
        ['「|いくら~how much|ですか~is it?|？|」', '"Ikura desu ka?"', '"How much is it?"'],
        ['「|五百円~500 yen|です~it is|。|」|「|ありがとう~thank you|！|」', '"Gohyaku en desu." "Arigatō!"', '"It\'s 500 yen." "Thank you!"']
      ] },
      { title: '私の家族', en: 'My family', lines: [
        ['私~I|は~(topic)|ケン~Ken|です~am|。', 'Watashi wa Ken desu.', "I'm Ken."],
        ['家族~family|は~(topic)|四人~four people|です~is|。', 'Kazoku wa yonin desu.', 'There are four people in my family.'],
        ['息子~son|が~(subject)|二人~two people|います~there are|。', 'Musuko ga futari imasu.', 'I have two sons.'],
        ['今日~today|は~(topic)|家~home|で~at|ご飯~rice|を~(object)|食べます~eat|。', 'Kyō wa ie de gohan o tabemasu.', 'Today we eat rice at home.'],
        ['夜~night|、|子供~children|は~(topic)|寝ます~sleep|。', 'Yoru, kodomo wa nemasu.', 'At night, the children sleep.']
      ] }
    ],
    script: {
      title: 'Kana guide: hiragana & katakana',
      intro: [
        'Japanese uses three scripts together: <b>hiragana</b> (native words and grammar endings), <b>katakana</b> (foreign loanwords like コーヒー <i>kōhī</i>, coffee) and <b>kanji</b> (Chinese characters for meaning, like 水 water).',
        'Start with the 46 hiragana below. Each one is a whole syllable, and they are read in rows: a-i-u-e-o, then ka-ki-ku-ke-ko, and so on. Tap any character to hear it.'
      ],
      sections: [
        { title: 'Hiragana', note: 'Learn 5 a day. A small line ゛ adds voicing (か ka → が ga), and a small circle ゜ makes p-sounds (は ha → ぱ pa).',
          items: kana('あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya - ゆyu - よyo らra りri るru れre ろro わwa - - - をwo んn') },
        { title: 'Katakana', note: 'The same sounds in angular shapes, used for foreign words. A long dash ー stretches a vowel: コーヒー kō-hī.',
          items: kana('アa イi ウu エe オo カka キki クku ケke コko サsa シshi スsu セse ソso タta チchi ツtsu テte トto ナna ニni ヌnu ネne ノno ハha ヒhi フfu ヘhe ホho マma ミmi ムmu メme モmo ヤya - ユyu - ヨyo ラra リri ルru レre ロro ワwa - - - ヲwo ンn') },
        { title: 'Kanji you already know from the courses', wide: true, items: [
          ['水', 'mizu: water'], ['日', 'hi / nichi: day, sun'], ['本', 'hon: book (also "origin")'], ['人', 'hito / nin: person'],
          ['一 二 三', 'ichi, ni, san: one, two, three', '一、二、三'], ['今', 'ima: now']
        ] }
      ]
    }
  });
})();
