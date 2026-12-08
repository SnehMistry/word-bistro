/* Korean — Word Bistro data file. roman: true → Revised Romanization.
   Word rows: [word, roman, english, example, exampleRoman, exampleEnglish]; Phrase rows: [phrase, roman, english] */
WordBistro.addLanguage({
  code: 'ko', name: 'Korean', native: '한국어', speech: 'ko-KR', dir: 'ltr', roman: true,
  dish: 'bibimbap', dishName: 'Bibimbap', colors: ['#e4572e', '#2f6f3e'],
  blurb: 'A colourful mixed bowl. Hangul is one of the easiest scripts to learn.',
  units: [
    { id: 'greetings', title: 'Greetings', words: [
      ['안녕하세요', 'annyeonghaseyo', 'hello', '안녕하세요, 민수 씨.', 'Annyeonghaseyo, Minsu-ssi.', 'Hello, Minsu.'],
      ['안녕히 가세요', 'annyeonghi gaseyo', 'goodbye (to someone leaving)', '안녕히 가세요, 내일 봐요.', 'Annyeonghi gaseyo, naeil bwayo.', 'Goodbye, see you tomorrow.'],
      ['감사합니다', 'gamsahamnida', 'thank you', '정말 감사합니다.', 'Jeongmal gamsahamnida.', 'Thank you very much.'],
      ['주세요', 'juseyo', 'please (give me)', '커피 주세요.', 'Keopi juseyo.', 'Coffee, please.'],
      ['네', 'ne', 'yes', '네, 맞아요.', 'Ne, majayo.', "Yes, that's right."],
      ['아니요', 'aniyo', 'no', '아니요, 괜찮아요.', 'Aniyo, gwaenchanayo.', "No, it's okay."],
      ['죄송합니다', 'joesonghamnida', 'sorry', '늦어서 죄송합니다.', 'Neujeoseo joesonghamnida.', "Sorry I'm late."],
      ['저기요', 'jeogiyo', 'excuse me (to get attention)', '저기요, 화장실이 어디예요?', 'Jeogiyo, hwajangsiri eodiyeyo?', 'Excuse me, where is the bathroom?'],
      ['잘 자요', 'jal jayo', 'good night', '엄마, 잘 자요.', 'Eomma, jal jayo.', 'Good night, Mum.'],
      ['친구', 'chingu', 'friend', '민수는 제 친구예요.', 'Minsu-neun je chinguyeyo.', 'Minsu is my friend.']
    ], phrases: [
      ['잘 지내요?', 'Jal jinaeyo?', 'How are you?'],
      ['잘 지내요, 감사합니다.', 'Jal jinaeyo, gamsahamnida.', "I'm fine, thank you."],
      ['제 이름은 민수예요.', 'Je ireumeun Minsu-yeyo.', 'My name is Minsu.'],
      ['만나서 반가워요.', 'Mannaseo bangawoyo.', 'Nice to meet you.']
    ] },
    { id: 'numbers', title: 'Numbers', words: [
      ['일', 'il', 'one', '일 층이에요.', 'Il cheung-ieyo.', "It's the first floor."],
      ['이', 'i', 'two', '이월이에요.', 'Iwol-ieyo.', "It's February."],
      ['삼', 'sam', 'three', '삼 분만 기다려 주세요.', 'Sam bunman gidaryeo juseyo.', 'Please wait just three minutes.'],
      ['사', 'sa', 'four', '사 층이에요.', 'Sa cheung-ieyo.', "It's the fourth floor."],
      ['오', 'o', 'five', '오천 원이에요.', 'Ocheon won-ieyo.', "It's 5,000 won."],
      ['육', 'yuk', 'six', '육 번 버스를 타요.', 'Yuk beon beoseureul tayo.', 'I take the number 6 bus.'],
      ['칠', 'chil', 'seven', '칠 층이에요.', 'Chil cheung-ieyo.', "It's the seventh floor."],
      ['팔', 'pal', 'eight', '팔천 원이에요.', 'Palcheon won-ieyo.', "It's 8,000 won."],
      ['구', 'gu', 'nine', '구 번 출구예요.', 'Gu beon chulguyeyo.', "It's exit 9."],
      ['십', 'sip', 'ten', '십 분 걸려요.', 'Sip bun geollyeoyo.', 'It takes ten minutes.']
    ], phrases: [
      ['얼마예요?', 'Eolmayeyo?', 'How much is it?'],
      ['두 명이에요.', 'Du myeong-ieyo.', 'There are two of us.'],
      ['지금 몇 시예요?', 'Jigeum myeot siyeyo?', 'What time is it now?']
    ] },
    { id: 'food', title: 'Food & Drink', words: [
      ['물', 'mul', 'water', '물 주세요.', 'Mul juseyo.', 'Water, please.'],
      ['빵', 'ppang', 'bread', '빵을 먹어요.', 'Ppang-eul meogeoyo.', 'I eat bread.'],
      ['커피', 'keopi', 'coffee', '커피를 좋아해요.', 'Keopireul joahaeyo.', 'I like coffee.'],
      ['차', 'cha', 'tea', '차 한 잔 주세요.', 'Cha han jan juseyo.', 'A cup of tea, please.'],
      ['밥', 'bap', 'rice / meal', '밥을 먹어요.', 'Babeul meogeoyo.', "I'm eating rice."],
      ['고기', 'gogi', 'meat', '고기를 안 먹어요.', 'Gogireul an meogeoyo.', "I don't eat meat."],
      ['생선', 'saengseon', 'fish (as food)', '생선이 신선해요.', 'Saengseoni sinseonhaeyo.', 'The fish is fresh.'],
      ['과일', 'gwail', 'fruit', '과일을 좋아해요.', 'Gwaireul joahaeyo.', 'I like fruit.'],
      ['맛있어요', 'masisseoyo', "it's delicious", '정말 맛있어요!', 'Jeongmal masisseoyo!', "It's really delicious!"],
      ['먹다', 'meokda', 'to eat', '같이 먹어요.', 'Gachi meogeoyo.', "Let's eat together."]
    ], phrases: [
      ['배고파요.', 'Baegopayo.', "I'm hungry."],
      ['계산서 주세요.', 'Gyesanseo juseyo.', 'The bill, please.'],
      ['잘 먹겠습니다.', 'Jal meokgetseumnida.', 'Thank you for the meal (said before eating).']
    ] },
    { id: 'travel', title: 'Travel', words: [
      ['기차', 'gicha', 'train', '기차를 타요.', 'Gichareul tayo.', 'I take the train.'],
      ['공항', 'gonghang', 'airport', '공항에 가요.', 'Gonghang-e gayo.', "I'm going to the airport."],
      ['호텔', 'hotel', 'hotel', '호텔이 가까워요.', 'Hoteri gakkawoyo.', 'The hotel is close.'],
      ['표', 'pyo', 'ticket', '표 한 장 주세요.', 'Pyo han jang juseyo.', 'One ticket, please.'],
      ['역', 'yeok', 'station', '역이 어디예요?', 'Yeogi eodiyeyo?', 'Where is the station?'],
      ['화장실', 'hwajangsil', 'bathroom / toilet', '화장실이 어디예요?', 'Hwajangsiri eodiyeyo?', 'Where is the bathroom?'],
      ['왼쪽', 'oenjjok', 'left', '왼쪽으로 가세요.', 'Oenjjogeuro gaseyo.', 'Go left.'],
      ['오른쪽', 'oreunjjok', 'right', '호텔은 오른쪽에 있어요.', 'Hotereun oreunjjoge isseoyo.', 'The hotel is on the right.'],
      ['어디', 'eodi', 'where', '어디예요?', 'Eodiyeyo?', 'Where is it?'],
      ['여권', 'yeogwon', 'passport', '여기 여권이요.', 'Yeogi yeogwon-iyo.', "Here's my passport."]
    ], phrases: [
      ['이해가 안 돼요.', 'Ihaega an dwaeyo.', "I don't understand."],
      ['영어 할 수 있어요?', 'Yeong-eo hal su isseoyo?', 'Can you speak English?'],
      ['공항에 가고 싶어요.', 'Gonghang-e gago sipeoyo.', 'I want to go to the airport.']
    ] },
    { id: 'family', title: 'Family', words: [
      ['가족', 'gajok', 'family', '우리 가족은 네 명이에요.', 'Uri gajogeun ne myeong-ieyo.', 'There are four people in my family.'],
      ['어머니', 'eomeoni', 'mother', '어머니는 선생님이에요.', 'Eomeonineun seonsaengnim-ieyo.', 'My mother is a teacher.'],
      ['아버지', 'abeoji', 'father', '아버지는 일을 많이 해요.', 'Abeojineun ireul mani haeyo.', 'My father works a lot.'],
      ['아들', 'adeul', 'son', '아들은 열 살이에요.', 'Adeureun yeol sal-ieyo.', 'My son is ten years old.'],
      ['딸', 'ttal', 'daughter', '딸은 과일을 먹어요.', 'Ttareun gwaireul meogeoyo.', 'My daughter eats fruit.'],
      ['아이', 'ai', 'child', '아이가 자요.', 'Aiga jayo.', 'The child is sleeping.'],
      ['남편', 'nampyeon', 'husband', '남편은 친절해요.', 'Nampyeoneun chinjeolhaeyo.', 'My husband is kind.'],
      ['아내', 'anae', 'wife', '아내는 오늘 일해요.', 'Anaeneun oneul ilhaeyo.', 'My wife works today.'],
      ['집', 'jip', 'house / home', '집에 있어요.', 'Jibe isseoyo.', "I'm at home."],
      ['이름', 'ireum', 'name', '이름이 뭐예요?', 'Ireumi mwoyeyo?', "What's your name?"]
    ], phrases: [
      ['우리 어머니예요.', 'Uri eomeoniyeyo.', 'This is my mother.'],
      ['아이가 있어요?', 'Aiga isseoyo?', 'Do you have children?'],
      ['아이가 두 명 있어요.', 'Aiga du myeong isseoyo.', 'I have two children.']
    ] },
    { id: 'daily', title: 'Daily Life', words: [
      ['오늘', 'oneul', 'today', '오늘 일해요.', 'Oneul ilhaeyo.', "I'm working today."],
      ['내일', 'naeil', 'tomorrow', '내일 봐요.', 'Naeil bwayo.', 'See you tomorrow.'],
      ['어제', 'eoje', 'yesterday', '어제 생선을 먹었어요.', 'Eoje saengseoneul meogeosseoyo.', 'Yesterday I ate fish.'],
      ['일하다', 'ilhada', 'to work', '매일 일해요.', 'Maeil ilhaeyo.', 'I work every day.'],
      ['자다', 'jada', 'to sleep', '열 시에 자요.', 'Yeol sie jayo.', 'I go to bed at ten.'],
      ['마시다', 'masida', 'to drink', '물을 마셔요.', 'Mureul masyeoyo.', 'I drink water.'],
      ['책', 'chaek', 'book', '책을 읽어요.', 'Chaegeul ilgeoyo.', 'I read a book.'],
      ['날', 'nal', 'day', '좋은 날이에요.', 'Joeun nal-ieyo.', "It's a good day."],
      ['밤', 'bam', 'night', '밤이 조용해요.', 'Bami joyonghaeyo.', 'The night is quiet.'],
      ['지금', 'jigeum', 'now', '지금 바빠요.', 'Jigeum bappayo.', "I'm busy now."]
    ], phrases: [
      ['오늘 뭐 해요?', 'Oneul mwo haeyo?', 'What are you doing today?'],
      ['피곤해요.', 'Pigonhaeyo.', "I'm tired."],
      ['나중에 봐요!', 'Najung-e bwayo!', 'See you later!']
    ] }
  ],
  stories: [
    { title: '지수는 배고파요', en: 'Jisu is hungry', lines: [
      ['지수는~Jisu (topic)|배고파요~is hungry|.', 'Jisuneun baegopayo.', 'Jisu is hungry.'],
      ['빵과~bread and|과일을~fruit (object)|먹어요~eats|.', 'Ppanggwa gwaireul meogeoyo.', 'She eats bread and fruit.'],
      ['어머니는~mother (topic)|커피를~coffee (object)|마셔요~drinks|.', 'Eomeonineun keopireul masyeoyo.', 'Her mother drinks coffee.'],
      ['“|맛있어요~it\'s delicious|!|”|지수가~Jisu (subject)|말해요~says|.', '"Masisseoyo!" Jisuga malhaeyo.', '"It\'s delicious!" says Jisu.']
    ] },
    { title: '역에서', en: 'At the station', lines: [
      ['민수는~Minsu (topic)|역에~at the station|있어요~is|.', 'Minsuneun yeoge isseoyo.', 'Minsu is at the station.'],
      ['기차~train|표를~ticket (object)|사요~buys|.', 'Gicha pyoreul sayo.', 'He buys a train ticket.'],
      ['“|얼마예요~how much is it|?|”', '"Eolmayeyo?"', '"How much is it?"'],
      ['“|오천~five thousand|원이에요~won (it is)|.|”|“|감사합니다~thank you|!|”', '"Ocheon wonieyo." "Gamsahamnida!"', '"It\'s 5,000 won." "Thank you!"']
    ] },
    { title: '우리 가족', en: 'My family', lines: [
      ['저는~I (topic)|민수예요~am Minsu|.', 'Jeoneun Minsuyeyo.', "I'm Minsu."],
      ['우리~our|가족은~family (topic)|네~four|명이에요~people (it is)|.', 'Uri gajogeun ne myeong-ieyo.', 'There are four people in my family.'],
      ['아들이~sons (subject)|두~two|명~people|있어요~there are|.', 'Adeuri du myeong isseoyo.', 'I have two sons.'],
      ['오늘~today|집에서~at home|밥을~rice (object)|먹어요~we eat|.', 'Oneul jibeseo babeul meogeoyo.', 'Today we eat rice at home.'],
      ['밤에~at night|아이들은~the children (topic)|자요~sleep|.', 'Bame aideureun jayo.', 'At night, the children sleep.']
    ] }
  ],
  script: {
    title: 'Hangul guide: the Korean alphabet',
    intro: [
      'Hangul was designed in 1443 to be easy to learn, and it is. There are 14 basic consonants and 10 basic vowels, and they stack into square <b>syllable blocks</b>.',
      'Each block starts with a consonant. If a syllable starts with a vowel sound, the silent ㅇ fills that spot (아 = a). Tap a letter to hear it in a syllable.'
    ],
    sections: [
      { title: 'Consonants', note: 'Shown with the sound they make at the start of a syllable. Some change at the end: ㄱ is g at the start and k at the end.',
        items: [['ㄱ', 'g / k', '가'], ['ㄴ', 'n', '나'], ['ㄷ', 'd / t', '다'], ['ㄹ', 'r / l', '라'], ['ㅁ', 'm', '마'], ['ㅂ', 'b / p', '바'], ['ㅅ', 's', '사'], ['ㅇ', 'silent / ng', '아'], ['ㅈ', 'j', '자'], ['ㅊ', 'ch', '차'], ['ㅋ', 'k', '카'], ['ㅌ', 't', '타'], ['ㅍ', 'p', '파'], ['ㅎ', 'h', '하']] },
      { title: 'Vowels', note: 'A short stroke added to a vowel adds a "y" sound: ㅏ a → ㅑ ya.',
        items: [['ㅏ', 'a', '아'], ['ㅑ', 'ya', '야'], ['ㅓ', 'eo', '어'], ['ㅕ', 'yeo', '여'], ['ㅗ', 'o', '오'], ['ㅛ', 'yo', '요'], ['ㅜ', 'u', '우'], ['ㅠ', 'yu', '유'], ['ㅡ', 'eu', '으'], ['ㅣ', 'i', '이']] },
      { title: 'Building blocks', wide: true, items: [
        ['한', 'ㅎ h + ㅏ a + ㄴ n = han'], ['국', 'ㄱ g + ㅜ u + ㄱ k = guk'], ['밥', 'ㅂ b + ㅏ a + ㅂ p = bap (rice)'], ['물', 'ㅁ m + ㅜ u + ㄹ l = mul (water)'], ['김치', 'gim + chi = kimchi']
      ] }
    ]
  }
});
