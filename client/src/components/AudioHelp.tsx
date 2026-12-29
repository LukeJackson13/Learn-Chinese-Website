import { useEffect, useState } from 'react'
import { getChineseVoices, isAndroid, onSpeechProblem, speak } from '../speech'

// Footer link plus a panel that opens by itself when a word can't be played, with how to fix it on this device.
export function AudioHelp() {
  const [open, setOpen] = useState(false)
  const [reason, setReason] = useState('')

  useEffect(() => onSpeechProblem(r => { setReason(r); setOpen(true) }), [])

  const voices = open ? getChineseVoices() : []

  return (
    <>
      <button type="button" className="link-button" onClick={() => { setReason(''); setOpen(true) }}>No sound?</button>
      {open && (
        <div className="audio-help" role="dialog" aria-label="Sound help">
          <strong>{reason ? 'This device couldn’t play the Chinese audio' : 'No sound?'}</strong>
          {isAndroid ? (
            <ol>
              <li>Turn up the <b>media</b> volume while a word is playing.</li>
              <li>Open the phone’s Settings and search for <b>Text-to-speech</b>.</li>
              <li>Set the preferred engine to <b>Google</b> (“Speech Recognition &amp; Synthesis”), not Samsung.</li>
              <li>Tap the ⚙ beside it, then <b>Install voice data</b>, and download <b>Chinese (Taiwan)</b>.</li>
              <li>Close Chrome completely and open this site again.</li>
            </ol>
          ) : (
            <p>Check the volume, then try Microsoft Edge, which has Chinese (Taiwan) voices built in.</p>
          )}
          <p className="muted small">
            Chinese voices found: {voices.length}{voices[0] && ` (${voices[0].name}, ${voices[0].lang})`}{reason && ` · ${reason}`}
          </p>
          <div className="button-row">
            <button type="button" className="btn btn-primary" onClick={() => speak('你好')}>🔊 Test: 你好</button>
            <button type="button" className="btn" onClick={() => setOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  )
}

// Chrome's "Desktop site" option lays pages out for a wide screen, so everything is tiny or runs off the side.
// The page can't switch it off, so say how.
export function DesktopSiteNotice() {
  const [show, setShow] = useState(() =>
    navigator.maxTouchPoints > 0 && Math.min(screen.width, screen.height) < 600 && window.innerWidth > screen.width * 1.5)
  if (!show) return null
  return (
    <p className="alert desktop-notice">
      Your browser is showing the wide computer version. Tap ⋮ and untick <b>Desktop site</b> to fit your phone.{' '}
      <button type="button" className="link-button" onClick={() => setShow(false)}>Hide</button>
    </p>
  )
}
