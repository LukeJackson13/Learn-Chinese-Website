import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import { allPhrases, businessTopics, isRightAnswer, phrasesOf, type BusinessPhrase } from '../../data/businessEnglish'
import { useKeyboard } from '../../hooks'
import { speak } from '../../speech'
import { PhraseAudio } from './PhraseAudio'
import { pickPhrase, useScores, type Scores } from './progress'

interface ExerciseProps {
  phrases: BusinessPhrase[]
  scores: Scores
  onAnswer: (id: string, correct: boolean) => void
}

// Situation in Chinese; say it in English, then flip and mark yourself.
function FlipCards({ phrases, scores, onAnswer }: ExerciseProps) {
  const [phrase, setPhrase] = useState(() => pickPhrase(phrases, scores))
  const [flipped, setFlipped] = useState(false)

  function flip() {
    if (!flipped) speak(phrase.english, { language: 'en', rate: 1 })
    setFlipped(!flipped)
  }

  function answer(correct: boolean) {
    if (!flipped) return
    onAnswer(phrase.id, correct)
    setPhrase(pickPhrase(phrases, scores, phrase.id))
    setFlipped(false)
  }

  useKeyboard(e => {
    if (e.code === 'Space') { e.preventDefault(); flip() }
    if (e.key === '1') answer(false)
    if (e.key === '2') answer(true)
  })

  return (
    <>
      <button type="button" className="flashcard phrase-card" onClick={flip}>
        <span className="stack">
          <span className="muted small">{phrase.situation}</span>
          {!flipped && <span className="big">{phrase.chinese}</span>}
          {flipped
            ? <><span className="phrase-english" lang="en">{phrase.english}</span><span className="phrase-chinese">{phrase.chinese}</span>{phrase.note && <span className="muted small">{phrase.note}</span>}</>
            : <span className="muted small">用英文說說看，再點卡片看答案</span>}
        </span>
      </button>
      {flipped && <div className="button-row"><PhraseAudio text={phrase.english} /></div>}
      <div className="button-row">
        <button type="button" className="btn btn-danger" disabled={!flipped} onClick={() => answer(false)}>✗ 還不熟</button>
        <button type="button" className="btn btn-success" disabled={!flipped} onClick={() => answer(true)}>✓ 會了</button>
      </div>
    </>
  )
}

// The sentence with a key word missing; type it in.
function GapFill({ phrases, scores, onAnswer }: ExerciseProps) {
  const [phrase, setPhrase] = useState(() => pickPhrase(phrases, scores))
  const [typed, setTyped] = useState('')
  const [hint, setHint] = useState(false)
  const [result, setResult] = useState<boolean | null>(null)

  function next() {
    setPhrase(pickPhrase(phrases, scores, phrase.id))
    setTyped('')
    setHint(false)
    setResult(null)
  }

  // A wrong answer is only saved when she moves on, so she can say hers was fine too.
  function finish(correct: boolean) {
    onAnswer(phrase.id, correct)
    next()
  }

  function submit(e: FormEvent) {
    e.preventDefault()
    if (result === true) return next()
    if (result === false) return finish(false)
    if (!typed.trim()) return
    const correct = isRightAnswer(phrase, typed)
    if (correct) onAnswer(phrase.id, true)
    setResult(correct)
    speak(phrase.english, { language: 'en', rate: 1 })
  }

  return (
    <form className="card quiz-card gap-card" onSubmit={submit}>
      <p className="muted small">{phrase.situation}</p>
      <p className="big">{phrase.chinese}</p>
      <p className="phrase-english" lang="en">
        {phrase.before}
        {result === null
          ? <input key={phrase.id} className="input gap-input" value={typed} onChange={e => setTyped(e.target.value)} aria-label="填入缺少的字"
                   placeholder={hint ? `${phrase.answers[0][0]}…` : ''} autoFocus autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} />
          : <strong className="gap-answer">{phrase.answers[0]}</strong>}
        {phrase.after}
      </p>

      {result !== null && (
        <div className={`alert ${result ? 'alert-success' : 'alert-error'}`} role="status">
          {result ? '✓ 答對了！' : <>✗ 你的答案：<span lang="en">{typed}</span></>}
          {phrase.answers.length > 1 && <div>也可以用：<span lang="en">{phrase.answers.slice(1).join(', ')}</span></div>}
          {phrase.note && <div className="small">{phrase.note}</div>}
        </div>
      )}

      <div className="button-row">
        {result === null ? (
          <>
            <button type="button" className="btn" disabled={hint} onClick={() => setHint(true)}>提示第一個字母</button>
            <button type="submit" className="btn btn-primary">檢查</button>
          </>
        ) : (
          <>
            <PhraseAudio text={phrase.english} />
            {!result && <button type="button" className="btn" onClick={() => finish(true)}>我的答案也可以</button>}
            <button type="submit" className="btn btn-primary" autoFocus>下一題</button>
          </>
        )}
      </div>
    </form>
  )
}

export function EnglishPractice() {
  const [params, setParams] = useSearchParams()
  const { scores, record, offline } = useScores()
  const [session, setSession] = useState({ seen: 0, correct: 0 })
  const topic = businessTopics.find(t => t.id === params.get('topic'))
  const gap = params.get('mode') === 'gap'
  const phrases = topic ? phrasesOf(topic) : allPhrases
  const Exercise = gap ? GapFill : FlipCards

  function setParam(name: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(name, value)
    else next.delete(name)
    setParams(next, { replace: true })
  }

  function onAnswer(id: string, correct: boolean) {
    record(id, correct)
    setSession(s => ({ seen: s.seen + 1, correct: s.correct + (correct ? 1 : 0) }))
  }

  return (
    <>
      <h1 className="page-title">練習</h1>
      <div className="toolbar">
        <select className="input" aria-label="練習方式" value={gap ? 'gap' : ''} onChange={e => setParam('mode', e.target.value)}>
          <option value="">翻卡：看情境說英文</option>
          <option value="gap">填空：填入缺少的字</option>
        </select>
        <select className="input" aria-label="主題" value={topic?.id ?? ''} onChange={e => setParam('topic', e.target.value)}>
          <option value="">全部主題</option>
          {businessTopics.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
        </select>
        {session.seen > 0 && <span className="muted">這次答對 {session.correct} / {session.seen}</span>}
      </div>
      {offline && <p className="alert alert-error">目前無法連線，練習紀錄暫時不會儲存。</p>}
      {/* A new key starts a fresh question when the topic or exercise changes. */}
      <Exercise key={`${topic?.id}-${gap}`} phrases={phrases} scores={scores} onAnswer={onAnswer} />
      <p className="muted small center">答錯的句子會更常出現。</p>
    </>
  )
}
