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

// How natural it sounds matters most: the basic voices built into Windows are robotic. Then British over American.
function englishVoices(): SpeechSynthesisVoice[] {
  const rank = (v: SpeechSynthesisVoice) =>
    (/en[-_]GB/i.test(v.lang) ? 100 : /en[-_]US/i.test(v.lang) ? 50 : 0) + (/natural|neural/i.test(v.name) ? 400 : /google|online/i.test(v.name) ? 200 : 0)
  return synth?.getVoices().filter(v => /^en/i.test(v.lang)).sort((a, b) => rank(b) - rank(a)) ?? []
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

// How long to wait for a voice to start before trying the next one. Online voices on computers can be slow.
const START_TIMEOUT = isAndroid ? 2500 : 5000
let startTimer: ReturnType<typeof setTimeout> | undefined
let speakTimer: ReturnType<typeof setTimeout> | undefined
// Chrome can drop an utterance (and its events) that nothing refers to any more.
let active: SpeechSynthesisUtterance[] = []

interface SpeakOptions {
  language?: 'zh' | 'en'
  rate?: number
  // Spoken silently first: the first syllable after the engine starts often comes out wrong.
  warmUp?: string
  onEnd?: () => void
}

export function speak(text: string, { language = 'zh', rate = 0.8, warmUp, onEnd }: SpeakOptions = {}) {
  if (!text) return
  if (!synth) {
    reportProblem('this browser has no speech')
    onEnd?.()
    return
  }
  const firstTime = !isAndroid && !keepAlive
  if (!isAndroid) wakeAudio()
  stopSpeaking()

  // Phones sometimes list a voice they can't play. If one fails or stays silent, ask for the language alone and
  // let the phone choose, then try the next closest accent.
  const voice = language === 'en' ? englishVoices()[0] ?? null : currentVoice()
  const attempts: { voice: SpeechSynthesisVoice | null; lang: string }[] = [
    // Android lists languages as zh_TW, but only accepts zh-TW.
    ...(voice ? [{ voice, lang: voice.lang.replace('_', '-') }] : []),
    ...(language === 'en' ? ['en-GB', 'en-US'] : ['zh-TW', 'zh-CN']).map(lang => ({ voice: null, lang })),
  ]
  const failures: string[] = []

  function attempt(n: number) {
    const { voice, lang } = attempts[n]
    let over = false

    const fail = (reason: string) => {
      over = true
      clearTimeout(startTimer)
      failures.push(`${voice?.name ?? lang}: ${reason}`)
      synth!.cancel()
      if (n + 1 < attempts.length) {
        speakTimer = setTimeout(() => attempt(n + 1), 150)
        return
      }
      reportProblem(failures.join(' / '))
      onEnd?.()
    }

    const make = (t: string) => {
      const u = new SpeechSynthesisUtterance(t)
      u.lang = lang
      if (voice) u.voice = voice
      u.onstart = () => clearTimeout(startTimer)
      return u
    }

    const utterance = make(text)
    utterance.rate = rate
    utterance.onend = () => {
      if (over) return
      over = true
      clearTimeout(startTimer)
      onEnd?.()
    }
    utterance.onerror = e => {
      if (over) return
      // Being cut off by the next word is normal.
      if (e.error === 'interrupted' || e.error === 'canceled') {
        over = true
        onEnd?.()
      } else {
        fail(e.error)
      }
    }

    active = [utterance]
    startTimer = setTimeout(() => fail('silent'), START_TIMEOUT)
    if (warmUp && !isAndroid) {
      const w = make(warmUp)
      w.volume = 0
      w.rate = 1.3
      active.push(w)
      synth!.speak(w)
    }
    synth!.speak(utterance)
  }

  speakTimer = setTimeout(() => attempt(0), firstTime ? 600 : 150)
}

export function stopSpeaking() {
  clearTimeout(speakTimer)
  clearTimeout(startTimer)
  synth?.cancel()
}

// For the sound help: how many English voices this device offers, and the one that would be used.
export function describeEnglishVoices(): string {
  const voices = englishVoices()
  return `${voices.length}${voices[0] ? ` (${voices[0].name}, ${voices[0].lang})` : ''}`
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
