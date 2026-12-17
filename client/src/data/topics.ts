// Picture vocabulary: words grouped by topic, each with a picture (an emoji, so it works offline and on any phone)
// and, where it helps, the phrase you'd actually say ("play basketball" is 打籃球, but "play football" is 踢足球).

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
]
