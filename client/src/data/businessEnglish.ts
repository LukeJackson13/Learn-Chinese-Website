// Business English for someone who runs tech events and writes blogs (advanced; explanations in Traditional Chinese,
// British spelling). Each phrase starts from a situation. [Square brackets] mark the word left out in the
// fill-in-the-gap exercise; other answers that also work go after a |, e.g. [hold|seat].
// Scores are saved by id, so don't change an id once it's live.

export interface BusinessPhrase {
  id: string
  situation: string
  // The whole sentence in Chinese.
  chinese: string
  english: string
  // The word(s) for the gap, best answer first.
  answers: string[]
  // The sentence either side of the gap.
  before: string
  after: string
  note?: string
}

export interface BusinessGroup {
  title: string
  phrases: BusinessPhrase[]
}

export interface BusinessTopic {
  id: string
  title: string
  english: string
  icon: string
  summary: string
  groups: BusinessGroup[]
}

export interface Mistake {
  wrong: string
  right: string
  chinese: string
  why: string
}

function p(id: string, situation: string, chinese: string, marked: string, note?: string): BusinessPhrase {
  const match = /^([^[]*)\[([^\]]+)\](.*)$/.exec(marked)
  if (!match) throw new Error(`Phrase ${id} needs one [gap]`)
  const [, before, gap, after] = match
  const answers = gap.split('|')
  return { id, situation, chinese, english: before + answers[0] + after, answers, before, after, note }
}

