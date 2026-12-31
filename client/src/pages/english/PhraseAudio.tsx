import { speak } from '../../speech'

// Normal and slow playback for an English sentence.
export function PhraseAudio({ text }: { text: string }) {
  return (
    <span className="topic-sentence-actions">
      <button type="button" className="btn btn-sm" aria-label={`播放：${text}`} onClick={() => speak(text, { language: 'en', rate: 1 })}>🔊 播放</button>
      <button type="button" className="btn btn-sm" aria-label={`慢速播放：${text}`} onClick={() => speak(text, { language: 'en', rate: 0.7 })}>🐢 慢速</button>
    </span>
  )
}
