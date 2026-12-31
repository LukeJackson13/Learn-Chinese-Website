// Picture vocabulary: words grouped by topic, each with a picture (an emoji, so it works offline and on any phone)
// and a short phrase using it ("play basketball" is 打籃球 but "play football" is 踢足球; "a bubble tea" is 一杯珍珠奶茶).

export interface Phrase {
  hanzi: string
  pinyin: string
  english: string
}

export interface PictureWord extends Phrase {
  picture: string
  phrase?: Phrase
}

export interface PictureGroup {
  title: string
  english: string
  note?: string
  words: PictureWord[]
}

export interface Topic {
  id: string
  title: string
  pinyin: string
  english: string
  picture: string
  summary: string
  groups: PictureGroup[]
  sentences: Phrase[]
}

const p = (hanzi: string, pinyin: string, english: string): Phrase => ({ hanzi, pinyin, english })
const w = (picture: string, hanzi: string, pinyin: string, english: string, phrase?: Phrase): PictureWord =>
  ({ picture, hanzi, pinyin, english, phrase })

export const topics: Topic[] = [
  {
    id: 'sports',
    title: '運動',
    pinyin: 'yùndòng',
    english: 'Sports',
    picture: '🏀',
    summary: 'Ball games, outdoor sports and fitness, with the verb each one takes.',
    groups: [
      {
        title: '球類',
        english: 'Ball sports',
        note: 'Most ball games use 打 dǎ (to hit, to play). Football is the odd one out: you kick it, 踢 tī.',
        words: [
          w('🏀', '籃球', 'lánqiú', 'basketball', p('打籃球', 'dǎ lánqiú', 'to play basketball')),
          w('⚽', '足球', 'zúqiú', 'football (soccer)', p('踢足球', 'tī zúqiú', 'to play football')),
          w('⚾', '棒球', 'bàngqiú', 'baseball', p('打棒球', 'dǎ bàngqiú', 'to play baseball')),
          w('🏐', '排球', 'páiqiú', 'volleyball', p('打排球', 'dǎ páiqiú', 'to play volleyball')),
          w('🎾', '網球', 'wǎngqiú', 'tennis', p('打網球', 'dǎ wǎngqiú', 'to play tennis')),
          w('🏸', '羽毛球', 'yǔmáoqiú', 'badminton', p('打羽毛球', 'dǎ yǔmáoqiú', 'to play badminton')),
          w('🏓', '桌球', 'zhuōqiú', 'table tennis', p('打桌球', 'dǎ zhuōqiú', 'to play table tennis')),
          w('🏈', '美式足球', 'Měishì zúqiú', 'American football', p('打美式足球', 'dǎ Měishì zúqiú', 'to play American football')),
          w('⛳', '高爾夫球', 'gāo\'ěrfūqiú', 'golf', p('打高爾夫球', 'dǎ gāo\'ěrfūqiú', 'to play golf')),
          w('🏑', '曲棍球', 'qūgùnqiú', 'hockey', p('打曲棍球', 'dǎ qūgùnqiú', 'to play hockey')),
          w('🎳', '保齡球', 'bǎolíngqiú', 'bowling', p('打保齡球', 'dǎ bǎolíngqiú', 'to go bowling')),
        ],
      },
      {
        title: '戶外和水上運動',
        english: 'Outdoor and water sports',
        note: 'These are often said with 去 qù: 我們去游泳吧！ Let\'s go swimming!',
        words: [
          w('🏊', '游泳', 'yóuyǒng', 'swimming', p('去游泳', 'qù yóuyǒng', 'to go swimming')),
          w('🏃', '跑步', 'pǎobù', 'running', p('去跑步', 'qù pǎobù', 'to go running')),
          w('🚴', '腳踏車', 'jiǎotàchē', 'bicycle', p('騎腳踏車', 'qí jiǎotàchē', 'to ride a bike')),
          w('⛰️', '爬山', 'páshān', 'hiking', p('去爬山', 'qù páshān', 'to go hiking')),
          w('⛷️', '滑雪', 'huáxuě', 'skiing', p('去滑雪', 'qù huáxuě', 'to go skiing')),
          w('⛸️', '溜冰', 'liūbīng', 'ice skating', p('去溜冰', 'qù liūbīng', 'to go skating')),
          w('🏄', '衝浪', 'chōnglàng', 'surfing', p('去衝浪', 'qù chōnglàng', 'to go surfing')),
        ],
      },
      {
        title: '健身和武術',
        english: 'Fitness and martial arts',
        note: '練 liàn means to practise or train: 練功夫, 練拳擊.',
        words: [
          w('💪', '健身', 'jiànshēn', 'working out', p('去健身房', 'qù jiànshēnfáng', 'to go to the gym')),
          w('🏋️', '舉重', 'jǔzhòng', 'weightlifting', p('練舉重', 'liàn jǔzhòng', 'to do weightlifting')),
          w('🧘', '瑜伽', 'yújiā', 'yoga', p('做瑜伽', 'zuò yújiā', 'to do yoga')),
          w('🥊', '拳擊', 'quánjí', 'boxing', p('練拳擊', 'liàn quánjí', 'to practise boxing')),
          w('🥋', '功夫', 'gōngfū', 'kung fu', p('練功夫', 'liàn gōngfū', 'to practise kung fu')),
          w('☯️', '太極拳', 'tàijíquán', 'tai chi', p('打太極拳', 'dǎ tàijíquán', 'to do tai chi')),
        ],
      },
    ],
    sentences: [
      p('你喜歡什麼運動？', 'Nǐ xǐhuān shénme yùndòng?', 'What sports do you like?'),
      p('我喜歡打籃球。', 'Wǒ xǐhuān dǎ lánqiú.', 'I like playing basketball.'),
      p('我不太會游泳。', 'Wǒ bú tài huì yóuyǒng.', 'I can\'t swim very well.'),
      p('你籃球打得真好！', 'Nǐ lánqiú dǎ de zhēn hǎo!', 'You\'re really good at basketball!'),
      p('週末我們去爬山吧！', 'Zhōumò wǒmen qù páshān ba!', 'Let\'s go hiking at the weekend!'),
      p('你常常運動嗎？', 'Nǐ chángcháng yùndòng ma?', 'Do you exercise often?'),
    ],
  },
  {
    id: 'cafe',
    title: '咖啡廳',
    pinyin: 'kāfēitīng',
    english: 'Café',
    picture: '🧋',
    summary: 'Coffee, tea and snacks, and how to order them the Taiwanese way: sugar level, ice and takeaway.',
    groups: [
      {
        title: '飲料',
        english: 'Drinks',
        note: 'Drinks are counted in cups, 杯 bēi: 一杯 yì bēi, 兩杯 liǎng bēi. A pot of tea is 一壺 yì hú.',
        words: [
          w('🧋', '珍珠奶茶', 'zhēnzhū nǎichá', 'bubble tea', p('一杯珍珠奶茶', 'yì bēi zhēnzhū nǎichá', 'a bubble tea')),
          w('🍵', '烏龍茶', 'wūlóngchá', 'oolong tea', p('一壺烏龍茶', 'yì hú wūlóngchá', 'a pot of oolong tea')),
          w('🍃', '綠茶', 'lǜchá', 'green tea', p('一杯綠茶', 'yì bēi lǜchá', 'a green tea')),
          w('🫖', '紅茶', 'hóngchá', 'black tea', p('一杯紅茶', 'yì bēi hóngchá', 'a black tea')),
          w('☕', '咖啡', 'kāfēi', 'coffee', p('一杯咖啡', 'yì bēi kāfēi', 'a coffee')),
          w('🥛', '拿鐵', 'nátiě', 'latte', p('一杯拿鐵', 'yì bēi nátiě', 'a latte')),
          w('🍫', '熱可可', 'rè kěkě', 'hot chocolate', p('一杯熱可可', 'yì bēi rè kěkě', 'a hot chocolate')),
          w('🧃', '果汁', 'guǒzhī', 'juice', p('一杯果汁', 'yì bēi guǒzhī', 'a juice')),
          w('💧', '水', 'shuǐ', 'water', p('一杯水', 'yì bēi shuǐ', 'a glass of water')),
        ],
      },
      {
        title: '點心',
        english: 'Snacks',
        note: 'Each snack has its own measure word: a slice of cake is 一塊 yí kuài, most other things are 一個 yí ge.',
        words: [
          w('🍰', '蛋糕', 'dàngāo', 'cake', p('一塊蛋糕', 'yí kuài dàngāo', 'a slice of cake')),
          w('🥐', '可頌', 'kěsòng', 'croissant', p('一個可頌', 'yí ge kěsòng', 'a croissant')),
          w('🥪', '三明治', 'sānmíngzhì', 'sandwich', p('一個三明治', 'yí ge sānmíngzhì', 'a sandwich')),
          w('🍞', '麵包', 'miànbāo', 'bread', p('一個麵包', 'yí ge miànbāo', 'a bread roll')),
          w('🍪', '餅乾', 'bǐnggān', 'biscuit', p('一包餅乾', 'yì bāo bǐnggān', 'a packet of biscuits')),
          w('🧇', '鬆餅', 'sōngbǐng', 'waffle', p('一份鬆餅', 'yí fèn sōngbǐng', 'a waffle (one serving)')),
          w('🍨', '冰淇淋', 'bīngqílín', 'ice cream', p('一球冰淇淋', 'yì qiú bīngqílín', 'a scoop of ice cream')),
        ],
      },
      {
        title: '點飲料',
        english: 'Ordering',
        note: 'Drink shops in Taiwan ask how sweet and how icy you want it. 半糖少冰 (half sugar, less ice) is a very common order.',
        words: [
          w('🍬', '糖', 'táng', 'sugar', p('半糖', 'bàn táng', 'half sugar')),
          w('🚫', '無糖', 'wú táng', 'no sugar', p('不要糖', 'búyào táng', 'no sugar, please')),
          w('🧊', '冰塊', 'bīngkuài', 'ice cubes', p('少冰', 'shǎo bīng', 'less ice')),
          w('♨️', '熱的', 'rè de', 'hot', p('我要熱的', 'wǒ yào rè de', 'I\'d like it hot')),
          w('🥤', '大杯', 'dà bēi', 'large', p('中杯', 'zhōng bēi', 'medium')),
          w('🛍️', '外帶', 'wàidài', 'takeaway', p('內用還是外帶？', 'nèiyòng háishì wàidài?', 'for here or to go?')),
          w('💳', '刷卡', 'shuākǎ', 'to pay by card', p('可以刷卡嗎？', 'kěyǐ shuākǎ ma?', 'can I pay by card?')),
          w('💵', '現金', 'xiànjīn', 'cash', p('付現金', 'fù xiànjīn', 'to pay cash')),
        ],
      },
    ],
    sentences: [
      p('我要一杯珍珠奶茶，半糖少冰。', 'Wǒ yào yì bēi zhēnzhū nǎichá, bàn táng shǎo bīng.', 'A bubble tea, please, half sugar and less ice.'),
      p('請問要內用還是外帶？', 'Qǐngwèn yào nèiyòng háishì wàidài?', 'Is that for here or to go?'),
      p('外帶，謝謝。', 'Wàidài, xièxie.', 'To go, thanks.'),
      p('我要一壺熱的烏龍茶。', 'Wǒ yào yì hú rè de wūlóngchá.', 'I\'d like a pot of hot oolong tea.'),
      p('一共多少錢？', 'Yígòng duōshǎo qián?', 'How much is that altogether?'),
      p('這裡可以坐嗎？', 'Zhèlǐ kěyǐ zuò ma?', 'Can I sit here?'),
    ],
  },
  {
    id: 'office',
    title: '辦公室',
    pinyin: 'bàngōngshì',
    english: 'The office',
    picture: '💻',
    summary: 'Things on your desk, what you do at work, and the people you work with.',
    groups: [
      {
        title: '辦公用品',
        english: 'Office things',
        words: [
          w('💻', '電腦', 'diànnǎo', 'computer', p('用電腦', 'yòng diànnǎo', 'to use a computer')),
          w('🖥️', '螢幕', 'yíngmù', 'screen; monitor', p('兩個螢幕', 'liǎng ge yíngmù', 'two screens')),
          w('🖨️', '印表機', 'yìnbiǎojī', 'printer', p('印文件', 'yìn wénjiàn', 'to print documents')),
          w('📄', '文件', 'wénjiàn', 'document', p('看文件', 'kàn wénjiàn', 'to read documents')),
          w('☎️', '電話', 'diànhuà', 'telephone', p('打電話', 'dǎ diànhuà', 'to make a phone call')),
          w('🖊️', '原子筆', 'yuánzǐbǐ', 'ballpoint pen', p('一支原子筆', 'yì zhī yuánzǐbǐ', 'a pen')),
          w('✏️', '鉛筆', 'qiānbǐ', 'pencil', p('一支鉛筆', 'yì zhī qiānbǐ', 'a pencil')),
          w('📓', '筆記本', 'bǐjìběn', 'notebook', p('一本筆記本', 'yì běn bǐjìběn', 'a notebook')),
          w('📎', '迴紋針', 'huíwénzhēn', 'paper clip', p('一盒迴紋針', 'yì hé huíwénzhēn', 'a box of paper clips')),
          w('✂️', '剪刀', 'jiǎndāo', 'scissors', p('一把剪刀', 'yì bǎ jiǎndāo', 'a pair of scissors')),
          w('🪑', '椅子', 'yǐzi', 'chair', p('一把椅子', 'yì bǎ yǐzi', 'a chair')),
          w('🗓️', '行事曆', 'xíngshìlì', 'calendar; schedule', p('看行事曆', 'kàn xíngshìlì', 'to check the calendar')),
        ],
      },
      {
        title: '上班',
        english: 'At work',
        note: '上班 shàngbān means going to (or being at) work, and 下班 xiàbān means finishing work for the day.',
        words: [
          w('🕘', '上班', 'shàngbān', 'to go to work', p('幾點上班？', 'jǐ diǎn shàngbān?', 'what time do you start work?')),
          w('🏠', '下班', 'xiàbān', 'to finish work', p('下班了！', 'xiàbān le!', 'work\'s over!')),
          w('⏰', '加班', 'jiābān', 'to work overtime', p('今天要加班', 'jīntiān yào jiābān', 'I have to work late today')),
          w('👥', '開會', 'kāihuì', 'to have a meeting', p('等一下要開會', 'děng yíxià yào kāihuì', 'I have a meeting in a bit')),
          w('📧', '電子郵件', 'diànzǐ yóujiàn', 'email', p('寄電子郵件', 'jì diànzǐ yóujiàn', 'to send an email')),
          w('📊', '報告', 'bàogào', 'report; presentation', p('做報告', 'zuò bàogào', 'to give a presentation')),
          w('✈️', '出差', 'chūchāi', 'business trip', p('去出差', 'qù chūchāi', 'to go on a business trip')),
          w('🤝', '客戶', 'kèhù', 'client', p('見客戶', 'jiàn kèhù', 'to meet a client')),
          w('☕', '休息', 'xiūxí', 'to take a break', p('休息一下', 'xiūxí yíxià', 'to take a short break')),
          w('🍱', '便當', 'biàndāng', 'lunch box', p('吃便當', 'chī biàndāng', 'to eat a lunch box')),
        ],
      },
      {
        title: '同事',
        english: 'People at work',
        words: [
          w('👔', '老闆', 'lǎobǎn', 'boss', p('我的老闆', 'wǒ de lǎobǎn', 'my boss')),
          w('👩‍💼', '經理', 'jīnglǐ', 'manager', p('王經理', 'Wáng jīnglǐ', 'Manager Wang')),
          w('🧑‍💼', '同事', 'tóngshì', 'colleague', p('我的同事', 'wǒ de tóngshì', 'my colleague')),
          w('📋', '祕書', 'mìshū', 'secretary', p('問祕書', 'wèn mìshū', 'to ask the secretary')),
          w('🎓', '實習生', 'shíxíshēng', 'intern', p('新來的實習生', 'xīn lái de shíxíshēng', 'the new intern')),
        ],
      },
    ],
    sentences: [
      p('我在辦公室上班。', 'Wǒ zài bàngōngshì shàngbān.', 'I work in an office.'),
      p('我等一下要開會。', 'Wǒ děng yíxià yào kāihuì.', 'I have a meeting in a bit.'),
      p('印表機壞了。', 'Yìnbiǎojī huài le.', 'The printer\'s broken.'),
      p('你今天要加班嗎？', 'Nǐ jīntiān yào jiābān ma?', 'Do you have to work late today?'),
      p('我明天要去出差。', 'Wǒ míngtiān yào qù chūchāi.', 'I\'m going on a business trip tomorrow.'),
      p('下班以後要不要一起去吃飯？', 'Xiàbān yǐhòu yào búyào yìqǐ qù chīfàn?', 'Do you want to get dinner together after work?'),
    ],
  },
  {
    id: 'clothes',
    title: '衣服',
    pinyin: 'yīfú',
    english: 'Clothes',
    picture: '👕',
    summary: 'Clothes, shoes and accessories with their measure words (件, 條, 雙…), from Lesson 8.',
    groups: [
      {
        title: '上衣和外套',
        english: 'Tops, coats and suits',
        note: 'Most clothes use 件 jiàn: 一件衣服. A suit is a set, so it takes 套 tào: 一套西裝.',
        words: [
          w('👕', '衣服', 'yīfú', 'clothes', p('一件衣服', 'yí jiàn yīfú', 'a piece of clothing')),
          w('🎽', 'T恤', 'T-xù', 'T-shirt', p('一件T恤', 'yí jiàn T-xù', 'a T-shirt')),
          w('👚', '襯衫', 'chènshān', 'shirt; blouse', p('一件襯衫', 'yí jiàn chènshān', 'a shirt')),
          w('🧶', '毛衣', 'máoyī', 'jumper; sweater', p('一件毛衣', 'yí jiàn máoyī', 'a jumper')),
          w('🧥', '外套', 'wàitào', 'coat; jacket', p('一件外套', 'yí jiàn wàitào', 'a coat')),
          w('👗', '洋裝', 'yángzhuāng', 'dress', p('一件洋裝', 'yí jiàn yángzhuāng', 'a dress')),
          w('🩱', '泳衣', 'yǒngyī', 'swimsuit', p('一件泳衣', 'yí jiàn yǒngyī', 'a swimsuit')),
          w('🤵', '西裝', 'xīzhuāng', 'men\'s suit', p('一套西裝', 'yí tào xīzhuāng', 'a suit')),
        ],
      },
      {
        title: '褲子和裙子',
        english: 'Trousers, skirts and other long things',
        note: '條 tiáo is for long, soft things: trousers, skirts, ties and scarves.',
        words: [
          w('👖', '褲子', 'kùzi', 'trousers', p('一條褲子', 'yì tiáo kùzi', 'a pair of trousers')),
          w('🤠', '牛仔褲', 'niúzǎikù', 'jeans (literally "cowboy trousers")', p('一條牛仔褲', 'yì tiáo niúzǎikù', 'a pair of jeans')),
          w('🩳', '短褲', 'duǎnkù', 'shorts', p('一條短褲', 'yì tiáo duǎnkù', 'a pair of shorts')),
          w('💃', '裙子', 'qúnzi', 'skirt', p('一條裙子', 'yì tiáo qúnzi', 'a skirt')),
          w('👔', '領帶', 'lǐngdài', 'tie', p('一條領帶', 'yì tiáo lǐngdài', 'a tie')),
          w('🧣', '圍巾', 'wéijīn', 'scarf', p('一條圍巾', 'yì tiáo wéijīn', 'a scarf')),
        ],
      },
      {
        title: '鞋子和配件',
        english: 'Shoes and accessories',
        note: 'Pairs take 雙 shuāng, hats take 頂 dǐng, glasses take 副 fù and watches take 支 zhī. You 穿 chuān (wear) clothes, shoes and socks, but you 戴 dài (put on) hats, glasses, watches and gloves.',
        words: [
          w('👞', '鞋子', 'xiézi', 'shoes', p('一雙鞋子', 'yì shuāng xiézi', 'a pair of shoes')),
          w('👟', '運動鞋', 'yùndòngxié', 'trainers', p('穿運動鞋', 'chuān yùndòngxié', 'to wear trainers')),
          w('👠', '高跟鞋', 'gāogēnxié', 'high heels', p('一雙高跟鞋', 'yì shuāng gāogēnxié', 'a pair of high heels')),
          w('🧦', '襪子', 'wàzi', 'socks', p('一雙襪子', 'yì shuāng wàzi', 'a pair of socks')),
          w('🧤', '手套', 'shǒutào', 'gloves', p('戴手套', 'dài shǒutào', 'to wear gloves')),
          w('🧢', '帽子', 'màozi', 'hat; cap', p('一頂帽子', 'yì dǐng màozi', 'a hat')),
          w('👓', '眼鏡', 'yǎnjìng', 'glasses', p('一副眼鏡', 'yí fù yǎnjìng', 'a pair of glasses')),
          w('⌚', '手錶', 'shǒubiǎo', 'watch', p('一支手錶', 'yì zhī shǒubiǎo', 'a watch')),
          w('👜', '包包', 'bāobāo', 'handbag', p('一個包包', 'yí ge bāobāo', 'a handbag')),
        ],
      },
      {
        title: '讚美衣服',
        english: 'Complimenting clothes',
        note: 'From Lesson 8: 這 + measure word + thing + 真 + compliment, e.g. 這件衣服真好看。',
        words: [
          w('👍', '好看', 'hǎokàn', 'nice-looking', p('這件衣服真好看', 'zhè jiàn yīfú zhēn hǎokàn', 'these clothes look great')),
          w('🌸', '漂亮', 'piàoliang', 'beautiful', p('這條裙子真漂亮', 'zhè tiáo qúnzi zhēn piàoliang', 'this skirt is beautiful')),
          w('🕶️', '時髦', 'shímáo', 'fashionable', p('這副眼鏡真時髦', 'zhè fù yǎnjìng zhēn shímáo', 'these glasses are so stylish')),
          w('😎', '酷', 'kù', 'cool', p('這雙鞋子真酷', 'zhè shuāng xiézi zhēn kù', 'these shoes are so cool')),
          w('✨', '挺', 'tǐng', 'well-pressed; sharp', p('這套西裝真挺', 'zhè tào xīzhuāng zhēn tǐng', 'this suit is really sharp')),
          w('🆕', '新', 'xīn', 'new', p('這是新衣服嗎？', 'zhè shì xīn yīfú ma?', 'are these new clothes?')),
        ],
      },
    ],
    sentences: [
      p('你這件衣服真好看。', 'Nǐ zhè jiàn yīfú zhēn hǎokàn.', 'Your clothes are so nice.'),
      p('這雙鞋子多少錢？', 'Zhè shuāng xiézi duōshǎo qián?', 'How much are these shoes?'),
      p('我可以試穿嗎？', 'Wǒ kěyǐ shìchuān ma?', 'Can I try it on?'),
      p('有沒有大一點的？', 'Yǒu méiyǒu dà yìdiǎn de?', 'Do you have a bigger one?'),
      p('外面很冷，多穿一件外套吧。', 'Wàimiàn hěn lěng, duō chuān yí jiàn wàitào ba.', 'It\'s cold outside, put a coat on.'),
      p('我們去士林夜市買衣服吧！', 'Wǒmen qù Shìlín yèshì mǎi yīfú ba!', 'Let\'s go to Shilin Night Market to buy clothes!'),
    ],
  },
  {
    id: 'colours',
    title: '顏色',
    pinyin: 'yánsè',
    english: 'Colours',
    picture: '🎨',
    summary: 'The main colours, light and dark shades, and colour words you will meet around Taiwan.',
    groups: [
      {
        title: '基本顏色',
        english: 'Main colours',
        note: 'Each colour ends in 色 sè (colour). Add 的 de before a thing: 紅色的衣服 (red clothes).',
        words: [
          w('🔴', '紅色', 'hóngsè', 'red', p('紅色的衣服', 'hóngsè de yīfú', 'red clothes')),
          w('🟠', '橘色', 'júsè', 'orange', p('橘色的貓', 'júsè de māo', 'an orange cat')),
          w('🟡', '黃色', 'huángsè', 'yellow', p('黃色的花', 'huángsè de huā', 'yellow flowers')),
          w('🟢', '綠色', 'lǜsè', 'green', p('綠色的樹', 'lǜsè de shù', 'green trees')),
          w('🔵', '藍色', 'lánsè', 'blue', p('藍色的襯衫', 'lánsè de chènshān', 'a blue shirt')),
          w('🟣', '紫色', 'zǐsè', 'purple', p('紫色的裙子', 'zǐsè de qúnzi', 'a purple skirt')),
          w('🩷', '粉紅色', 'fěnhóngsè', 'pink', p('粉紅色的包包', 'fěnhóngsè de bāobāo', 'a pink handbag')),
          w('🟤', '咖啡色', 'kāfēisè', 'brown (coffee colour)', p('咖啡色的鞋子', 'kāfēisè de xiézi', 'brown shoes')),
          w('⚫', '黑色', 'hēisè', 'black', p('黑色的褲子', 'hēisè de kùzi', 'black trousers')),
          w('⚪', '白色', 'báisè', 'white', p('白色的襪子', 'báisè de wàzi', 'white socks')),
          w('🩶', '灰色', 'huīsè', 'grey', p('灰色的外套', 'huīsè de wàitào', 'a grey coat')),
        ],
      },
      {
        title: '深淺和其他',
        english: 'Shades and more',
        note: 'Put 深 shēn (deep, dark) or 淺 qiǎn (shallow, light) in front of any colour: 深綠色 is dark green, 淺綠色 is light green.',
        words: [
          w('🌌', '深藍色', 'shēnlánsè', 'dark blue', p('深藍色的西裝', 'shēnlánsè de xīzhuāng', 'a dark blue suit')),
          w('🩵', '淺藍色', 'qiǎnlánsè', 'light blue', p('淺藍色的牛仔褲', 'qiǎnlánsè de niúzǎikù', 'light blue jeans')),
          w('🥇', '金色', 'jīnsè', 'gold', p('金色的手錶', 'jīnsè de shǒubiǎo', 'a gold watch')),
          w('🥈', '銀色', 'yínsè', 'silver', p('銀色的車', 'yínsè de chē', 'a silver car')),
          w('🌈', '彩色', 'cǎisè', 'colourful; in colour', p('彩色鉛筆', 'cǎisè qiānbǐ', 'coloured pencils')),
        ],
      },
      {
        title: '生活中的顏色',
        english: 'Colours in daily life',
        note: 'In set words like these the colour drops its 色: 紅燈, not 紅色燈.',
        words: [
          w('🧧', '紅包', 'hóngbāo', 'red envelope (gift money)', p('包紅包', 'bāo hóngbāo', 'to give a red envelope')),
          w('🛑', '紅燈', 'hóngdēng', 'red light', p('紅燈停', 'hóngdēng tíng', 'stop on red')),
          w('🚦', '綠燈', 'lǜdēng', 'green light', p('綠燈了', 'lǜdēng le', 'the light\'s gone green')),
          w('🚕', '小黃', 'xiǎohuáng', 'taxi (Taiwan nickname, "little yellow")', p('坐小黃', 'zuò xiǎohuáng', 'to take a taxi')),
          w('☕', '黑咖啡', 'hēi kāfēi', 'black coffee', p('一杯黑咖啡', 'yì bēi hēi kāfēi', 'a black coffee')),
          w('🍚', '白飯', 'báifàn', 'plain white rice', p('一碗白飯', 'yì wǎn báifàn', 'a bowl of rice')),
        ],
      },
    ],
    sentences: [
      p('你喜歡什麼顏色？', 'Nǐ xǐhuān shénme yánsè?', 'What colour do you like?'),
      p('我最喜歡藍色。', 'Wǒ zuì xǐhuān lánsè.', 'I like blue best.'),
      p('這是什麼顏色？', 'Zhè shì shénme yánsè?', 'What colour is this?'),
      p('有沒有別的顏色？', 'Yǒu méiyǒu bié de yánsè?', 'Do you have it in another colour?'),
      p('我要黑色的。', 'Wǒ yào hēisè de.', 'I\'d like the black one.'),
      p('這個顏色很適合你。', 'Zhège yánsè hěn shìhé nǐ.', 'This colour really suits you.'),
    ],
  },
  {
    id: 'animals',
    title: '動物',
    pinyin: 'dòngwù',
    english: 'Animals',
    picture: '🐼',
    summary: 'The 12 Chinese New Year animals in order, plus pets, wild animals, sea life and insects.',
    groups: [
      {
        title: '十二生肖',
        english: 'The 12 Chinese New Year animals',
        note: 'In zodiac order. 屬 shǔ means "to be born in the year of". The year starts at Chinese New Year, so if your birthday is in January or early February, you may be the animal before.',
        words: [
          w('🐀', '鼠', 'shǔ', 'rat', p('屬鼠', 'shǔ shǔ', 'born in a Rat year: 1984, 1996, 2008')),
          w('🐂', '牛', 'niú', 'ox; cow', p('屬牛', 'shǔ niú', 'born in an Ox year: 1985, 1997, 2009')),
          w('🐅', '虎', 'hǔ', 'tiger', p('屬虎', 'shǔ hǔ', 'born in a Tiger year: 1986, 1998, 2010')),
          w('🐇', '兔', 'tù', 'rabbit', p('屬兔', 'shǔ tù', 'born in a Rabbit year: 1987, 1999, 2011')),
          w('🐉', '龍', 'lóng', 'dragon', p('屬龍', 'shǔ lóng', 'born in a Dragon year: 1988, 2000, 2012')),
          w('🐍', '蛇', 'shé', 'snake', p('屬蛇', 'shǔ shé', 'born in a Snake year: 1989, 2001, 2013')),
          w('🐎', '馬', 'mǎ', 'horse', p('屬馬', 'shǔ mǎ', 'born in a Horse year: 1990, 2002, 2014')),
          w('🐐', '羊', 'yáng', 'goat; sheep', p('屬羊', 'shǔ yáng', 'born in a Goat year: 1991, 2003, 2015')),
          w('🐒', '猴', 'hóu', 'monkey', p('屬猴', 'shǔ hóu', 'born in a Monkey year: 1992, 2004, 2016')),
          w('🐓', '雞', 'jī', 'rooster; chicken', p('屬雞', 'shǔ jī', 'born in a Rooster year: 1993, 2005, 2017')),
          w('🐕', '狗', 'gǒu', 'dog', p('屬狗', 'shǔ gǒu', 'born in a Dog year: 1994, 2006, 2018')),
          w('🐖', '豬', 'zhū', 'pig', p('屬豬', 'shǔ zhū', 'born in a Pig year: 1995, 2007, 2019')),
        ],
      },
      {
        title: '寵物和小動物',
        english: 'Pets and small animals',
        note: 'Most animals use the measure word 隻 zhī. Fish take 條 tiáo, like other long things. In everyday speech, many short names gain a syllable: 兔 becomes 兔子.',
        words: [
          w('🐈', '貓', 'māo', 'cat', p('一隻貓', 'yì zhī māo', 'a cat')),
          w('🐶', '小狗', 'xiǎogǒu', 'puppy', p('一隻小狗', 'yì zhī xiǎogǒu', 'a puppy')),
          w('🐰', '兔子', 'tùzi', 'rabbit (everyday word)', p('一隻兔子', 'yì zhī tùzi', 'a rabbit')),
          w('🐹', '倉鼠', 'cāngshǔ', 'hamster', p('養倉鼠', 'yǎng cāngshǔ', 'to keep a hamster')),
          w('🐦', '鳥', 'niǎo', 'bird', p('一隻鳥', 'yì zhī niǎo', 'a bird')),
          w('🐢', '烏龜', 'wūguī', 'turtle', p('一隻烏龜', 'yì zhī wūguī', 'a turtle')),
          w('🐟', '魚', 'yú', 'fish', p('一條魚', 'yì tiáo yú', 'a fish')),
          w('🦆', '鴨子', 'yāzi', 'duck', p('一隻鴨子', 'yì zhī yāzi', 'a duck')),
        ],
      },
      {
        title: '野生動物',
        english: 'Wild animals',
        note: 'Several names describe the animal: 長頸鹿 is "long-neck deer" and 熊貓 is "bear cat". In Taiwan you will also hear 貓熊 māoxióng for panda.',
        words: [
          w('🐯', '老虎', 'lǎohǔ', 'tiger (everyday word)', p('一隻老虎', 'yì zhī lǎohǔ', 'a tiger')),
          w('🦁', '獅子', 'shīzi', 'lion', p('一隻獅子', 'yì zhī shīzi', 'a lion')),
          w('🐘', '大象', 'dàxiàng', 'elephant', p('一頭大象', 'yì tóu dàxiàng', 'an elephant')),
          w('🐵', '猴子', 'hóuzi', 'monkey (everyday word)', p('一隻猴子', 'yì zhī hóuzi', 'a monkey')),
          w('🐼', '熊貓', 'xióngmāo', 'panda', p('可愛的熊貓', 'kě\'ài de xióngmāo', 'a cute panda')),
          w('🐻', '台灣黑熊', 'Táiwān hēixióng', 'Formosan black bear', p('一隻台灣黑熊', 'yì zhī Táiwān hēixióng', 'a Formosan black bear')),
          w('🦒', '長頸鹿', 'chángjǐnglù', 'giraffe', p('一隻長頸鹿', 'yì zhī chángjǐnglù', 'a giraffe')),
          w('🦊', '狐狸', 'húlí', 'fox', p('一隻狐狸', 'yì zhī húlí', 'a fox')),
        ],
      },
      {
        title: '海洋動物和昆蟲',
        english: 'Sea life and insects',
        note: '海 hǎi means sea, so 海豚 is a "sea piglet": 豚 is an old word for a small pig.',
        words: [
          w('🐬', '海豚', 'hǎitún', 'dolphin', p('看海豚', 'kàn hǎitún', 'to watch dolphins')),
          w('🐋', '鯨魚', 'jīngyú', 'whale', p('一隻鯨魚', 'yì zhī jīngyú', 'a whale')),
          w('🦈', '鯊魚', 'shāyú', 'shark', p('一條鯊魚', 'yì tiáo shāyú', 'a shark')),
          w('🐙', '章魚', 'zhāngyú', 'octopus', p('一隻章魚', 'yì zhī zhāngyú', 'an octopus')),
          w('🦋', '蝴蝶', 'húdié', 'butterfly', p('漂亮的蝴蝶', 'piàoliang de húdié', 'a beautiful butterfly')),
          w('🐝', '蜜蜂', 'mìfēng', 'bee', p('一隻蜜蜂', 'yì zhī mìfēng', 'a bee')),
          w('🦟', '蚊子', 'wénzi', 'mosquito', p('好多蚊子', 'hǎo duō wénzi', 'so many mosquitoes')),
          w('🪳', '蟑螂', 'zhāngláng', 'cockroach', p('一隻蟑螂', 'yì zhī zhāngláng', 'a cockroach')),
        ],
      },
    ],
    sentences: [
      p('你屬什麼？', 'Nǐ shǔ shénme?', 'What\'s your Chinese zodiac animal?'),
      p('我屬龍。', 'Wǒ shǔ lóng.', 'I was born in the year of the Dragon.'),
      p('二〇二七年是羊年。', 'Èr líng èr qī nián shì yángnián.', '2027 is the year of the Goat.'),
      p('新年快樂！恭喜發財！', 'Xīnnián kuàilè! Gōngxǐ fācái!', 'Happy New Year! Wishing you wealth!'),
      p('你有養寵物嗎？', 'Nǐ yǒu yǎng chǒngwù ma?', 'Do you have any pets?'),
      p('你最喜歡什麼動物？', 'Nǐ zuì xǐhuān shénme dòngwù?', 'What\'s your favourite animal?'),
    ],
  },
]