export const businessTopics: BusinessTopic[] = [
  {
    id: 'planning',
    title: '活動籌備',
    english: 'Planning events',
    icon: '🗓️',
    summary: '寫信給講者、贊助商和場地：邀請、詢價、改期、催回覆。',
    groups: [
      {
        title: '邀請與合作',
        phrases: [
          p('invite-speaker', '邀請對方來你的活動演講', '我們很希望邀請您在三月的活動上演講。', 'We\'d love to [have] you speak at our event in March.', 'have + 人 + 原形動詞，語氣比 invite you to speak 更親切。'),
          p('reach-out', '第一次寫信給對方，說明來意', '我們正在台北籌辦一場科技活動，所以想跟您聯繫。', 'I\'m reaching [out] because we\'re organising a tech event in Taipei.', 'reach out 是「主動聯繫」，很適合當第一封信的開頭。'),
          p('ask-topic', '問講者有沒有想講的主題', '您心裡已經有想講的主題了嗎？還是希望我們提供一些建議？', 'Do you have a topic in [mind], or would you like some suggestions?', 'have … in mind：心裡已經有想法。'),
          p('ask-sponsor', '詢問對方是否有意願贊助', '請問您有興趣贊助今年的活動嗎？', 'Would you be interested [in] sponsoring this year\'s event?', 'interested in 後面接名詞或 V-ing。'),
          p('sponsor-benefits', '說明贊助商可以得到什麼', '贊助商可以獲得一個攤位、兩張免費門票，我們所有的文宣品上也會放上貴公司的標誌。', 'Sponsors get a booth, two free tickets and their logo [on] all our materials.', 'logo 印在文宣「上」，用 on。'),
          p('suggest-call', '輕鬆地提議通話討論細節', '下週要不要簡短通個電話，討論一下細節？', 'Would you be [up] for a quick call next week to go over the details?', 'be up for 比較口語；正式一點可以說 Would you be available for a call…?'),
        ],
      },
      {
        title: '場地與時間',
        phrases: [
          p('venue-capacity', '詢問場地可以容納多少人', '這個場地可以容納多少人？', 'How many people can the venue [hold|seat|accommodate|fit]?', 'hold 是「容納」；如果問的是座位數，可以用 seat。'),
          p('ask-quote', '請對方提供報價', '可以請您提供全天的報價嗎？請包含餐飲。', 'Could you send us a [quote|quotation] for the full day, including catering?', 'quote 是「報價」；catering 是「餐飲服務」。'),
          p('check-date', '確認這個日期對方方不方便', '三月十四日您方便嗎？', 'Does 14 March [work] for you?', '這裡的 work 是「可以、方便」，不是「工作」。'),
          p('pencil-in', '先暫定一個日期，之後再確認', '我們先暫定十四日，下週再確認。', 'Let\'s [pencil] in the 14th for now and confirm next week.', 'pencil in：先用鉛筆寫上，表示還可能更改。'),
          p('push-back', '通知對方活動必須延後', '臨時有些狀況，所以我們必須把活動延後一週。', 'Something has come up, so we need to [push|move|put] the event back by a week.', 'push back 是「延後」；「提前」是 bring forward。'),
          p('deadline', '告訴講者交簡報的截止日期', '請在星期五之前把簡報寄給我們。', 'Please send us your slides [by] Friday.', 'by 是「最晚在星期五之前」。until 是「一直持續到」，這裡不能用。'),
        ],
      },
      {
        title: '追蹤與回覆',
        phrases: [
          p('polite-chase', '客氣地催對方回覆', '想跟您確認一下，不知道您有沒有時間看過這個了？', 'Just checking [in] to see if you\'ve had a chance to look at this.', '用 just 和 had a chance to，聽起來不會像在責怪對方。'),
          p('chase-again', '第二次催，但仍然保持禮貌', '我知道您很忙，所以只是想再提醒您一下這封信。', 'I know you\'re busy, so I just wanted to bring this back to the [top] of your inbox.', '先體諒對方很忙，再提醒，語氣會柔和很多。'),
          p('need-decision', '需要對方在期限前做決定', '為了讓進度順利，可以請您在星期三之前回覆我們嗎？', 'To [keep] things on track, could you let us know by Wednesday?', 'keep things on track：讓進度不要落後。先給理由，再提期限。'),
          p('attach-file', '附上檔案給對方參考', '附上活動流程表供您參考。', 'I\'ve [attached] the event schedule for your reference.', '後面不必再加 in this email，attached 就很清楚了。'),
          p('decline-politely', '婉拒對方的提案', '謝謝您的提議，不過這次我們恐怕無法合作。', 'Thank you for the offer, but we\'ll have to [pass] this time.', 'pass 是「這次先不用」；this time 留下以後合作的空間。'),
          p('speaker-cancelled', '講者臨時取消，請別人幫忙', '我們的講者臨時不能來了。可以請您緊急代打嗎？', 'Our speaker has had to pull [out]. Could you step in at short notice?', 'pull out：退出；step in：臨時代替；at short notice：在很短的時間內。'),
          p('late-reply', '為太晚回信道歉', '抱歉，這麼晚才回覆您。', 'Sorry [for|about] the delay in getting back to you.', 'get back to 是「回覆」，比 reply to 口語。'),
          p('look-forward', '在信的結尾期待對方回覆', '期待您的回覆。', 'I look forward to [hearing] from you.', '這裡的 to 是介系詞，後面要接 V-ing，不能說 look forward to hear。'),
        ],
      },
    ],
  },
  {
    id: 'live',
    title: '活動現場',
    english: 'At the event',
    icon: '🎤',
    summary: '主持開場、認識新朋友，以及處理現場的突發狀況。',
    groups: [
      {
        title: '主持活動',
        phrases: [
          p('welcome', '活動開場，歡迎大家', '謝謝大家今天來參加。我們準備了一個很精彩的下午。', 'Thank you all for [coming|joining]. We\'ve got a great afternoon lined up.', 'have … lined up：已經安排好了。'),
          p('housekeeping', '開始前說明注意事項', '開始之前，先說明幾件事：Wi-Fi 密碼在各位的名牌上。', 'Before we start, a few [housekeeping] notes: the Wi-Fi password is on your badge.', 'housekeeping 在活動中指廁所、Wi-Fi、逃生口等「注意事項」。'),
          p('introduce-speaker', '介紹下一位講者出場', '請大家和我一起歡迎下一位講者。', 'Please [join] me in welcoming our next speaker.', '說完這句，觀眾就會鼓掌。'),
          p('hand-over', '把時間交給講者', '話不多說，我把時間交給 Maya。', 'Without further ado, I\'ll [hand] over to Maya.', 'without further ado：「話不多說」，主持時很常用。'),
          p('last-question', '控制時間，只能再問一題', '我們還有時間回答最後一個問題。', 'We\'ve got [time] for one last question.', '比 We must stop now 客氣，也給大家心理準備。'),
          p('open-qa', '開放觀眾提問', '現在開放現場觀眾提問。', 'Let\'s [open] it up to questions from the audience.', 'open it up to：開放給……。'),
          p('repeat-question', '替後面的觀眾重複問題', '後面的朋友可能沒聽到，剛才的問題是：這個展示的程式是不是開源的？', 'For those at the back, the question [was|is] whether the demo is open source.', 'the question was whether…：轉述是非題時用 whether。'),
          p('applause', '活動結束，請大家鼓掌', '今天的時間差不多了。請大家給講者熱烈的掌聲！', 'That\'s all we have time for today. Let\'s give our speakers a big round of [applause].', 'a round of applause：一輪掌聲。applause 不可數。'),
        ],
      },
      {
        title: '認識新朋友',
        phrases: [
          p('what-brings', '在活動上開啟話題', '今天怎麼會來參加這個活動？', 'What [brings] you here today?', '比 Why are you here? 友善。Why are you here? 聽起來像在質問。'),
          p('how-finding', '問對方覺得活動怎麼樣', '到目前為止，你覺得這個活動怎麼樣？', 'How are you [finding|enjoying|liking] the event so far?', 'find 在這裡是「覺得」，英式英文很常用。'),
          p('ask-job', '問對方做什麼工作', '那你是做什麼工作的？', 'So, what do you [do]?', '最自然的問法。What is your job? 比較直接，像在填表格。'),
          p('say-job', '介紹自己的工作', '我負責辦科技活動，也會在我們的部落格上寫活動文章。', 'I [run|organise|organize|host|plan] tech events and write about them on our blog.', 'run 是「負責、經營」，比 I am responsible for 自然。'),
          p('missed-name', '沒聽清楚對方的名字', '不好意思，我剛才沒聽清楚你的名字。', 'Sorry, I didn\'t quite [catch|get|hear] your name.', '比 What? 或 Say again? 有禮貌。'),
          p('stay-in-touch', '想和對方保持聯絡', '很希望能保持聯絡。你有用 LinkedIn 嗎？', 'It\'d be great to stay in [touch|contact]. Are you on LinkedIn?', 'stay in touch 不加冠詞，也不加 the。'),
          p('introduce-two', '介紹兩個人認識', '你們兩位見過嗎？Kevin 也在做類似的東西。', 'Have you two [met]? Kevin works on something similar.', '順便說出兩人的共同點，他們就有話題可以聊。'),
          p('leave-politely', '禮貌地結束對話', '很高興跟你聊天。我得去看一下下一場的狀況了。', 'It was lovely talking to you. I\'d better go and [check] on the next session.', '給一個理由再離開，比突然說 Bye 有禮貌。'),
        ],
      },
      {
        title: '突發狀況',
        phrases: [
          p('bear-with-us', '設備出問題，請大家稍等', '請大家稍等一下，我們正在處理麥克風的問題。', 'Bear [with] us a moment while we sort out the microphone.', 'bear with us：請耐心等候。注意是 bear，不是 bare。'),
          p('running-late', '說明活動進度落後', '我們的進度大約晚了十分鐘。', 'We\'re running about ten minutes [behind] schedule.', 'behind schedule 是「落後」；ahead of schedule 是「超前」。'),
          p('get-back-to-you', '暫時答不出來的問題', '好問題。讓我查一下再回覆你。', 'Good question. Let me look [into] it and get back to you.', 'look into：查一查、了解一下。比 I don\'t know 專業。'),
          p('room-change', '宣布更換場地', '下一場改到三樓的 B 會議室。', 'The next session has been [moved] to Room B on the second floor.', '小心：英式的 second floor 是台灣的三樓，first floor 是二樓。美式和台灣一樣。'),
        ],
      },
    ],
  },
  {
    id: 'blog',
    title: '部落格寫作',
    english: 'Writing blogs',
    icon: '✍️',
    summary: '吸引讀者的開頭、自然的銜接，以及有力的結尾。',
    groups: [
      {
        title: '開頭',
        phrases: [
          p('hook-struggle', '用讀者的困擾當開頭', '如果你也曾經為了籌備活動而傷腦筋，你並不孤單。', 'If you\'ve ever [struggled] with planning an event, you\'re not alone.', 'struggle with + 名詞或 V-ing。you\'re not alone 讓讀者有共鳴。'),
          p('hook-question', '用問題吸引讀者', '什麼樣的科技活動，才值得你特地出門參加？', 'What [makes] a tech event worth leaving the house for?', 'worth + V-ing：值得做……。'),
          p('walk-through', '告訴讀者這篇文章的內容', '在這篇文章裡，我會一步一步帶你看我們如何籌備第一場黑客松。', 'In this post, I\'ll [walk|take|talk] you through how we planned our first hackathon.', 'walk you through：一步一步說明，比 introduce 自然。'),
          p('hook-surprise', '用出人意料的事實開頭', '有件事你可能會很意外：大部分的工作其實是在活動結束後才開始。', 'Here\'s something that might [surprise] you: most of the work happens after the event.', '冒號後面接重點，讀者會想繼續看下去。'),
          p('background', '簡單說明背景', '過去幾年來，線上活動變得普遍許多。', 'Over the [past|last] few years, online events have become far more common.', 'over the past few years 要搭配現在完成式 have become。'),
          p('no-background', '讓新手讀者放心', '就算沒有技術背景，也能輕鬆看懂。', 'You don\'t need any technical [background|knowledge|experience] to follow along.', 'follow along：跟著做、跟得上。'),
        ],
      },
      {
        title: '銜接與觀點',
        phrases: [
          p('that-said', '話鋒一轉，提出缺點', '話雖如此，還是有個問題。', '[That] said, there\'s a catch.', 'that said 是「話雖如此」，比 however 口語；catch 是「隱藏的問題」。'),
          p('take-example', '舉一個例子', '就拿上個月的聚會來說吧。', '[Take] last month\'s meetup, for example.', '用 Take… 開頭，比每次都寫 For example 有變化。'),
          p('in-other-words', '換個方式再說明一次', '換句話說，場地沒有人來得重要。', 'In other [words], the venue matters less than the people.', 'words 一定要用複數。'),
          p('on-top-of-that', '再補充一個優點', '除此之外，還能省下很多時間。', 'On [top] of that, it saves a lot of time.', '意思像 besides 或 in addition，但比較輕鬆。'),
          p('turns-out', '說出意外的發現', '結果發現，短一點的演講效果更好。', 'It [turns|turned] out that shorter talks work better.', 'it turns out：「結果發現」，很適合分享心得。'),
          p('comes-down-to', '把事情歸結到一個重點', '說到底，關鍵就在於好好規劃。', 'It all comes [down] to good planning.', 'come down to：「歸根究柢就是……」，to 後面接名詞或 V-ing。'),
          p('tend-to', '比較兩者，但不要說得太絕對', '線上活動比較便宜，但實體活動通常更能建立穩固的關係。', 'Online events are cheaper, but in-person ones [tend] to build stronger relationships.', 'tend to 是「通常會」。英文文章常避免把話說死。'),
          p('id-argue', '委婉但有立場地表達看法', '我認為，小型活動往往更有收穫。', 'I\'d [argue|say] that smaller events are often more useful.', '這裡的 argue 是「主張」，不是「吵架」。'),
        ],
      },
      {
        title: '回顧與結尾',
        phrases: [
          p('turned-up', '說明活動當天來了多少人', '活動當天來了超過兩百人。', 'More than 200 people turned [up|out] on the day.', 'turn up：出現、到場。on the day 是「活動當天」。'),
          p('highlight', '說出活動最精彩的部分', '當天最精彩的部分是現場展示。', 'The [highlight] of the day was the live demo.', 'highlight 當名詞是「亮點」。'),
          p('put-it', '引用參加者說的話', '就像一位參加者說的：「真希望我去年就來了。」', 'As one attendee [put] it, "I wish I\'d come last year."', 'as … put it：「就像……說的」。put 的過去式還是 put。'),
          p('key-takeaway', '總結最重要的一點', '最重要的一點是：從小規模開始。', 'The key [takeaway|lesson|point|message] is to start small.', 'takeaway 在這裡是「學到的重點」，不是「外帶」。'),
          p('invite-comments', '邀請讀者留言', '你自己試過嗎？歡迎在留言區告訴我。', 'Have you tried this yourself? Let me know in the [comments].', '用問題加上邀請，讀者比較願意回應。'),
          p('next-post', '預告下一篇文章', '下一篇文章，我們會更深入地談談如何尋找贊助商。', 'In the next post, we\'ll take a [closer|deeper] look at finding sponsors.', 'take a closer look at：更深入地看。'),
        ],
      },
    ],
  },
]

