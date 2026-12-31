import { Link } from 'react-router'
import { allPhrases, businessTopics, phrasesOf } from '../../data/businessEnglish'
import { useScores } from './progress'

export function EnglishHome() {
  const { scores, offline } = useScores()
  const weak = allPhrases
    .filter(p => (scores[p.id]?.incorrect ?? 0) > (scores[p.id]?.correct ?? 0))
    .sort((a, b) => scores[b.id].incorrect - scores[a.id].incorrect)
    .slice(0, 5)

  return (
    <>
      <h1 className="page-title">活動與部落格英文</h1>
      <p className="lead">從情境學道地的說法：先想想你會怎麼說，再看看母語人士怎麼說。</p>
      {offline && <p className="alert alert-error">目前無法連線，練習紀錄暫時不會儲存。</p>}

      <div className="grid grid-2">
        {businessTopics.map(t => {
          const phrases = phrasesOf(t)
          const done = phrases.filter(p => scores[p.id]).length
          return (
            <Link key={t.id} to={`/english/topics/${t.id}`} className="card link-card">
              <span className="link-card-icon" aria-hidden="true">{t.icon}</span>
              <span className="link-card-body">
                <span className="link-card-title">{t.title} · <span lang="en">{t.english}</span></span>
                <span className="muted small">{t.summary}</span>
                <span className="small">已練習 {done} / {phrases.length} 句</span>
              </span>
              <span className="link-card-arrow" aria-hidden="true">→</span>
            </Link>
          )
        })}
        <Link to="/english/mistakes" className="card link-card">
          <span className="link-card-icon" aria-hidden="true">💡</span>
          <span className="link-card-body">
            <span className="link-card-title">常見錯誤</span>
            <span className="muted small">中文母語者容易寫錯的英文，以及原因。</span>
          </span>
          <span className="link-card-arrow" aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="button-row">
        <Link to="/english/practice" className="btn btn-primary">開始練習</Link>
        <Link to="/english/practice?mode=gap" className="btn">填空挑戰</Link>
      </div>

      {weak.length > 0 && (
        <section>
          <h2 className="section-title">需要多練習</h2>
          <ul className="topic-sentences">
            {weak.map(p => (
              <li key={p.id} className="topic-sentence">
                <span className="topic-sentence-text"><span lang="en" className="phrase-english">{p.english}</span><span className="phrase-chinese">{p.chinese}</span></span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
