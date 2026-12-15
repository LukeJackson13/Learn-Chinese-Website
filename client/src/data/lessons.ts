// Textbook lessons for pronunciation practice, copied from 我會說華語 (I Can Speak Chinese) books 1 and 2.
// Pinyin follows the books, including their word grouping and Taiwan pronunciations.

export interface DialogueLine {
  speaker: string
  hanzi: string
  pinyin: string
  english: string
}

export interface DialogueScene {
  title: string
  lines: DialogueLine[]
}

export interface PracticeWord {
  hanzi: string
  pinyin: string
  english: string
  // What to send to the speech voice when it can't read `hanzi` itself: a common character with the same sound.
  say?: string
}

// A headword (like 豬 zhū) and words built from it, a themed word list (like drinks), or a labelled drill.
export interface WordGroup {
  head?: PracticeWord
  label?: string
  words: PracticeWord[]
}

export interface FamilyMember extends PracticeWord {
  image: string
}

// One parent's side of the family: grandparents, the parent's brothers and sisters, and the parent.
export interface FamilySide {
  label: string
  grandparents: FamilyMember[]
  relatives: FamilyMember[]
  parent: FamilyMember
}

export interface FamilyTree {
  title: PracticeWord
  sides: FamilySide[]
  children: FamilyMember[]
}

export interface PracticeSection {
  title: string
  english: string
  description: string
  examples?: PracticeWord[]
  scenes?: DialogueScene[]
  groups: WordGroup[]
}

export interface Lesson {
  id: string
  book: number
  number: number
  title: string
  pinyin: string
  english: string
  scenes: DialogueScene[]
  familyTree?: FamilyTree
  practice?: PracticeSection[]
}

const line = (speaker: string, hanzi: string, pinyin: string, english: string): DialogueLine => ({ speaker, hanzi, pinyin, english })
const word = (hanzi: string, pinyin: string, english: string): PracticeWord => ({ hanzi, pinyin, english })
const member = (hanzi: string, pinyin: string, english: string, image: string): FamilyMember =>
  ({ hanzi, pinyin, english, image: `/images/family/${image}.png` })

export const bookTitle = (book: number) => `我會說華語 ${book}`

