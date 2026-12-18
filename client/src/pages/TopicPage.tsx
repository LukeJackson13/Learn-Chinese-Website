import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { topics, type Phrase, type PictureWord } from '../data/topics'
import { speak, stopSpeaking } from '../speech'
import { NotFound } from './NotFound'

const NORMAL_RATE = 0.8
const SLOW_RATE = 0.5

function shuffled<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

interface CardProps {
  word: PictureWord
  hidden: boolean
  playingKey: string | null
  showPinyin: boolean
  showEnglish: boolean
  onPlay: (key: string, text: string, rate: number) => void
  onReveal: (word: PictureWord) => void
}

function PictureCard({ word, hidden, playingKey, showPinyin, showEnglish, onPlay, onReveal }: CardProps) {
  const playing = playingKey === word.hanzi
  return (
    <div className={`picture-card${playing ? ' is-playing' : ''}${hidden ? ' is-hidden' : ''}`}>
      <button
        type="button"
        className="picture-card-main"
        onClick={() => { onReveal(word); onPlay(word.hanzi, word.hanzi, NORMAL_RATE) }}
        aria-label={hidden ? 'Hidden word: say it, then click to check' : `Play ${word.hanzi}, ${word.english}`}
      >
        <span className="picture-card-picture" aria-hidden="true">{word.picture}</span>
        {hidden
          ? <span className="picture-card-hint muted small">Say it, then click to check</span>
          : <>
              <span className="picture-card-hanzi hanzi">{word.hanzi}</span>
              {showPinyin && <span className="pinyin">{word.pinyin}</span>}
              {showEnglish && <span className="small muted">{word.english}</span>}
            </>}
      </button>
      {!hidden && (
        <>
          <button type="button" className="btn btn-ghost btn-sm picture-card-slow" onClick={() => onPlay(word.hanzi, word.hanzi, SLOW_RATE)} aria-label={`Play ${word.hanzi} slowly`}>🐢</button>
          {word.phrase && (
            <button
              type="button"
              className={`picture-card-phrase${playingKey === word.phrase.hanzi ? ' is-playing' : ''}`}
              onClick={() => onPlay(word.phrase!.hanzi, word.phrase!.hanzi, NORMAL_RATE)}
              aria-label={`Play ${word.phrase.hanzi}, ${word.phrase.english}`}
            >
              <span aria-hidden="true">🔊</span>
              <span className="hanzi">{word.phrase.hanzi}</span>
              {showPinyin && <span className="pinyin">{word.phrase.pinyin}</span>}
              {showEnglish && <span className="small muted">{word.phrase.english}</span>}
            </button>
          )}
        </>
      )}
    </div>
  )
}

function SentenceRow({ sentence, playingKey, showPinyin, showEnglish, onPlay }: {
  sentence: Phrase
  playingKey: string | null
  showPinyin: boolean
  showEnglish: boolean
  onPlay: (key: string, text: string, rate: number) => void
}) {
  return (
    <li className={`topic-sentence${playingKey === sentence.hanzi ? ' is-playing' : ''}`}>
      <div className="topic-sentence-text">
        <span className="hanzi topic-sentence-hanzi">{sentence.hanzi}</span>
        {showPinyin && <span className="pinyin">{sentence.pinyin}</span>}
        {showEnglish && <span className="small muted">{sentence.english}</span>}
      </div>
      <div className="topic-sentence-actions">
        <button type="button" className="btn btn-sm" onClick={() => onPlay(sentence.hanzi, sentence.hanzi, NORMAL_RATE)} aria-label={`Play ${sentence.hanzi}`}>🔊 Listen</button>
        <button type="button" className="btn btn-sm" onClick={() => onPlay(sentence.hanzi, sentence.hanzi, SLOW_RATE)} aria-label={`Play ${sentence.hanzi} slowly`}>🐢 Slow</button>
      </div>
    </li>
  )
}

export function TopicPage() {
  const { id } = useParams()
  const topic = topics.find(t => t.id === id)

  const [playingKey, setPlayingKey] = useState<string | null>(null)
  const [showPinyin, setShowPinyin] = useState(true)
  const [showEnglish, setShowEnglish] = useState(true)
  const [practice, setPractice] = useState(false)
  const [revealed, setRevealed] = useState<Set<string>>(new Set())
  const [order, setOrder] = useState<PictureWord[]>([])
  const run = useRef(0)

  const allWords = useMemo(() => topic?.groups.flatMap(g => g.words) ?? [], [topic])

  useEffect(() => () => stopSpeaking(), [])

  if (!topic) return <NotFound />

  const play = (key: string, text: string, rate: number) => {
    const current = ++run.current
    setPlayingKey(key)
    speak(text, { rate, warmUp: text, onEnd: () => { if (run.current === current) setPlayingKey(null) } })
  }

  // Practice mode: every picture, mixed up, with its word hidden until you click it.
  const startPractice = () => {
    setOrder(shuffled(allWords))
    setRevealed(new Set())
    setPractice(true)
  }
  const reveal = (word: PictureWord) => {
    if (!practice || revealed.has(word.hanzi)) return
    setRevealed(prev => new Set(prev).add(word.hanzi))
  }

  const card = (word: PictureWord) => (
    <PictureCard
      key={word.hanzi}
      word={word}
      hidden={practice && !revealed.has(word.hanzi)}
      playingKey={playingKey}
      showPinyin={showPinyin}
      showEnglish={showEnglish}
      onPlay={play}
      onReveal={reveal}
    />
  )

  return (
    <>
      <p className="small"><Link to="/topics">← All topics</Link></p>
      <h1 className="page-title">
        <span className="hanzi">{topic.title}</span> <span className="pinyin">{topic.pinyin}</span> · {topic.english}
      </h1>
      <p className="lead">Click a picture to hear the word, and 🐢 to hear it slowly. The line underneath shows the word in use: click it to hear that too.</p>

      <div className="dialogue-toolbar topic-toolbar">
        <label><input type="checkbox" checked={showPinyin} onChange={e => setShowPinyin(e.target.checked)} /> Show pinyin</label>
        <label><input type="checkbox" checked={showEnglish} onChange={e => setShowEnglish(e.target.checked)} /> Show English</label>
        {practice
          ? <>
              <button type="button" className="btn btn-sm" onClick={startPractice}>🔀 Shuffle again</button>
              <button type="button" className="btn btn-sm" onClick={() => setPractice(false)}>Show all words</button>
            </>
          : <button type="button" className="btn btn-sm btn-primary" onClick={startPractice}>Test yourself</button>}
      </div>

      {practice
        ? (
          <section>
            <h2 className="section-title">Test yourself · {revealed.size} / {order.length} checked</h2>
            <p className="muted">Look at each picture and say the word out loud, then click it to see and hear the answer.</p>
            <div className="picture-grid">{order.map(card)}</div>
          </section>
        )
        : topic.groups.map(g => (
          <section key={g.title}>
            <h2 className="section-title"><span className="hanzi">{g.title}</span> · {g.english}</h2>
            {g.note && <p className="muted">{g.note}</p>}
            <div className="picture-grid">{g.words.map(card)}</div>
          </section>
        ))}

      <section>
        <h2 className="section-title"><span className="hanzi">常用句子</span> · Useful sentences</h2>
        <ul className="topic-sentences">
          {topic.sentences.map(s => (
            <SentenceRow key={s.hanzi} sentence={s} playingKey={playingKey} showPinyin={showPinyin} showEnglish={showEnglish} onPlay={play} />
          ))}
        </ul>
      </section>
    </>
  )
}
