import { mistakes } from '../../data/businessEnglish'
import { PhraseAudio } from './PhraseAudio'

export function EnglishMistakes() {
  return (
    <>
      <h1 className="page-title">常見錯誤</h1>
      <p className="lead">這些錯誤多半是直接從中文翻譯過來的，寫信和寫文章時可以特別留意。</p>
      <ul className="topic-sentences">
        {mistakes.map(m => (
          <li key={m.wrong} className="phrase-row">
            <span className="mistake-wrong" lang="en"><span aria-hidden="true">✗ </span><span className="visually-hidden">錯誤：</span><s>{m.wrong}</s></span>
            <span className="phrase-english" lang="en"><span aria-hidden="true">✓ </span><span className="visually-hidden">正確：</span>{m.right}</span>
            <span className="phrase-chinese">{m.chinese}</span>
            <span className="muted phrase-note">{m.why}</span>
            <PhraseAudio text={m.right} />
          </li>
        ))}
      </ul>
    </>
  )
}
