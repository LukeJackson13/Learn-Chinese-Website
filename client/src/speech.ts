// Text-to-speech using the browser's built-in Chinese voices.
// Prefers Taiwan voices (TOCFL listening is Taiwan Mandarin), then "Natural"/"Online" ones, which sound clearest.

const synth: SpeechSynthesis | undefined = typeof window !== 'undefined' ? window.speechSynthesis : undefined
const VOICE_KEY = 'voice'

// Android has its own speech app, which doesn't need (and can be muted by) the wake-up tricks used on computers.
export const isAndroid = typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent)

// Browsers load the voice list after the first request for it, so ask early.
synth?.getVoices()

function score(v: SpeechSynthesisVoice) {
  let n = 0
  if (/zh[-_]TW/i.test(v.lang)) n += 100
  else if (/zh[-_]CN|cmn/i.test(v.lang)) n += 50
  else if (/^zh/i.test(v.lang)) n += 30
  if (/natural|online|neural/i.test(v.name)) n += 40
  if (/google/i.test(v.name)) n += 20
  return n
}

export const speechSupported = !!synth

export function getChineseVoices(): SpeechSynthesisVoice[] {
  if (!synth) return []
  return synth.getVoices().filter(v => /^(zh|cmn)/i.test(v.lang)).sort((a, b) => score(b) - score(a))
}

export function getSavedVoiceName(): string | null {
  try { return localStorage.getItem(VOICE_KEY) } catch { return null }
}

export function saveVoiceName(name: string) {
  try { localStorage.setItem(VOICE_KEY, name) } catch { /* storage unavailable */ }
}

function currentVoice() {
  const voices = getChineseVoices()
  const saved = getSavedVoiceName()
  return voices.find(v => v.name === saved) ?? voices[0] ?? null
}

// Keep the audio output awake so the start of the first sound is not cut off.
let keepAlive: AudioContext | null = null
function wakeAudio() {
  if (keepAlive) {
    if (keepAlive.state === 'suspended') void keepAlive.resume()
    return
  }
  try {
    keepAlive = new AudioContext()
    const osc = keepAlive.createOscillator()
    const gain = keepAlive.createGain()
    osc.frequency.value = 20
    gain.gain.value = 0.0005
    osc.connect(gain).connect(keepAlive.destination)
    osc.start()
  } catch { /* no Web Audio */ }
}

// Tells the page when a word couldn't be played, so it can show how to fix it.
type ProblemListener = (reason: string) => void
const problemListeners = new Set<ProblemListener>()
export function onSpeechProblem(listener: ProblemListener): () => void {
  problemListeners.add(listener)
  return () => { problemListeners.delete(listener) }
}
const reportProblem = (reason: string) => problemListeners.forEach(l => l(reason))

const START_TIMEOUT = 5000
let startTimer: ReturnType<typeof setTimeout> | undefined
let speakTimer: ReturnType<typeof setTimeout> | undefined
// Chrome can drop an utterance (and its events) that nothing refers to any more.
let active: SpeechSynthesisUtterance[] = []

interface SpeakOptions {
  rate?: number
  // Spoken silently first: the first syllable after the engine starts often comes out wrong.
  warmUp?: string
  onEnd?: () => void
}

export function speak(text: string, { rate = 0.8, warmUp, onEnd }: SpeakOptions = {}) {
  if (!text) return
  if (!synth) {
    reportProblem('this browser has no speech')
    onEnd?.()
    return
  }
  const firstTime = !isAndroid && !keepAlive
  if (!isAndroid) wakeAudio()
  stopSpeaking()

  const voice = currentVoice()
  const make = (t: string) => {
    const u = new SpeechSynthesisUtterance(t)
    // Android lists languages as zh_TW, but only accepts zh-TW.
    u.lang = voice?.lang.replace('_', '-') ?? 'zh-TW'
    u.onstart = () => clearTimeout(startTimer)
    if (voice) u.voice = voice
    return u
  }

  const utterance = make(text)
  utterance.rate = rate
  utterance.onend = () => { clearTimeout(startTimer); onEnd?.() }
  utterance.onerror = e => {
    // Being cut off by the next word is normal.
    if (e.error !== 'interrupted' && e.error !== 'canceled') {
      clearTimeout(startTimer)
      reportProblem(e.error)
    }
    onEnd?.()
  }

  active = [utterance]
  speakTimer = setTimeout(() => {
    startTimer = setTimeout(() => reportProblem('nothing played'), START_TIMEOUT)
    if (warmUp && !isAndroid) {
      const w = make(warmUp)
      w.volume = 0
      w.rate = 1.3
      active.push(w)
      synth.speak(w)
    }
    synth.speak(utterance)
  }, firstTime ? 600 : 150)
}

export function stopSpeaking() {
  clearTimeout(speakTimer)
  clearTimeout(startTimer)
  synth?.cancel()
}

// Calls back whenever the browser's voice list loads or changes.
export function onVoicesChanged(callback: () => void): () => void {
  if (!synth) return () => {}
  synth.addEventListener('voiceschanged', callback)
  const timer = setTimeout(callback, 800)
  return () => {
    synth.removeEventListener('voiceschanged', callback)
    clearTimeout(timer)
  }
}
