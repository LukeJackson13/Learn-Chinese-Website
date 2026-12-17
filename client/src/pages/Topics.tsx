import { Link } from 'react-router'
import { topics } from '../data/topics'

export function Topics() {
  return (
    <>
      <h1 className="page-title">Topics</h1>
      <p className="lead">
        Picture vocabulary by topic. Listen to each word, then test yourself with the words hidden.
      </p>

      <div className="grid grid-2">
        {topics.map(t => {
          const words = t.groups.flatMap(g => g.words)
          return (
            <Link key={t.id} to={`/topics/${t.id}`} className="card link-card">
              <span className="link-card-body">
                <span className="link-card-title"><span className="hanzi">{t.title}</span> · {t.english}</span>
                <span className="topic-card-pictures" aria-hidden="true">{words.slice(0, 6).map(w => w.picture).join('')}</span>
                <span className="small muted">{t.summary}</span>
                <span className="small muted">{words.length} words · {t.sentences.length} sentences</span>
              </span>
              <span className="link-card-arrow" aria-hidden="true">→</span>
            </Link>
          )
        })}
      </div>
    </>
  )
}
