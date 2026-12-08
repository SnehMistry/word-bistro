/* Mandarin Chinese (Simplified) — Word Bistro data file. roman: true → Hanyu Pinyin with tone marks.
   Chinese has no spaces, so "/" in phrases marks word-tile breaks (hidden on screen). */
WordBistro.addLanguage({
  code: 'zh', name: 'Mandarin Chinese', native: '中文', speech: 'zh-CN', dir: 'ltr', roman: true, noSpaces: true,
  dish: 'dumplings', dishName: 'Dumplings', colors: ['#d9452b', '#c99a2e'],
  blurb: 'Little parcels of flavour. Tones and pinyin make the first bite easy.',
  units: [
    { id: 'greetings', title: 'Greetings', words: [
      ['你好', 'nǐ hǎo', 'hello', '你好，王老师！', 'Nǐ hǎo, Wáng lǎoshī!', 'Hello, Teacher Wang!'],
      ['再见', 'zàijiàn', 'goodbye', '再见，明天见！', 'Zàijiàn, míngtiān jiàn!', 'Goodbye, see you tomorrow!'],
      ['谢谢', 'xièxie', 'thank you / thanks', '谢谢你！', 'Xièxie nǐ!', 'Thank you!'],
      ['请', 'qǐng', 'please', '请喝茶。', 'Qǐng hē chá.', 'Please have some tea.'],
      ['对', 'duì', 'yes / correct', '对，我是学生。', 'Duì, wǒ shì xuésheng.', "Yes, I'm a student."],
      ['不', 'bù', 'no / not', '我不喝咖啡。', 'Wǒ bù hē kāfēi.', "I don't drink coffee."],
      ['对不起', 'duìbuqǐ', 'sorry', '对不起，我来晚了。', 'Duìbuqǐ, wǒ lái wǎn le.', "Sorry, I'm late."],
      ['早上好', 'zǎoshang hǎo', 'good morning', '妈妈，早上好！', 'Māma, zǎoshang hǎo!', 'Good morning, Mum!'],
      ['晚安', "wǎn'ān", 'good night', '晚安，妈妈。', "Wǎn'ān, māma.", 'Good night, Mum.'],
      ['朋友', 'péngyou', 'friend', '他是我的朋友。', 'Tā shì wǒ de péngyou.', 'He is my friend.']
    ], phrases: [
      ['你/好吗？', 'Nǐ hǎo ma?', 'How are you?'],
      ['我/很好，/谢谢。', 'Wǒ hěn hǎo, xièxie.', "I'm fine, thanks."],
      ['我/叫/安娜。', 'Wǒ jiào Ānnà.', 'My name is Anna.'],
      ['很/高兴/认识你。', 'Hěn gāoxìng rènshi nǐ.', 'Nice to meet you.']
    ] },
    { id: 'numbers', title: 'Numbers', words: [
      ['一', 'yī', 'one', '一杯咖啡。', 'Yì bēi kāfēi.', 'One cup of coffee.'],
      ['二', 'èr', 'two', '现在是二月。', 'Xiànzài shì èryuè.', "It's February now."],
      ['三', 'sān', 'three', '我有三本书。', 'Wǒ yǒu sān běn shū.', 'I have three books.'],
      ['四', 'sì', 'four', '现在四点。', 'Xiànzài sì diǎn.', "It's four o'clock now."],
      ['五', 'wǔ', 'five', '五块钱。', 'Wǔ kuài qián.', 'Five yuan.'],
      ['六', 'liù', 'six', '我六点起床。', 'Wǒ liù diǎn qǐchuáng.', 'I get up at six.'],
      ['七', 'qī', 'seven', '一个星期有七天。', 'Yí ge xīngqī yǒu qī tiān.', 'A week has seven days.'],
      ['八', 'bā', 'eight', '我工作八个小时。', 'Wǒ gōngzuò bā ge xiǎoshí.', 'I work eight hours.'],
      ['九', 'jiǔ', 'nine', '我儿子九岁。', 'Wǒ érzi jiǔ suì.', 'My son is nine years old.'],
      ['十', 'shí', 'ten', '请等十分钟。', 'Qǐng děng shí fēnzhōng.', 'Please wait ten minutes.']
    ], phrases: [
      ['多少/钱？', 'Duōshao qián?', 'How much is it?'],
      ['两个/人。', 'Liǎng ge rén.', 'Two people (a table for two).'],
      ['现在/几点？', 'Xiànzài jǐ diǎn?', 'What time is it now?']
    ] },
    { id: 'food', title: 'Food & Drink', words: [
      ['水', 'shuǐ', 'water', '请给我水。', 'Qǐng gěi wǒ shuǐ.', 'Please give me some water.'],
      ['面包', 'miànbāo', 'bread', '我吃面包。', 'Wǒ chī miànbāo.', 'I eat bread.'],
      ['咖啡', 'kāfēi', 'coffee', '我喜欢咖啡。', 'Wǒ xǐhuan kāfēi.', 'I like coffee.'],
      ['茶', 'chá', 'tea', '我喝茶。', 'Wǒ hē chá.', 'I drink tea.'],
      ['米饭', 'mǐfàn', 'rice (cooked)', '我吃米饭。', 'Wǒ chī mǐfàn.', 'I eat rice.'],
      ['肉', 'ròu', 'meat', '我不吃肉。', 'Wǒ bù chī ròu.', "I don't eat meat."],
      ['鱼', 'yú', 'fish', '这条鱼很新鲜。', 'Zhè tiáo yú hěn xīnxiān.', 'This fish is very fresh.'],
      ['水果', 'shuǐguǒ', 'fruit', '我喜欢水果。', 'Wǒ xǐhuan shuǐguǒ.', 'I like fruit.'],
      ['好吃', 'hǎochī', 'delicious / tasty', '很好吃！', 'Hěn hǎochī!', 'Very tasty!'],
      ['吃', 'chī', 'to eat', '我们吃饭吧。', 'Wǒmen chīfàn ba.', "Let's eat."]
    ], phrases: [
      ['我/饿了。', 'Wǒ è le.', "I'm hungry."],
      ['服务员，/买单！', 'Fúwùyuán, mǎidān!', 'Waiter, the bill please!'],
      ['我/要/一杯/水。', 'Wǒ yào yì bēi shuǐ.', 'I want a glass of water.']
    ] },
    { id: 'travel', title: 'Travel', words: [
      ['火车', 'huǒchē', 'train', '火车八点开。', 'Huǒchē bā diǎn kāi.', 'The train leaves at eight.'],
      ['机场', 'jīchǎng', 'airport', '我去机场。', 'Wǒ qù jīchǎng.', "I'm going to the airport."],
      ['酒店', 'jiǔdiàn', 'hotel', '酒店很近。', 'Jiǔdiàn hěn jìn.', 'The hotel is very close.'],
      ['票', 'piào', 'ticket', '我买一张票。', 'Wǒ mǎi yì zhāng piào.', 'I buy a ticket.'],
      ['车站', 'chēzhàn', 'station', '车站在哪儿？', 'Chēzhàn zài nǎr?', 'Where is the station?'],
      ['洗手间', 'xǐshǒujiān', 'bathroom / restroom', '洗手间在哪儿？', 'Xǐshǒujiān zài nǎr?', 'Where is the restroom?'],
      ['左', 'zuǒ', 'left', '请往左走。', 'Qǐng wǎng zuǒ zǒu.', 'Please go left.'],
      ['右', 'yòu', 'right', '酒店在右边。', 'Jiǔdiàn zài yòubian.', 'The hotel is on the right.'],
      ['哪儿', 'nǎr', 'where', '你在哪儿？', 'Nǐ zài nǎr?', 'Where are you?'],
      ['护照', 'hùzhào', 'passport', '这是我的护照。', 'Zhè shì wǒ de hùzhào.', 'This is my passport.']
    ], phrases: [
      ['我/不/懂。', 'Wǒ bù dǒng.', "I don't understand."],
      ['你/会/说/英语/吗？', 'Nǐ huì shuō Yīngyǔ ma?', 'Can you speak English?'],
      ['我/要/去/机场。', 'Wǒ yào qù jīchǎng.', 'I want to go to the airport.']
    ] },
    { id: 'family', title: 'Family', words: [
      ['家人', 'jiārén', 'family (members)', '我的家人都很好。', 'Wǒ de jiārén dōu hěn hǎo.', 'My family are all well.'],
      ['妈妈', 'māma', 'mum / mother', '我妈妈是老师。', 'Wǒ māma shì lǎoshī.', 'My mum is a teacher.'],
      ['爸爸', 'bàba', 'dad / father', '我爸爸工作很忙。', 'Wǒ bàba gōngzuò hěn máng.', 'My dad is busy with work.'],
      ['儿子', 'érzi', 'son', '我儿子十岁。', 'Wǒ érzi shí suì.', 'My son is ten years old.'],
      ['女儿', "nǚ'ér", 'daughter', '我女儿吃水果。', "Wǒ nǚ'ér chī shuǐguǒ.", 'My daughter eats fruit.'],
      ['孩子', 'háizi', 'child', '孩子在睡觉。', 'Háizi zài shuìjiào.', 'The child is sleeping.'],
      ['丈夫', 'zhàngfu', 'husband', '我丈夫很好。', 'Wǒ zhàngfu hěn hǎo.', 'My husband is very nice.'],
      ['妻子', 'qīzi', 'wife', '我妻子今天工作。', 'Wǒ qīzi jīntiān gōngzuò.', 'My wife works today.'],
      ['家', 'jiā', 'home / family', '我在家。', 'Wǒ zài jiā.', "I'm at home."],
      ['名字', 'míngzi', 'name', '你叫什么名字？', 'Nǐ jiào shénme míngzi?', "What's your name?"]
    ], phrases: [
      ['这/是/我/妈妈。', 'Zhè shì wǒ māma.', 'This is my mum.'],
      ['你/有/孩子/吗？', 'Nǐ yǒu háizi ma?', 'Do you have children?'],
      ['我/有/两个/孩子。', 'Wǒ yǒu liǎng ge háizi.', 'I have two children.']
    ] },
    { id: 'daily', title: 'Daily Life', words: [
      ['今天', 'jīntiān', 'today', '今天我工作。', 'Jīntiān wǒ gōngzuò.', 'Today I work.'],
      ['明天', 'míngtiān', 'tomorrow', '明天见！', 'Míngtiān jiàn!', 'See you tomorrow!'],
      ['昨天', 'zuótiān', 'yesterday', '昨天我吃了鱼。', 'Zuótiān wǒ chī le yú.', 'Yesterday I ate fish.'],
      ['工作', 'gōngzuò', 'to work / job', '我每天工作。', 'Wǒ měitiān gōngzuò.', 'I work every day.'],
      ['睡觉', 'shuìjiào', 'to sleep', '我十点睡觉。', 'Wǒ shí diǎn shuìjiào.', 'I go to bed at ten.'],
      ['喝', 'hē', 'to drink', '我喝水。', 'Wǒ hē shuǐ.', 'I drink water.'],
      ['书', 'shū', 'book', '我看书。', 'Wǒ kàn shū.', 'I read a book.'],
      ['天', 'tiān', 'day', '我在北京住了三天。', 'Wǒ zài Běijīng zhù le sān tiān.', 'I stayed in Beijing for three days.'],
      ['晚上', 'wǎnshang', 'evening / night', '晚上很安静。', 'Wǎnshang hěn ānjìng.', 'The evening is quiet.'],
      ['现在', 'xiànzài', 'now', '我现在很忙。', 'Wǒ xiànzài hěn máng.', "I'm busy now."]
    ], phrases: [
      ['你/今天/做/什么？', 'Nǐ jīntiān zuò shénme?', 'What are you doing today?'],
      ['我/累了。', 'Wǒ lèi le.', "I'm tired."],
      ['回头/见！', 'Huítóu jiàn!', 'See you later!']
    ] }
  ],
  stories: [
    { title: '小明饿了', en: 'Xiao Ming is hungry', lines: [
      ['小明~Xiao Ming|饿了~is hungry|。', 'Xiǎo Míng è le.', 'Xiao Ming is hungry.'],
      ['他~he|吃~eats|面包~bread|和~and|水果~fruit|。', 'Tā chī miànbāo hé shuǐguǒ.', 'He eats bread and fruit.'],
      ['妈妈~mum|喝~drinks|咖啡~coffee|。', 'Māma hē kāfēi.', 'Mum drinks coffee.'],
      ['小明~Xiao Ming|说~says|：|“|很~very|好吃~tasty|！|”', 'Xiǎo Míng shuō: “Hěn hǎochī!”', 'Xiao Ming says: "Very tasty!"']
    ] },
    { title: '在车站', en: 'At the station', lines: [
      ['小明~Xiao Ming|在~is at|车站~station|。', 'Xiǎo Míng zài chēzhàn.', 'Xiao Ming is at the station.'],
      ['他~he|买~buys|一张~one (flat thing)|火车~train|票~ticket|。', 'Tā mǎi yì zhāng huǒchē piào.', 'He buys a train ticket.'],
      ['“|多少~how much|钱~money|？|”', '“Duōshao qián?”', '"How much is it?"'],
      ['“|十~ten|块~yuan|。|”|“|谢谢~thank you|！|”', '“Shí kuài.” “Xièxie!”', '"Ten yuan." "Thank you!"']
    ] },
    { title: '我的家', en: 'My family', lines: [
      ['我~I|叫~am called|小明~Xiao Ming|。', 'Wǒ jiào Xiǎo Míng.', 'My name is Xiao Ming.'],
      ['我~I|有~have|两个~two|儿子~sons|和~and|一个~one|女儿~daughter|。', "Wǒ yǒu liǎng ge érzi hé yí ge nǚ'ér.", 'I have two sons and a daughter.'],
      ['今天~today|我们~we|在~at|家~home|吃~eat|米饭~rice|。', 'Jīntiān wǒmen zài jiā chī mǐfàn.', 'Today we eat rice at home.'],
      ['晚上~at night|，|孩子们~the children|睡觉~sleep|。', 'Wǎnshang, háizimen shuìjiào.', 'At night, the children sleep.']
    ] }
  ],
  script: {
    title: 'Tones & pinyin guide',
    intro: [
      'Mandarin is written in characters (汉字 <i>hànzì</i>), and each one is a syllable with a meaning. <b>Pinyin</b> spells the sound in Latin letters, and its accent marks show the <b>tone</b>.',
      'Tone changes meaning: <i>mā</i> (mum) and <i>mǎ</i> (horse) are different words. Tap each tone to hear it, then copy it out loud. That is shadowing!'
    ],
    sections: [
      { title: 'The four tones (plus one)', wide: true, items: [
        ['mā', '1st tone: high and flat, like singing a note. 妈 = mum', '妈'],
        ['má', '2nd tone: rising, like asking "huh?". 麻 = hemp / numb', '麻'],
        ['mǎ', '3rd tone: low, dipping down. 马 = horse', '马'],
        ['mà', '4th tone: sharp falling, like a command. 骂 = to scold', '骂'],
        ['ma', 'neutral tone: light and short. 吗 = question word', '吗']
      ] },
      { title: 'Pinyin initials', note: 'Most sound roughly like English. Watch these: <b>q</b> ≈ "ch" in cheese, <b>x</b> ≈ "sh" in she, <b>zh</b> ≈ "j" in judge, <b>c</b> ≈ "ts" in cats, <b>z</b> ≈ "ds" in kids, <b>r</b> ≈ the "s" in pleasure.',
        items: [['b', 'bō 波', '波'], ['p', 'pō 坡', '坡'], ['m', 'mō 摸', '摸'], ['f', 'fó 佛', '佛'], ['d', 'dé 得', '得'], ['t', 'tè 特', '特'], ['n', 'ne 呢', '呢'], ['l', 'lè 乐', '乐'], ['g', 'gē 哥', '哥'], ['k', 'kē 科', '科'], ['h', 'hē 喝', '喝'], ['j', 'jī 鸡', '鸡'], ['q', 'qī 七', '七'], ['x', 'xī 西', '西'], ['zh', 'zhī 知', '知'], ['ch', 'chī 吃', '吃'], ['sh', 'shī 诗', '诗'], ['r', 'rì 日', '日'], ['z', 'zī 资', '资'], ['c', 'cí 词', '词'], ['s', 'sī 思', '思']] },
      { title: 'First characters', items: [['人', 'rén · person'], ['大', 'dà · big'], ['小', 'xiǎo · small'], ['中', 'zhōng · middle'], ['口', 'kǒu · mouth'], ['日', 'rì · sun / day'], ['月', 'yuè · moon / month'], ['水', 'shuǐ · water'], ['火', 'huǒ · fire'], ['山', 'shān · mountain']] }
    ]
  }
});