export const lessons: Lesson[] = [
  {
    id: 'book1-2',
    book: 1,
    number: 2,
    title: '在餐廳',
    pinyin: 'zài cāntīng',
    english: 'At the restaurant',
    scenes: [
      {
        title: 'Ordering a drink',
        lines: [
          line('服務生', '請問，你要喝什麼？', 'Qǐngwèn, nǐ yào hē shénme?', 'Excuse me. What would you like to drink?'),
          line('客人', '我要喝咖啡。', 'Wǒ yào hē kāfēi.', 'I\'d like a cup of coffee.'),
        ],
      },
    ],
    practice: [
      {
        title: '語音練習',
        english: 'Pronunciation',
        description: 'Four key characters and the words built from them. Click a word to hear it.',
        groups: [
          {
            head: word('豬', 'zhū', 'pig'),
            words: [
              word('豬肉', 'zhūròu', 'pork'),
              word('大豬', 'dà zhū', 'big pig'),
              word('小豬', 'xiǎo zhū', 'piggy'),
              word('豬排', 'zhūpái', 'pork chop'),
              word('豬腳', 'zhū jiǎo', 'pork knuckle'),
              word('豬耳朵', 'zhū ěrduo', 'roasted pork ears'),
            ],
          },
          {
            head: word('吃', 'chī', 'to eat'),
            words: [
              word('吃飯', 'chīfàn', 'to have a meal'),
              word('吃麵', 'chī miàn', 'to eat noodles'),
              word('吃水餃', 'chī shuǐjiǎo', 'to eat dumplings'),
              word('吃肉', 'chī ròu', 'to eat meat'),
              word('吃菜', 'chī cài', 'to eat vegetables'),
              word('吃素', 'chīsù', 'to be vegetarian'),
            ],
          },
          {
            head: word('雞', 'jī', 'chicken'),
            words: [
              word('雞蛋', 'jīdàn', 'egg'),
              word('雞腿', 'jītuǐ', 'chicken drumstick'),
              word('雞肉', 'jīròu', 'chicken (meat)'),
              word('雞排', 'jīpái', 'chicken cutlet'),
              word('雞腳', 'jījiǎo', 'chicken feet'),
              word('小雞', 'xiǎojī', 'chick'),
            ],
          },
          {
            head: word('請', 'qǐng', 'please'),
            words: [
              word('請問', 'qǐngwèn', 'May I ask…'),
              word('請進', 'qǐngjìn', 'Please come in.'),
              word('請坐', 'qǐng zuò', 'Please have a seat.'),
              word('請慢用', 'qǐng màn yòng', 'Enjoy your meal.'),
              word('請說慢一點', 'qǐng shuō màn yì diǎn', 'Would you speak more slowly?'),
              word('請再說一次', 'qǐng zài shuō yí cì', 'Could you repeat that, please?'),
            ],
          },
        ],
      },
      {
        title: '情境練習',
        english: 'Situational practice',
        description: 'Swap words from these lists into the sentence pattern to make your own sentences.',
        examples: [
          word('他喜歡喝可樂，他不吃豬肉。', 'Tā xǐhuān hē kělè, tā bù chī zhūròu.', 'He likes Coke, and he doesn\'t eat pork.'),
        ],
        groups: [
          {
            head: word('代名詞', 'dàimíngcí', 'pronouns'),
            words: [
              word('我', 'wǒ', 'I'),
              word('你', 'nǐ', 'you'),
              word('他／她', 'tā', 'he / she'),
              word('我們', 'wǒmen', 'we'),
              word('你們', 'nǐmen', 'you (plural)'),
              word('他們', 'tāmen', 'they'),
            ],
          },
          {
            head: word('飲料', 'yǐnliào', 'drinks'),
            words: [
              word('水', 'shuǐ', 'water'),
              word('茶', 'chá', 'tea'),
              word('牛奶', 'niúnǎi', 'milk'),
              word('汽水', 'qìshuǐ', 'soft drink'),
              word('果汁', 'guǒzhī', 'juice'),
              word('杏仁茶', 'xìngrén chá', 'almond tea'),
            ],
          },
          {
            head: word('食物', 'shíwù', 'food'),
            words: [
              word('牛肉', 'niúròu', 'beef'),
              word('羊肉', 'yángròu', 'lamb'),
              word('蝦子', 'xiāzi', 'shrimp'),
              word('雞肉', 'jīròu', 'chicken'),
              word('魚', 'yú', 'fish'),
              word('花生', 'huāshēng', 'peanut'),
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'book1-3',
    book: 1,
    number: 3,
    title: '我的家',
    pinyin: 'wǒ de jiā',
    english: 'My family',
    scenes: [
      {
        title: 'Talking about our families',
        lines: [
          line('同學', '請問，你家有幾個人？', 'Qǐngwèn, nǐ jiā yǒu jǐ ge rén?', 'How many people are there in your family?'),
          line('朋友', '我家有五個人。（我家有）爸爸、媽媽、弟弟、妹妹和我。我是老大。', 'Wǒ jiā yǒu wǔ ge rén. (Wǒ jiā yǒu) Bàba, māma, dìdi, mèimei hàn wǒ. Wǒ shì lǎodà.', 'There are five people in my family: my dad, mom, brother, sister and I. I am the first-born.'),
          line('同學', '你有幾個叔叔？', 'Nǐ yǒu jǐ ge shúshu?', 'How many uncles do you have?'),
          line('朋友', '（我）（有）一個（叔叔）。', '(Wǒ) (yǒu) yí ge (shúshu).', 'I have one.'),
          line('同學', '（你）（有）幾個姑姑？', '(Nǐ) (yǒu) jǐ ge gūgu?', 'How many aunts do you have?'),
          line('朋友', '我沒有姑姑。', 'Wǒ méiyǒu gūgu.', 'I don\'t have any aunts.'),
        ],
      },
    ],
    familyTree: {
      title: word('親屬稱謂', 'qīnshǔ chēngwèi', 'what to call your relatives'),
      sides: [
        {
          label: 'Dad\'s side',
          grandparents: [
            member('爺爺', 'yéye', 'grandfather (dad\'s father)', 'yeye'),
            member('奶奶', 'nǎinai', 'grandmother (dad\'s mother)', 'nainai'),
          ],
          relatives: [
            member('伯伯', 'bóbo', 'uncle (older than your father)', 'bobo'),
            member('叔叔', 'shúshu', 'uncle (younger than your father)', 'shushu'),
            member('姑姑', 'gūgu', 'aunt (father\'s sister)', 'gugu'),
          ],
          parent: member('爸爸', 'bàba', 'dad', 'baba'),
        },
        {
          label: 'Mom\'s side',
          grandparents: [
            member('外公', 'wàigōng', 'grandfather (mom\'s father)', 'waigong'),
            member('外婆', 'wàipó', 'grandmother (mom\'s mother)', 'waipo'),
          ],
          relatives: [
            member('舅舅', 'jiùjiu', 'uncle (mother\'s brother)', 'jiujiu'),
            member('阿姨', 'āyí', 'aunt (mother\'s sister)', 'ayi'),
          ],
          parent: member('媽媽', 'māma', 'mom', 'mama'),
        },
      ],
      children: [
        member('哥哥', 'gēge', 'older brother', 'gege'),
        member('姐姐', 'jiějie', 'older sister', 'jiejie'),
        member('我', 'wǒ', 'I, me', 'wo'),
        member('弟弟', 'dìdi', 'younger brother', 'didi'),
        member('妹妹', 'mèimei', 'younger sister', 'meimei'),
      ],
    },
    practice: [
      {
        title: '情境練習',
        english: 'Situational practice',
        description: 'Describe your own family: swap in the right number, family members and birth order.',
        examples: [
          word('我家有七個人，爺爺、奶奶、爸爸、媽媽、姐姐、哥哥和我。我是老么。', 'Wǒ jiā yǒu qī ge rén, yéye, nǎinai, bàba, māma, jiějie, gēge hàn wǒ. Wǒ shì lǎoyāo.', 'There are seven people in my family: my grandfather, grandmother, dad, mom, sister, brother and I. I am the youngest.'),
        ],
        groups: [
          {
            head: word('數字', 'shùzì', 'numbers'),
            words: [
              word('一', 'yī', 'one'),
              word('二', 'èr', 'two'),
              word('三', 'sān', 'three'),
              word('四', 'sì', 'four'),
              word('五', 'wǔ', 'five'),
              word('六', 'liù', 'six'),
              word('七', 'qī', 'seven'),
              word('八', 'bā', 'eight'),
              word('九', 'jiǔ', 'nine'),
              word('十', 'shí', 'ten'),
            ],
          },
          {
            head: word('排行', 'páiháng', 'birth order'),
            words: [
              word('老大', 'lǎodà', 'first-born, eldest child'),
              word('老二', 'lǎo\'èr', 'second-born'),
              word('老三', 'lǎosān', 'third-born'),
              word('老四', 'lǎosì', 'fourth-born'),
              word('老五', 'lǎowǔ', 'fifth-born'),
              word('老么', 'lǎoyāo', 'youngest child'),
            ],
          },
        ],
      },
      {
        title: '語音練習',
        english: 'Pronunciation: neutral tone',
        description: 'Most family words repeat a character, and the second one is neutral tone: short, light and unstressed. Practise it after each of the four tones.',
        groups: [
          {
            label: '1st tone + neutral  ˉ + ·',
            words: [
              word('媽媽', 'māma', 'mother'),
              word('哥哥', 'gēge', 'older brother'),
              word('姑姑', 'gūgu', 'aunt (father\'s sister)'),
            ],
          },
          {
            label: '2nd tone + neutral  ˊ + ·',
            words: [
              word('爺爺', 'yéye', 'grandfather'),
              word('伯伯', 'bóbo', 'uncle (older than your father)'),
              word('叔叔', 'shúshu', 'uncle (younger than your father)'),
            ],
          },
          {
            label: '3rd tone + neutral  ˇ + ·',
            words: [
              word('姐姐', 'jiějie', 'older sister'),
              word('嬸嬸', 'shěnshen', 'aunt (wife of your father\'s younger brother)'),
            ],
          },
          {
            label: '4th tone + neutral  ˋ + ·',
            words: [
              word('爸爸', 'bàba', 'father'),
              word('舅舅', 'jiùjiu', 'uncle (mother\'s brother)'),
              word('弟弟', 'dìdi', 'younger brother'),
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'book1-4',
    book: 1,
    number: 4,
    title: '跟朋友打招呼',
    pinyin: 'gēn péngyǒu dǎ zhāohū',
    english: 'Greeting friends',
    scenes: [
      {
        title: 'Have you eaten?',
        lines: [
          line('同學', '你吃飯了嗎？', 'Nǐ chīfànle ma?', 'Have you eaten?'),
          line('朋友', '還沒。', 'Hái méi.', 'Not yet.'),
          line('同學', '要不要一起去吃？', 'Yào bú yào yìqǐ qù chī?', 'Do you want to get something to eat with me?'),
          line('朋友', '好啊！', 'Hǎo a!', 'Sure!'),
        ],
      },
    ],
    practice: [
      {
        title: '情境練習',
        english: 'Situational practice',
        description: 'The same greeting works for anything: swap a word from 吃, 買 or 看 into 你…了嗎？ and 要不要一起去…？',
        scenes: [
          {
            title: 'Buying a book',
            lines: [
              line('A', '你買書了嗎？', 'Nǐ mǎi shū le ma?', 'Have you bought the book?'),
              line('B', '還沒。', 'Hái méi.', 'Not yet.'),
              line('A', '要不要一起去買？', 'Yào bú yào yìqǐ qù mǎi?', 'Do you want to go and buy it together?'),
              line('B', '好啊！', 'Hǎo a!', 'Sure!'),
            ],
          },
          {
            title: 'The book fair',
            lines: [
              line('A', '你看書展了嗎？', 'Nǐ kàn shūzhǎn le ma?', 'Have you been to the book fair?'),
              line('B', '還沒。', 'Hái méi.', 'Not yet.'),
              line('A', '要不要一起去看？', 'Yào bú yào yìqǐ qù kàn?', 'Do you want to go and visit it with me?'),
              line('B', '好啊！', 'Hǎo a!', 'Sure!'),
            ],
          },
          {
            title: 'Signing up',
            lines: [
              line('A', '你報名了嗎？', 'Nǐ bàomíng le ma?', 'Have you signed up?'),
              line('B', '還沒。', 'Hái méi.', 'Not yet.'),
              line('A', '要不要一起去報？', 'Yào bú yào yìqǐ qù bào?', 'Do you want to go and sign up together?'),
              line('B', '好啊！', 'Hǎo a!', 'Sure!'),
            ],
          },
        ],
        groups: [
          {
            head: word('吃', 'chī', 'to eat'),
            words: [
              word('飯', 'fàn', 'rice'),
              word('麵', 'miàn', 'noodles'),
              word('晚飯', 'wǎnfàn', 'dinner'),
              word('早點', 'zǎodiǎn', 'breakfast'),
              word('甜點', 'tiándiǎn', 'dessert'),
              word('水果', 'shuǐguǒ', 'fruit'),
            ],
          },
          {
            head: word('買', 'mǎi', 'to buy'),
            words: [
              word('書', 'shū', 'book'),
              word('牛奶', 'niúnǎi', 'milk'),
              word('麵包', 'miànbāo', 'bread'),
              word('手錶', 'shǒubiǎo', 'watch'),
              word('機票', 'jīpiào', 'airplane ticket'),
              word('電影票', 'diànyǐng piào', 'movie ticket'),
            ],
          },
          {
            head: word('看', 'kàn', 'to see; to watch'),
            words: [
              word('報紙', 'bàozhǐ', 'newspaper'),
              word('球賽', 'qiúsài', 'ball game'),
              word('表演', 'biǎoyǎn', 'performance'),
              word('畫展', 'huàzhǎn', 'art exhibition'),
              word('車展', 'chēzhǎn', 'car exhibition'),
              word('電腦展', 'diànnǎo zhǎn', 'computer exhibition'),
            ],
          },
        ],
      },
      {
        title: '語音練習',
        english: 'Pronunciation: f and h, u and ü',
        description: '飯 fàn and 畫 huà practise the initials f (top teeth on the lower lip) and h (a breathy sound from the back of the throat). 不 bù and 去 qù practise the finals u and ü.',
        groups: [
          {
            head: word('飯', 'fàn', 'meal; rice'),
            words: [
              word('吃飯', 'chīfàn', 'to eat'),
              word('做飯', 'zuòfàn', 'to cook'),
              word('炒飯', 'chǎofàn', 'fried rice'),
              word('菜飯', 'cài fàn', 'steamed rice with minced vegetables'),
              word('飯菜', 'fàncài', 'meal'),
              word('滷肉飯', 'lǔròu fàn', 'stewed pork rice'),
            ],
          },
          {
            head: word('畫', 'huà', 'to paint; painting'),
            words: [
              word('繪畫', 'huìhuà', 'painting; to paint'),
              word('圖畫', 'túhuà', 'picture; painting'),
              word('畫圖', 'huàtú', 'to draw'),
              word('畫畫', 'huàhuà', 'to paint'),
              word('漫畫', 'mànhuà', 'comics'),
              word('動畫', 'dònghuà', 'animation; cartoons'),
            ],
          },
          {
            head: word('不', 'bù / bú', 'no, not (bú before a 4th tone)'),
            words: [
              word('不去', 'bú qù', 'do not go'),
              word('不好', 'bù hǎo', 'not good'),
              word('不行', 'bù xíng', 'not acceptable'),
              word('不能', 'bù néng', 'cannot'),
              word('不可以', 'bù kěyǐ', 'may not'),
              word('不吃', 'bù chī', 'do not eat'),
            ],
          },
          {
            head: word('去', 'qù', 'to go'),
            words: [
              word('去年', 'qùnián', 'last year'),
              word('出去', 'chūqù', 'to go out'),
              word('去旅行', 'qù lǚxíng', 'to travel'),
              word('去學校', 'qù xuéxiào', 'to go to school'),
              word('去醫院', 'qù yīyuàn', 'to go to the hospital'),
              word('你要去哪裡？', 'Nǐ yào qù nǎlǐ?', 'Where are you going?'),
            ],
          },
        ],
      },
      {
        title: '漢語拼音延伸練習',
        english: 'Pinyin practice: u or ü?',
        description: 'Listen for the difference between u (lips rounded, "oo") and ü (say "ee", then round your lips). After j, q, x and y the dots are left off, so 去 qù and 需 xū are really ü sounds.',
        groups: [
          {
            label: 'u after l and n',
            // Some voices skip the rare 滷 on its own, so it's read as its homophone 魯 lǔ.
            words: [{ ...word('滷', 'lǔ', 'stew; braise'), say: '魯' }, word('路', 'lù', 'road'), word('努', 'nǔ', 'effort')],
          },
          {
            label: 'ü after l and n',
            words: [word('旅', 'lǚ', 'travel'), word('綠', 'lǜ', 'green'), word('女', 'nǚ', 'female')],
          },
          {
            label: 'u after zh, ch, sh',
            words: [word('竹', 'zhú', 'bamboo'), word('出', 'chū', 'to go out'), word('書', 'shū', 'book')],
          },
          {
            label: 'ü after q, x, j (written u)',
            words: [word('去', 'qù', 'to go'), word('需', 'xū', 'to need'), word('句', 'jù', 'sentence')],
          },
          {
            label: 'wu: u on its own',
            words: [word('無', 'wú', 'no; nothing'), word('五', 'wǔ', 'five'), word('霧', 'wù', 'mist; fog')],
          },
          {
            label: 'yu: ü on its own',
            words: [word('魚', 'yú', 'fish'), word('雨', 'yǔ', 'rain'), word('玉', 'yù', 'jade')],
          },
        ],
      },
    ],
  },
  {
    id: 'book1-5',
    book: 1,
    number: 5,
    title: '禮貌用語',
    pinyin: 'lǐmào yòngyǔ',
    english: 'Polite expressions',
    scenes: [
      {
        title: 'On a crowded train',
        lines: [line('A', '對不起，借過一下。', 'Duìbùqǐ, jièguò yíxià.', 'Sorry, can I get by?')],
      },
      {
        title: 'Asking the time',
        lines: [line('A', '不好意思，請問現在幾點了？', 'Bùhǎoyìsi, qǐngwèn xiànzài jǐdiǎn le?', 'Excuse me, do you have the time?')],
      },
      {
        title: 'In the lift',
        lines: [line('A', '麻煩（你）幫我按一下十樓。', 'Máfán (nǐ) bāng wǒ àn yíxià shí lóu.', 'Could you press 10 for me?')],
      },
      {
        title: 'Asking the way',
        lines: [line('A', '對不起，請問郵局怎麼走？', 'Duìbùqǐ, qǐngwèn yóujú zěnme zǒu?', 'Excuse me, how do I get to the post office?')],
      },
    ],
    practice: [
      {
        title: '情境練習',
        english: 'Situational practice',
        description: 'Ask the way to a different place, or ask someone to press a different floor.',
        examples: [
          word('對不起，請問圖書館怎麼走？', 'Duìbùqǐ, qǐngwèn túshūguǎn zěnme zǒu?', 'Excuse me, how do I get to the library?'),
          word('麻煩（你）幫我按一下十樓。', 'Máfán (nǐ) bāng wǒ àn yíxià shí lóu.', 'Could you press 10 for me?'),
        ],
        groups: [
          {
            label: 'Places: 請問…怎麼走？',
            words: [
              word('圖書館', 'túshūguǎn', 'library'),
              word('停車場', 'tíngchēchǎng', 'parking lot'),
              word('捷運站', 'jiéyùn zhàn', 'MRT station'),
              word('火車站', 'huǒchēzhàn', 'railway station'),
              word('百貨公司', 'bǎihuò gōngsī', 'department store'),
              word('超級市場', 'chāojíshìchǎng', 'supermarket'),
            ],
          },
          {
            label: 'Floors: 幫我按一下…',
            words: [
              word('一樓', 'yì lóu', 'first floor'),
              word('二樓', 'èr lóu', 'second floor'),
              word('三樓', 'sān lóu', 'third floor'),
              word('四樓', 'sì lóu', 'fourth floor'),
              word('五樓', 'wǔ lóu', 'fifth floor'),
              word('地下一樓', 'dìxià yì lóu', '1st basement'),
              word('地下二樓', 'dìxià èr lóu', '2nd basement'),
            ],
          },
        ],
      },
      {
        title: '語音練習',
        english: 'Pronunciation: j q x and z c s',
        description: '借 jiè, 去 qù and 下 xià practise j, q and x: the tongue lies flat with its tip behind the bottom teeth. 在 zài, 菜 cài and 思 sī practise z, c and s: the tongue tip touches behind the top teeth.',
        groups: [
          {
            head: word('借', 'jiè', 'to lend; to borrow'),
            words: [
              word('借過', 'jièguò', 'to let someone pass'),
              word('借錢', 'jiè qián', 'to borrow or lend money'),
              word('借用', 'jièyòng', 'to borrow'),
              word('借我', 'jiè wǒ', 'to lend me'),
              word('不借', 'bú jiè', 'won\'t lend'),
              word('借書', 'jiè shū', 'to borrow or lend a book'),
            ],
          },
          {
            head: word('去', 'qù', 'to go'),
            words: [
              word('上去', 'shàngqù', 'to go up'),
              word('下去', 'xiàqù', 'to go down'),
              word('回去', 'huíqù', 'to go back'),
              word('走去', 'zǒuqù', 'to go (on foot)'),
              word('過去', 'guòqù', 'to go over (away from the speaker)'),
              word('進去', 'jìnqù', 'to go in'),
            ],
          },
          {
            head: word('下', 'xià', 'down'),
            words: [
              word('下車', 'xià chē', 'to get off (a bus or car)'),
              word('下午', 'xiàwǔ', 'afternoon'),
              word('下課', 'xiàkè', 'to finish class'),
              word('下次', 'xiàcì', 'next time'),
              word('下雨', 'xiàyǔ', 'to rain'),
              word('下班', 'xiàbān', 'to finish work'),
            ],
          },
          {
            head: word('在', 'zài', 'to be at'),
            words: [
              word('不在', 'bú zài', 'to not be at'),
              word('在家', 'zài jiā', 'to be at home'),
              word('現在', 'xiànzài', 'now'),
              word('在哪裡', 'zài nǎlǐ', 'where is…?'),
              word('在這裡', 'zài zhèlǐ', 'to be here'),
              word('在學校', 'zài xuéxiào', 'to be at school'),
            ],
          },
          {
            head: word('菜', 'cài', 'vegetable; dishes'),
            words: [
              word('飯菜', 'fàncài', 'meal'),
              word('菜飯', 'càifàn', 'steamed rice with minced vegetables'),
              word('叫菜', 'jiào cài', 'to order dishes'),
              word('點菜', 'diǎn cài', 'to order food'),
              word('上菜', 'shàngcài', 'to serve the dishes'),
              word('炒菜', 'chǎocài', 'to stir-fry'),
              word('燙青菜', 'tàng qīngcài', 'quick-boiled vegetables'),
            ],
          },
          {
            head: word('思', 'sī', 'to think'),
            words: [
              word('思想', 'sīxiǎng', 'thought'),
              word('思考', 'sīkǎo', 'to consider'),
              word('思念', 'sīniàn', 'to miss (someone or somewhere)'),
              word('思維', 'sīwéi', 'thinking'),
              word('反思', 'fǎnsī', 'to reflect'),
              word('深思', 'shēnsī', 'deep thought'),
            ],
          },
        ],
      },
      {
        title: '漢語拼音延伸練習',
        english: 'Pinyin practice: zi ci si or ji qi xi?',
        description: 'The i sounds different in each row: after z, c and s it\'s a buzz (no "ee"); after j, q and x it\'s a clear "ee".',
        groups: [
          { label: 'z c s + i (a buzz)', words: [word('字', 'zì', 'word; character'), word('詞', 'cí', 'word'), word('絲', 'sī', 'silk')] },
          { label: 'j q x + i ("ee")', words: [word('幾', 'jǐ', 'how much; how many'), word('起', 'qǐ', 'to start'), word('西', 'xī', 'west')] },
        ],
      },
      {
        title: '形似字比較',
        english: 'Look-alike characters',
        description: '不 and 下 look similar, and so do 找 and 我 (找 has an extra stroke on the left). Practise them side by side.',
        groups: [
          {
            head: word('不', 'bù / bú', 'no, not'),
            words: [
              word('不去', 'bú qù', 'to not go'),
              word('不來', 'bù lái', 'to not come'),
              word('不好', 'bù hǎo', 'to be not good'),
              word('不會', 'bú huì', 'to be unable to'),
              word('不行', 'bùxíng', 'to not be doable'),
              word('不可以', 'bù kěyǐ', 'to not be allowed to'),
            ],
          },
          {
            head: word('下', 'xià', 'below'),
            words: [
              word('下去', 'xiàqù', 'to go down'),
              word('下來', 'xiàlái', 'to come down'),
              word('下山', 'xiàshān', 'to go downhill'),
              word('下雨', 'xiàyǔ', 'to rain'),
              word('下車', 'xiàchē', 'to get out of a car'),
              word('下棋', 'xiàqí', 'to play chess'),
            ],
          },
          {
            head: word('找', 'zhǎo', 'to look for'),
            words: [
              word('找人', 'zhǎo rén', 'to look for someone'),
              word('找誰', 'zhǎo shéi', 'to look for whom'),
              word('找他', 'zhǎo tā', 'to look for him / her'),
              word('找爸爸', 'zhǎo bàba', 'to look for father'),
              word('找媽媽', 'zhǎo māma', 'to look for mother'),
              word('找不到', 'zhǎo bú dào', 'to be unable to find'),
            ],
          },
          {
            head: word('我', 'wǒ', 'I'),
            words: [
              word('我的', 'wǒ de', 'mine'),
              word('我家', 'wǒ jiā', 'my home'),
              word('我們', 'wǒmen', 'we, our'),
              word('我爸爸', 'wǒ bàba', 'my father'),
              word('我媽媽', 'wǒ māma', 'my mother'),
              word('我的書', 'wǒ de shū', 'my book'),
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'book1-6',
    book: 1,
    number: 6,
    title: '總複習',
    pinyin: 'zǒng fùxí',
    english: 'Review of lessons 1–5',
    scenes: [
      {
        title: 'Greeting a family friend',
        lines: [
          line('A', '早啊！陳先生。', 'Zǎo a! Chén xiānshēng.', 'Good morning, Mr. Chen!'),
          line('B', '早，叫我Alex就好。', 'Zǎo, jiào wǒ Alex jiù hǎo.', 'Morning, you can just call me Alex.'),
          line('A', 'Alex，你好。', 'Alex, nǐhǎo.', 'Hi, Alex.'),
          line('C', '你要叫「Alex叔叔」或「陳叔叔」，不可以只叫名字。', 'Nǐ yào jiào "Alex shúshu" huò "Chén shúshu", bù kěyǐ zhǐ jiào míngzi.', 'You should call him "Uncle Alex" or "Uncle Chen", you can\'t just call him by his name.'),
        ],
      },
      {
        title: 'Going for dumplings',
        lines: [
          line('A', '你吃飯了嗎？', 'Nǐ chīfàn le ma?', 'Have you eaten yet?'),
          line('B', '還沒。', 'Hái méi.', 'No.'),
          line('A', '我們去吃水餃，好嗎？', 'Wǒmen qù chī shuǐjiǎo, hǎo ma?', 'How about we go get dumplings?'),
          line('B', '好啊！我要吃二十個。', 'Hǎo a! Wǒ yào chī èrshí ge.', 'OK! I want to eat 20.'),
        ],
      },
      {
        title: 'What don\'t you eat?',
        lines: [
          line('A', '要不要一起去吃飯？', 'Yào búyào yìqǐ qù chīfàn?', 'Do you want to go eat together?'),
          line('B', '你想吃什麼？', 'Nǐ xiǎng chī shénme?', 'What do you want to eat?'),
          line('A', '我想吃牛排。', 'Wǒ xiǎng chī niúpái.', 'I want to eat steak.'),
          line('B', '對不起，我不吃牛肉。', 'Duìbùqǐ, wǒ bù chī niúròu.', 'Sorry, I don\'t eat beef.'),
          line('A', '也有雞排、豬排啊！', 'Yě yǒu jīpái, zhūpái a!', 'There are also chicken and pork chops!'),
        ],
      },
    ],
    practice: [
      {
        title: '語音總複習',
        english: 'Pronunciation review',
        description: 'The book asks you to write the pinyin for each picture. Untick "Show pinyin", say each word, then click it to check.',
        groups: [
          {
            label: 'j q x',
            words: [
              word('雞', 'jī', 'chicken'),
              word('橘', 'jú', 'tangerine'),
              word('騎', 'qí', 'to ride'),
              word('去', 'qù', 'to go'),
              word('洗', 'xǐ', 'to wash'),
              word('鬚', 'xū', 'beard'),
            ],
          },
          {
            label: 'zh ch sh r',
            words: [
              word('紙', 'zhǐ', 'paper'),
              word('竹', 'zhú', 'bamboo'),
              word('吃', 'chī', 'to eat'),
              word('出', 'chū', 'to go out'),
              word('獅', 'shī', 'lion'),
              word('樹', 'shù', 'tree'),
              word('日', 'rì', 'sun'),
              word('入', 'rù', 'to enter'),
            ],
          },
          {
            label: 'z c s',
            words: [
              word('紫', 'zǐ', 'purple'),
              word('足', 'zú', 'foot'),
              word('刺', 'cì', 'to prick'),
              word('粗', 'cū', 'thick'),
              word('絲', 'sī', 'silk; thread'),
              word('酥', 'sū', 'crispy'),
            ],
          },
          {
            label: 'y w f h',
            words: [
              word('衣', 'yī', 'clothes'),
              word('舞', 'wǔ', 'to dance'),
              word('魚', 'yú', 'fish'),
              word('髮', 'fà', 'hair'),
              word('飯', 'fàn', 'rice'),
              word('花', 'huā', 'flower'),
              word('喊', 'hǎn', 'to shout'),
            ],
          },
        ],
      },
      {
        title: '易混淆的語音比較',
        english: 'Easily confused sounds',
        description: 'Each pair differs by one sound. Play the two characters, then the two words built from them, and listen for the difference.',
        groups: [
          { label: 'r / l', words: [word('入', 'rù', 'to enter'), word('路', 'lù', 'road'), word('入口', 'rùkǒu', 'entrance'), word('路口', 'lùkǒu', 'intersection')] },
          { label: 'sh / x', words: [word('樹', 'shù', 'tree'), word('畜', 'xù', 'to raise animals'), word('樹木', 'shùmù', 'trees'), word('畜牧', 'xùmù', 'animal husbandry')] },
          { label: 'zh / ch', words: [word('招', 'zhāo', 'to recruit'), word('超', 'chāo', 'to surpass'), word('招生', 'zhāoshēng', 'to enrol students'), word('超生', 'chāoshēng', 'to be reborn')] },
          { label: 's / sh', words: [word('四', 'sì', 'four'), word('是', 'shì', 'to be'), word('老四', 'lǎo sì', 'fourth eldest child'), word('老是', 'lǎoshì', 'always')] },
          { label: 'x / s', words: [word('西', 'xī', 'west'), word('絲', 'sī', 'silk'), word('西瓜', 'xīguā', 'watermelon'), word('絲瓜', 'sīguā', 'loofah')] },
          { label: 'qu / qi', words: [word('去', 'qù', 'to go'), word('汽', 'qì', 'steam'), word('去油', 'qù yóu', 'to degrease'), word('汽油', 'qìyóu', 'petrol')] },
          { label: 'z / j', words: [word('字', 'zì', 'character'), word('記', 'jì', 'to remember'), word('字意', 'zìyì', 'meaning of a word'), word('記憶', 'jìyì', 'memory')] },
          { label: 'j / z', words: [word('幾', 'jǐ', 'how many'), word('紫', 'zǐ', 'purple'), word('幾色', 'jǐ sè', 'how many colours?'), word('紫色', 'zǐsè', 'purple')] },
          { label: 'c / z', words: [word('菜', 'cài', 'vegetables; dishes'), word('在', 'zài', 'to be at'), word('菜場', 'càichǎng', 'food market'), word('在場', 'zàichǎng', 'to be present')] },
          { label: 'zh / j', words: [word('柱', 'zhù', 'pillar'), word('句', 'jù', 'sentence'), word('柱子', 'zhùzi', 'pillar'), word('句子', 'jùzi', 'sentence')] },
          { label: 'f / h', words: [word('飯', 'fàn', 'rice'), word('換', 'huàn', 'to exchange'), word('飯錢', 'fànqián', 'money for food'), word('換錢', 'huàn qián', 'to change money')] },
          { label: 'f / h', words: [word('發', 'fā', 'to send out'), word('花', 'huā', 'flower'), word('發生', 'fāshēng', 'to happen'), word('花生', 'huāshēng', 'peanut')] },
        ],
      },
      {
        title: '短語跟讀練習',
        english: 'Tongue twisters',
        description: 'Listen, then read along. Try them slowly first, then at normal speed.',
        examples: [
          word('早上起床做早操。', 'Zǎoshang qǐchuáng zuò zǎocāo.', 'Get up in the morning and do stretches.'),
          word('西施喜歡在溪邊沉思。', 'Xīshī xǐhuān zài xī biān chénsī.', 'Xishi likes to think by the stream.'),
          word('我家老四老是吃柿子。', 'Wǒ jiā lǎo sì lǎoshì chī shìzi.', 'The fourth child in my family is always eating persimmons.'),
          word('請問，這盒彩色筆有幾枝紫色的？', 'Qǐngwèn, zhè hé cǎisèbǐ yǒu jǐ zhī zǐsè de?', 'Excuse me, how many purple pens are in this box of coloured pens?'),
        ],
        groups: [],
      },
      {
        title: '形似字比較',
        english: 'Look-alike characters',
        description: 'Each pair looks alike but sounds different. The book asks you to fill in the right one in each word.',
        groups: [
          { label: '上 / 下', words: [word('上面', 'shàngmiàn', 'above'), word('下面', 'xiàmiàn', 'below')] },
          { label: '喝 / 渴', words: [word('喝水', 'hē shuǐ', 'to drink water'), word('口渴', 'kǒukě', 'to be thirsty')] },
          { label: '找 / 我', words: [word('找錢', 'zhǎoqián', 'to give change'), word('我家', 'wǒ jiā', 'my home')] },
          { label: '怕 / 拍', words: [word('怕蛇', 'pà shé', 'to be afraid of snakes'), word('拍手', 'pāi shǒu', 'to clap')] },
          { label: '話 / 語', words: [word('說話', 'shuōhuà', 'to speak'), word('語言', 'yǔyán', 'language')] },
          { label: '姓 / 性', words: [word('姓名', 'xìngmíng', 'full name'), word('個性', 'gèxìng', 'personality')] },
          { label: '請 / 情', words: [word('請說', 'qǐng shuō', 'please speak'), word('事情', 'shìqíng', 'things (to do)')] },
          { label: '去 / 走', words: [word('出去', 'chūqù', 'to go out'), word('走去', 'zǒuqù', 'to walk over')] },
          { label: '忙 / 忘', words: [word('很忙', 'hěn máng', 'to be very busy'), word('忘了', 'wàng le', 'to have forgotten')] },
          { label: '抬 / 拾', words: [word('抬頭', 'táitóu', 'to raise one\'s head'), word('拾元', 'shí yuán', '10 dollars')] },
          { label: '起 / 超', words: [word('起來', 'qǐlái', 'to get up'), word('超市', 'chāoshì', 'supermarket')] },
        ],
      },
      {
        title: '自我介紹練習',
        english: 'Self-introduction',
        description: 'Jeff introduces himself. Read along, then swap in your own name, nationality, family and likes.',
        examples: [
          word('你們好，我叫杰夫，我是德國人。', 'Nǐmen hǎo, wǒ jiào Jiéfū, wǒ shì Déguó rén.', 'Hello everyone, my name is Jeff and I\'m German.'),
          word('我家有四個人，爸爸、媽媽、妹妹和我。', 'Wǒ jiā yǒu sì ge rén, bàba, māma, mèimei hé wǒ.', 'There are four people in my family: Dad, Mum, my younger sister and me.'),
          word('我喜歡喝茶，不喜歡喝咖啡。', 'Wǒ xǐhuān hē chá, bù xǐhuān hē kāfēi.', 'I like drinking tea, but not coffee.'),
          word('我喜歡吃豬腳，不喜歡吃雞腳。', 'Wǒ xǐhuān chī zhūjiǎo, bù xǐhuān chī jījiǎo.', 'I like pig\'s trotters, but not chicken feet.'),
        ],
        groups: [],
      },
    ],
  },
  {
    id: 'book1-7',
    book: 1,
    number: 7,
    title: '讚美與回應（一）',
    pinyin: 'zànměi yǔ huíyìng (yī)',
    english: 'Compliments and responses (1)',
    scenes: [
      {
        title: 'Your Chinese is good',
        lines: [
          line('A', '你中文說得很好。', 'Nǐ Zhōngwén shuō de hěn hǎo.', 'Your Chinese is really good.'),
          line('B', '我說得不太好。', 'Wǒ shuō de bú tài hǎo.', 'I don\'t speak Chinese very well.'),
          line('B', '我的老師教得好。', 'Wǒ de lǎoshī jiāo de hǎo.', 'Or: I have a very good teacher.'),
          line('B', '謝謝，我學五年了。', 'Xièxie, wǒ xué wǔ nián le.', 'Or: Thank you, I\'ve studied Chinese for five years.'),
        ],
      },
      {
        title: 'On the basketball court',
        lines: [
          line('A', '你籃球打得真好！', 'Nǐ lánqiú dǎ de zhēn hǎo!', 'You\'re really good at basketball!'),
          line('B', '找一天我們一起打。', 'Zhǎo yì tiān wǒmen yìqǐ dǎ.', 'Let\'s find a day to play together.'),
          line('B', '你剛才還蓋我一個火鍋。', 'Nǐ gāngcái hái gài wǒ yí ge huǒguō.', 'Or: You just blocked my shot.'),
        ],
      },
    ],
    practice: [
      {
        title: '語調與擴展練習',
        english: 'Intonation and build-up drill',
        description: 'Build the sentence up one piece at a time. Pause briefly between words; 說 gets the main stress and 中 a lighter one.',
        examples: [
          word('說得很好', 'shuō de hěn hǎo', 'to speak very well'),
          word('中文說得很好', 'Zhōngwén shuō de hěn hǎo', 'to speak Chinese very well'),
          word('你中文說得很好。', 'Nǐ Zhōngwén shuō de hěn hǎo.', 'You speak Chinese very well.'),
        ],
        groups: [],
      },
      {
        title: '情境練習',
        english: 'Situational practice',
        description: 'Swap in a different language, sport or level of praise: 你＿說得很好 · 你＿打得真好.',
        examples: [
          word('他中文說得很好，你籃球打得真好。', 'Tā Zhōngwén shuō de hěn hǎo, nǐ lánqiú dǎ de zhēn hǎo.', 'He speaks Chinese very well, and you play basketball very well.'),
        ],
        groups: [
          {
            head: word('文', 'wén', 'writing; language'),
            words: [
              word('中文', 'Zhōngwén', 'Chinese'),
              word('日文', 'Rìwén', 'Japanese'),
              word('法文', 'Fǎwén', 'French'),
              word('德文', 'Déwén', 'German'),
              word('泰文', 'Tàiwén', 'Thai'),
              word('英文', 'Yīngwén', 'English'),
              word('西班牙文', 'Xībānyáwén', 'Spanish'),
            ],
          },
          {
            head: word('球', 'qiú', 'ball'),
            words: [
              word('籃球', 'lánqiú', 'basketball'),
              word('羽毛球', 'yǔmáoqiú', 'badminton'),
              word('棒球', 'bàngqiú', 'baseball'),
              word('曲棍球', 'qūgùnqiú', 'hockey'),
              word('桌球', 'zhuōqiú', 'table tennis'),
              word('高爾夫球', 'gāo\'ěrfūqiú', 'golf'),
              word('美式足球', 'Měishì zúqiú', 'American football'),
            ],
          },
          {
            head: word('很好', 'hěn hǎo', 'very good'),
            words: [
              word('真好', 'zhēn hǎo', 'really good'),
              word('很棒', 'hěn bàng', 'great; awesome'),
              word('不錯', 'búcuò', 'not bad'),
              word('還好', 'hái hǎo', 'okay'),
              word('不太好', 'bú tài hǎo', 'not very good'),
            ],
          },
        ],
      },
      {
        title: '讚美與回應',
        english: 'Compliments and modest replies',
        description: 'In Chinese culture a compliment is usually brushed off modestly rather than simply accepted. Practise both sides.',
        scenes: [
          {
            title: 'Not at all!',
            lines: [
              line('A', '你籃球打得真好！', 'Nǐ lánqiú dǎ de zhēn hǎo!', 'You\'re really good at basketball!'),
              line('B', '哪裡，哪裡！', 'Nǎlǐ, nǎlǐ!', 'Not at all!'),
            ],
          },
          {
            title: 'Really?',
            lines: [
              line('A', '你的衣服好漂亮。', 'Nǐ de yīfú hǎo piàoliang.', 'Your clothes are really pretty.'),
              line('B', '真的嗎？', 'Zhēn de ma?', 'Really?'),
            ],
          },
          {
            title: 'A friend\'s drawing',
            lines: [
              line('A', '你圖畫得真好！', 'Nǐ tú huà de zhēn hǎo!', 'Your drawing is really good!'),
              line('B', '我隨便畫畫的。', 'Wǒ suíbiàn huàhua de.', 'I just scribbled something.'),
            ],
          },
        ],
        groups: [],
      },
      {
        title: '漢字練習',
        english: 'Character drill: the fire and metal radicals',
        description: 'Characters with 火 (fire) are often about cooking or heat; characters with 金 (metal) are often metal objects or money. In brackets: the part added to the radical.',
        groups: [
          {
            head: word('火', 'huǒ', 'fire'),
            words: [
              word('炒', 'chǎo', 'to stir-fry (火 + 少)'),
              word('烤', 'kǎo', 'to roast (火 + 考)'),
              word('煙', 'yān', 'smoke (火 + 垔)'),
              word('照', 'zhào', 'to shine on (昭 + 灬)'),
              word('煮', 'zhǔ', 'to boil (者 + 灬)'),
              word('熱', 'rè', 'hot (埶 + 灬)'),
              word('燙', 'tàng', 'very hot (湯 + 火)'),
            ],
          },
          {
            head: word('金', 'jīn', 'gold; metal'),
            words: [
              word('鍋', 'guō', 'pot; wok (金 + 咼)'),
              word('鈔', 'chāo', 'banknote (金 + 少)'),
              word('針', 'zhēn', 'needle (金 + 十)'),
              word('銀', 'yín', 'silver (金 + 艮)'),
              word('錢', 'qián', 'money (金 + 戔)'),
              word('鐘', 'zhōng', 'clock (金 + 童)'),
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'book1-8',
    book: 1,
    number: 8,
    title: '讚美與回應（二）',
    pinyin: 'zànměi yǔ huíyìng (èr)',
    english: 'Compliments and responses (2)',
    scenes: [
      {
        title: 'After dinner',
        lines: [
          line('A', '今晚的菜真好吃。', 'Jīnwǎn de cài zhēn hǎochī.', 'Dinner was really good tonight.'),
          line('B', '沒什麼菜，招待不周啊！', 'Méishénme cài, zhāodài bùzhōu a!', 'There weren\'t many dishes, I\'m not a good host!'),
        ],
      },
      {
        title: 'Nice clothes',
        lines: [
          line('A', '你這件衣服真好看。', 'Nǐ zhè jiàn yīfú zhēn hǎokàn.', 'Your clothes are so nice.'),
          line('B', '真的嗎？', 'Zhēnde ma?', 'Really?'),
          line('A', '你在哪裡買的？', 'Nǐ zài nǎ lǐ mǎi de?', 'Where did you buy them?'),
          line('B', '我在士林夜市買的，很便宜。', 'Wǒ zài Shìlín yèshì mǎi de, hěn piányí.', 'I bought them at Shilin night market. They were very cheap.'),
        ],
      },
    ],
    practice: [
      {
        title: '語調與擴展練習',
        english: 'Intonation and build-up drill',
        description: 'Build the sentence up one piece at a time. Pause briefly between words; 真 gets the main stress and 菜 a lighter one.',
        examples: [
          word('真好吃', 'zhēn hǎochī', 'really delicious'),
          word('菜真好吃', 'cài zhēn hǎochī', 'the food is really delicious'),
          word('今晚的菜真好吃。', 'Jīnwǎn de cài zhēn hǎochī.', 'Dinner was really good tonight.'),
        ],
        groups: [],
      },
      {
        title: '情境練習',
        english: 'Situational practice',
        description: 'Pattern: 這 + measure word + thing + 真 + compliment. Each thing takes its own measure word: the last group puts them together.',
        examples: [
          word('這件衣服真好看。', 'Zhè jiàn yīfú zhēn hǎokàn.', 'The clothes are so nice.'),
        ],
        groups: [
          {
            head: word('件', 'jiàn', 'measure word for clothes'),
            words: [
              word('套', 'tào', 'for a suit or set'),
              word('條', 'tiáo', 'for long, soft things'),
              word('副', 'fù', 'for a pair of glasses'),
              word('支', 'zhī', 'for phones, watches…'),
              word('輛', 'liàng', 'for cars'),
              word('雙', 'shuāng', 'a pair of'),
            ],
          },
          {
            head: word('衣服', 'yīfú', 'clothes'),
            words: [
              word('西裝', 'xīzhuāng', 'men\'s suit'),
              word('裙子', 'qúnzi', 'skirt'),
              word('眼鏡', 'yǎnjìng', 'glasses'),
              word('手機', 'shǒujī', 'mobile phone'),
              word('鞋子', 'xiézi', 'shoes'),
              word('跑車', 'pǎochē', 'sports car'),
            ],
          },
          {
            head: word('好看', 'hǎokàn', 'nice-looking'),
            words: [
              word('挺', 'tǐng', 'well-pressed; sharp'),
              word('漂亮', 'piàoliang', 'beautiful'),
              word('時髦', 'shímáo', 'fashionable'),
              word('酷', 'kù', 'cool'),
              word('高級', 'gāojí', 'high-class'),
              word('新', 'xīn', 'new'),
            ],
          },
          {
            label: 'Put them together: 這…',
            words: [
              word('這套西裝', 'zhè tào xīzhuāng', 'this suit'),
              word('這條裙子', 'zhè tiáo qúnzi', 'this skirt'),
              word('這副眼鏡', 'zhè fù yǎnjìng', 'these glasses'),
              word('這支手機', 'zhè zhī shǒujī', 'this phone'),
              word('這雙鞋子', 'zhè shuāng xiézi', 'these shoes'),
              word('這輛跑車', 'zhè liàng pǎochē', 'this sports car'),
            ],
          },
        ],
      },
      {
        title: '語音練習',
        english: 'Pronunciation',
        description: 'Words built from 菜 cài (dishes) and 市 shì (city; market). Keep 菜\'s c a breathy "ts", and 市\'s sh with the tongue curled back.',
        groups: [
          {
            head: word('菜', 'cài', 'vegetables; dishes'),
            words: [
              word('小菜', 'xiǎocài', 'side dish; appetiser'),
              word('主菜', 'zhǔcài', 'main dish'),
              word('菠菜', 'bōcài', 'spinach'),
              word('芹菜', 'qíncài', 'celery'),
              word('上菜', 'shàng cài', 'to serve the dishes'),
              word('剩菜', 'shèngcài', 'leftovers'),
            ],
          },
          {
            head: word('市', 'shì', 'city; market'),
            words: [
              word('夜市', 'yèshì', 'night market'),
              word('紐約市', 'Niǔyuē shì', 'New York City'),
              word('高雄市', 'Gāoxióng shì', 'Kaohsiung City'),
              word('臺北市', 'Táiběi shì', 'Taipei City'),
              word('超市', 'chāoshì', 'supermarket'),
              word('花市', 'huāshì', 'flower market'),
            ],
          },
        ],
      },
      {
        title: '讚美與回應',
        english: 'Compliments and modest replies',
        description: 'Chinese culture values modesty, so compliments are usually played down. Parents also avoid praising their own children, since that counts as praising themselves.',
        scenes: [
          {
            title: 'Looking sharp',
            lines: [
              line('A', '你今天好帥！', 'Nǐ jīntiān hǎo shuài!', 'You\'re looking really handsome today!'),
              line('B', '謝謝，因為我今天要報告。', 'Xièxie, yīnwèi wǒ jīntiān yào bàogào.', 'Thanks, I have to give a presentation today.'),
            ],
          },
          {
            title: 'Looking pretty',
            lines: [
              line('A', '你今天好漂亮！', 'Nǐ jīntiān hǎo piàoliang!', 'You look really pretty today!'),
              line('B', '沒有啦！', 'Méiyǒu la!', 'Not at all!'),
            ],
          },
          {
            title: 'Praising a son',
            lines: [
              line('A', '你兒子真聰明！', 'Nǐ érzi zhēn cōngmíng!', 'Your son is really clever!'),
              line('B', '哪裡！哪裡！', 'Nǎlǐ! Nǎlǐ!', 'Not at all!'),
            ],
          },
        ],
        groups: [],
      },
      {
        title: '漢字練習',
        english: 'Character drill: the grass and roof radicals',
        description: 'Characters with 艹 (grass, written 艸 on its own) are often plants or food; characters with 宀 (roof) are often about the home. In brackets: the part added to the radical.',
        groups: [
          {
            // Radicals on their own are rare characters some voices skip, so they're read as a common character with the same sound.
            head: { ...word('艸', 'cǎo', 'grass'), say: '草' },
            words: [
              word('菜', 'cài', 'vegetables (艹 + 采)'),
              word('花', 'huā', 'flower (艹 + 化)'),
              word('英', 'yīng', 'outstanding (艹 + 央)'),
              word('草', 'cǎo', 'grass (艹 + 早)'),
              word('苦', 'kǔ', 'bitter (艹 + 古)'),
              word('茶', 'chá', 'tea (艹 + 余)'),
              word('葉', 'yè', 'leaf (艹 + 枼)'),
            ],
          },
          {
            head: { ...word('宀', 'mián', 'roof'), say: '棉' },
            words: [
              word('宜', 'yí', 'appropriate (宀 + 且)'),
              word('客', 'kè', 'guest (宀 + 各)'),
              word('安', 'ān', 'safe (宀 + 女)'),
              word('完', 'wán', 'to finish (宀 + 元)'),
              word('室', 'shì', 'room (宀 + 至)'),
              word('家', 'jiā', 'family; home (宀 + 豕)'),
              word('寫', 'xiě', 'to write (宀 + 舄)'),
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'book1-9',
    book: 1,
    number: 9,
    title: '抱怨與回應（一）',
    pinyin: 'bàoyuàn yǔ huíyìng (yī)',
    english: 'Complaints and responses (1)',
    scenes: [
      {
        title: 'Fed up',
        lines: [
          line('A', '好煩喔！', 'Hǎo fán ō!', 'How annoying!'),
          line('B', '我們去逛街吧！', 'Wǒmen qù guàngjiē ba!', 'Let\'s go shopping!'),
        ],
      },
      {
        title: 'A hot day',
        lines: [
          line('A', '好熱喔！', 'Hǎo rè ō!', 'It\'s so hot!'),
          line('B', '我們去吃冰吧！', 'Wǒmen qù chī bīng ba!', 'Let\'s go for some shaved ice!'),
        ],
      },
    ],
    practice: [
      {
        title: '語調與擴展練習',
        english: 'Intonation and build-up drill',
        description: 'Build the sentence up one piece at a time. Pause briefly between words; 逛 gets the main stress and 去 a lighter one.',
        examples: [
          word('逛街', 'guàngjiē', 'to go shopping'),
          word('去逛街吧', 'qù guàngjiē ba', 'let\'s go shopping'),
          word('我們去逛街吧！', 'Wǒmen qù guàngjiē ba!', 'Let\'s go shopping!'),
        ],
        groups: [],
      },
      {
        title: '情境練習',
        english: 'Situational practice',
        description: 'Complain with 好…喔！ and suggest something with 我們去…吧！ The last two groups put the words into full sentences.',
        examples: [
          word('好煩喔！我們去逛街吧！', 'Hǎo fán ō! Wǒmen qù guàngjiē ba!', 'How annoying! Let\'s go shopping!'),
        ],
        groups: [
          {
            head: word('煩', 'fán', 'to be annoyed'),
            words: [
              word('熱', 'rè', 'hot'),
              word('吵', 'chǎo', 'noisy'),
              word('氣', 'qì', 'angry'),
              word('冷', 'lěng', 'cold'),
              word('餓', 'è', 'hungry'),
              word('累', 'lèi', 'tired'),
            ],
          },
          {
            head: word('逛街', 'guàngjiē', 'to go shopping'),
            words: [
              word('看電影', 'kàn diànyǐng', 'to see a film'),
              word('喝下午茶', 'hē xiàwǔchá', 'to have afternoon tea'),
              word('泡溫泉', 'pào wēnquán', 'to go to a hot spring'),
              word('吃大餐', 'chī dàcān', 'to eat a big meal'),
              word('散步', 'sànbù', 'to take a walk'),
              word('吃冰淇淋', 'chī bīngqílín', 'to have ice cream'),
            ],
          },
          {
            label: 'Complaints: 好…喔！',
            words: [
              word('好熱喔！', 'Hǎo rè ō!', 'It\'s so hot!'),
              word('好吵喔！', 'Hǎo chǎo ō!', 'It\'s so noisy!'),
              word('好氣喔！', 'Hǎo qì ō!', 'I\'m so angry!'),
              word('好冷喔！', 'Hǎo lěng ō!', 'It\'s so cold!'),
              word('好餓喔！', 'Hǎo è ō!', 'I\'m so hungry!'),
              word('好累喔！', 'Hǎo lèi ō!', 'I\'m so tired!'),
            ],
          },
          {
            label: 'Suggestions: 我們去…吧！',
            words: [
              word('我們去看電影吧！', 'Wǒmen qù kàn diànyǐng ba!', 'Let\'s go and see a film!'),
              word('我們去喝下午茶吧！', 'Wǒmen qù hē xiàwǔchá ba!', 'Let\'s go for afternoon tea!'),
              word('我們去泡溫泉吧！', 'Wǒmen qù pào wēnquán ba!', 'Let\'s go to a hot spring!'),
              word('我們去吃大餐吧！', 'Wǒmen qù chī dàcān ba!', 'Let\'s go for a big meal!'),
              word('我們去散步吧！', 'Wǒmen qù sànbù ba!', 'Let\'s go for a walk!'),
              word('我們去吃冰淇淋吧！', 'Wǒmen qù chī bīngqílín ba!', 'Let\'s go for ice cream!'),
            ],
          },
        ],
      },
      {
        title: '語音練習',
        english: 'Pronunciation',
        description: 'Words built from 熱 rè (hot) and 冷 lěng (cold). For r, curl the tongue back as for sh but let your voice buzz; keep l light and clear.',
        groups: [
          {
            head: word('熱', 'rè', 'hot'),
            words: [
              word('真熱', 'zhēn rè', 'really hot'),
              word('熱水', 'rè shuǐ', 'hot water'),
              word('太熱', 'tài rè', 'too hot'),
              word('熱心', 'rèxīn', 'enthusiastic'),
              word('熱烈', 'rèliè', 'ardent; warm'),
              word('熱鬧', 'rènào', 'bustling; lively'),
            ],
          },
          {
            head: word('冷', 'lěng', 'cold'),
            words: [
              word('很冷', 'hěn lěng', 'very cold'),
              word('冷水', 'lěngshuǐ', 'cold water'),
              word('冷凍', 'lěngdòng', 'to freeze'),
              word('冰冷', 'bīnglěng', 'ice-cold'),
              word('冷氣', 'lěngqì', 'air conditioning'),
              word('寒冷', 'hánlěng', 'chilly'),
            ],
          },
        ],
      },
      {
        title: '抱怨與回應',
        english: 'Complaints and responses',
        description: 'People in Taiwan often complain with 好…喔！ (好熱喔, 好煩喔). A friend usually answers with a suggestion: 我們去…吧！',
        scenes: [
          {
            title: 'Too much work',
            lines: [
              line('A', '好忙喔。', 'Hǎo máng ō.', 'So busy.'),
              line('B', '我們去喝咖啡吧。', 'Wǒmen qù hē kāfēi ba.', 'Let\'s go for a cup of coffee.'),
            ],
          },
        ],
        groups: [],
      },
      {
        title: '漢字練習',
        english: 'Character drill: the food and walking radicals',
        description: 'Characters with 食 (food, written 飠 on the left) are often about eating; characters with 辶 (walking) are often about movement or distance. In brackets: the part added to the radical.',
        groups: [
          {
            head: word('食', 'shí', 'to eat; food'),
            words: [
              word('飯', 'fàn', 'rice; meal (飠 + 反)'),
              word('飽', 'bǎo', 'full (飠 + 包)'),
              word('餓', 'è', 'hungry (飠 + 我)'),
              word('餅', 'bǐng', 'biscuit; pastry (飠 + 并)'),
              word('餐', 'cān', 'meal (𣦼 + 食)'),
              word('餃', 'jiǎo', 'dumpling (飠 + 交)'),
              word('館', 'guǎn', 'public building (飠 + 官)'),
            ],
          },
          {
            head: { ...word('辶', 'chuò', 'to walk; to travel'), say: '綽' },
            words: [
              word('這', 'zhè', 'this (辶 + 言)'),
              word('遠', 'yuǎn', 'far (辶 + 袁)'),
              word('近', 'jìn', 'near (辶 + 斤)'),
              word('進', 'jìn', 'to enter (辶 + 隹)'),
              word('邊', 'biān', 'side (辶 + 臱)'),
              word('過', 'guò', 'to pass (辶 + 咼)'),
              word('逛', 'guàng', 'to stroll (辶 + 狂)'),
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'book2-1',
    book: 2,
    number: 1,
    title: '問候語',
    pinyin: 'wènhòuyǔ',
    english: 'Greetings',
    scenes: [
      {
        title: 'Bumping into a friend',
        lines: [
          line('朋友', '家明，好久不見。', 'Jiāmíng, hǎojiǔbújiàn.', 'Jiaming, long time no see.'),
          line('家明', '好久不見。最近怎麼樣？', 'Hǎojiǔbújiàn. Zuìjìn zěnmeyàng?', 'Long time no see. How are you doing?'),
          line('朋友', '很好。你要去哪裡？', 'Hěn hǎo. Nǐ yào qù nǎlǐ?', 'Fine. Where are you headed?'),
          line('家明', '我要去吃飯。你要不要一起去？', 'Wǒ yào qù chīfàn. Nǐ yào búyào yìqǐ qù?', 'I am going to get something to eat. Do you want to go with me?'),
          line('朋友', '好啊。', 'Hǎo a.', 'Okay.'),
        ],
      },
      {
        title: 'At the restaurant',
        lines: [
          line('服務生', '歡迎光臨！請問幾位？', 'Huānyíngguānglín! Qǐngwèn jǐwèi?', 'Welcome! How many are in your party?'),
          line('家明', '兩位。', 'Liǎng wèi.', 'A table for two, please.'),
          line('服務生', '這邊請。', 'Zhèbiān qǐng.', 'This way, please.'),
        ],
      },
      {
        title: 'On the basketball court',
        lines: [
          line('朋友', '安妮，好久不見！', 'Ānní, hǎojiǔbújiàn!', 'Annie, long time no see!'),
          line('安妮', '是啊！你最近都在做什麼？', 'Shì a! Nǐ zuìjìn dōu zài zuò shénme?', 'Yeah! What have you been doing lately?'),
          line('朋友', '我參加了籃球隊。你呢？', 'Wǒ cānjiāle lánqiú duì. Nǐ ne?', 'I\'ve joined the basketball team. How about you?'),
          line('安妮', '我今年開始上中文課了。漢字好難喔！', 'Wǒ jīnnián kāishǐ shàng Zhōngwén kè le. Hànzì hǎo nán ō!', 'I\'ve been taking Chinese lessons this year. Chinese characters are really difficult for me.'),
          line('朋友', '是嗎？加油！', 'Shì ma? Jiāyóu!', 'Really? You can do it!'),
        ],
      },
    ],
  },
]

// What the speaker labels mean, for readers who don't know them yet.
export const speakerNames: Record<string, string> = {
  朋友: 'friend',
  服務生: 'waiter',
  客人: 'customer',
  同學: 'classmate',
  家明: 'Jiaming',
  安妮: 'Annie',
}
