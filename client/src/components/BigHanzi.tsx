// The large characters on flashcards, quiz questions and the word of the day.
// Whole phrases are shown smaller so they stay on one line.
export function BigHanzi({ text }: { text: string }) {
  return <span className={text.length > 5 ? 'hanzi hanzi-xl is-phrase' : 'hanzi hanzi-xl'}>{text}</span>
}