export const allPhrases: BusinessPhrase[] = businessTopics.flatMap(t => t.groups.flatMap(g => g.phrases))

export const mistakes: Mistake[] = [
  { wrong: 'Although it\'s new, but it works well.', right: 'Although it\'s new, it works well.', chinese: '雖然它很新，但是很好用。', why: '中文說「雖然……但是……」，英文只能選一個。' },
  { wrong: 'Because the venue was full, so we moved.', right: 'Because the venue was full, we moved.', chinese: '因為場地滿了，所以我們換了地方。', why: '「因為……所以……」也一樣，because 和 so 只能用一個。' },
  { wrong: 'Let\'s discuss about the schedule.', right: 'Let\'s discuss the schedule.', chinese: '我們來討論一下時程吧。', why: 'discuss 後面直接接要討論的事，不加 about。名詞才說 a discussion about。' },
  { wrong: 'Please contact with me.', right: 'Please contact me.', chinese: '請跟我聯絡。', why: 'contact 當動詞時，後面直接接人。' },
  { wrong: 'I look forward to meet you.', right: 'I look forward to meeting you.', chinese: '我很期待跟您見面。', why: '這裡的 to 是介系詞，後面接 V-ing。' },
  { wrong: 'I suggest you to come early.', right: 'I suggest you come early.', chinese: '我建議你早點來。', why: 'suggest + 人 + 原形動詞，不加 to。' },
  { wrong: 'We had many feedbacks.', right: 'We had a lot of feedback.', chinese: '我們收到了很多意見回饋。', why: 'feedback、information、equipment 和 advice 都不可數，不加 s。' },
  { wrong: 'The event was very fun.', right: 'The event was great fun.', chinese: '那場活動非常好玩。', why: 'fun 主要當名詞。口語會聽到 so fun，寫作時用 great fun 或 a lot of fun 比較好。' },
  { wrong: 'I very like this idea.', right: 'I really like this idea.', chinese: '我真的很喜歡這個想法。', why: 'very 不能直接修飾動詞，要用 really。' },
  { wrong: 'There are 200 people joined the event.', right: '200 people joined the event.', chinese: '有兩百人參加了這場活動。', why: '「有兩百人參加」不需要 there are，因為 joined 已經是動詞。' },
  { wrong: 'Please open the projector.', right: 'Please turn on the projector.', chinese: '請打開投影機。', why: '「開」電器是 turn on，「關」是 turn off。open 用在門、檔案或視窗。' },
  { wrong: 'I will send you until Friday.', right: 'I\'ll send it to you by Friday.', chinese: '我會在星期五之前寄給你。', why: '「星期五前」是 by。另外，send 要說清楚寄什麼：send it to you。' },
]

export const phrasesOf = (topic: BusinessTopic) => topic.groups.flatMap(g => g.phrases)

// Compares what was typed with the accepted answers, ignoring capitals, spaces, full stops and curly apostrophes.
export function isRightAnswer(phrase: BusinessPhrase, typed: string): boolean {
  const tidy = (s: string) => s.toLowerCase().replace(/[’‘]/g, '\'').replace(/[.,!?]/g, '').replace(/\s+/g, ' ').trim()
  return phrase.answers.some(a => tidy(a) === tidy(typed))
}
