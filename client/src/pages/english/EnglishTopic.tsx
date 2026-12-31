import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { businessTopics, type BusinessPhrase } from '../../data/businessEnglish'
import { NotFound } from '../NotFound'
import { PhraseAudio } from './PhraseAudio'

function PhraseRow({ phrase, hidden }: { phrase: BusinessPhrase; hidden: boolean }) {
  const [shown, setShown] = useState(false)
  return (
    <li className="phrase-row">
      <span className="muted small">{phrase.situation}</span>
      {hidden && !shown ? (
        <>
          <span className="phrase-chinese">{phrase.chinese}</span>
          <button type="button" className="btn btn-sm phrase-reveal" onClick={() => setShown(true)}>先自己說說看，再點這裡看答案</button>
        </>
      ) : (
        <>
          <span className="phrase-english" lang="en">{phrase.english}</span>
          <span className="phrase-chinese">{phrase.chinese}</span>
          {phrase.note && <span className="muted phrase-note">{phrase.note}</span>}
          <PhraseAudio text={phrase.english} />
        </>
      )}
    </li>
  )
}

export function EnglishTopic() {
  const { id } = useParams()
  const [hidden, setHidden] = useState(false)
  const topic = businessTopics.find(t => t.id === id)
  if (!topic) return <NotFound />

  return (
    <>
      <p className="small"><Link to="/english">← 回首頁</Link></p>
      <h1 className="page-title">{topic.title} <small className="muted" lang="en">{topic.english}</small></h1>
      <p className="lead">{topic.summary}</p>
      <div className="toolbar">
        <button type="button" className="btn" aria-pressed={hidden} onClick={() => setHidden(!hidden)}>{hidden ? '顯示英文' : '隱藏英文，考考自己'}</button>
        <Link to={`/english/practice?topic=${topic.id}`} className="btn btn-primary">練習這個主題</Link>
      </div>
      {topic.groups.map(g => (
        <section key={g.title}>
          <h2 className="section-title">{g.title}</h2>
          <ul className="topic-sentences">
            {/* The key resets each row when the English is hidden again. */}
            {g.phrases.map(p => <PhraseRow key={`${p.id}-${hidden}`} phrase={p} hidden={hidden} />)}
          </ul>
        </section>
      ))}
    </>
  )
}
