import { useEffect, useState } from 'react'
import { NavLink, Outlet } from 'react-router'
import { DesktopSiteNotice } from '../../components/AudioHelp'
import { describeEnglishVoices, onSpeechProblem, stopSpeaking } from '../../speech'

const links = [
  { to: '/english', label: '首頁' },
  { to: '/english/practice', label: '練習' },
  { to: '/english/mistakes', label: '常見錯誤' },
]

// The business English section: its own menu, in Traditional Chinese.
export function EnglishLayout() {
  const [problem, setProblem] = useState('')

  useEffect(() => {
    const oldTitle = document.title
    const oldLang = document.documentElement.lang
    document.title = '商務英文'
    document.documentElement.lang = 'zh-Hant-TW'
    const stopListening = onSpeechProblem(setProblem)
    return () => {
      document.title = oldTitle
      document.documentElement.lang = oldLang
      stopListening()
      stopSpeaking()
    }
  }, [])

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <NavLink to="/english" className="brand">商務英文 <span lang="en">Business English</span></NavLink>
          <nav>
            {links.map(l => <NavLink key={l.to} to={l.to} end={l.to === '/english'} className="nav-link">{l.label}</NavLink>)}
          </nav>
        </div>
      </header>
      <main className="container">
        <DesktopSiteNotice />
        {problem && (
          <p className="audio-help" role="alert">
            無法播放英文語音。請先調高媒體音量；如果還是沒有聲音，請到手機「設定」搜尋「文字轉語音」，安裝英文語音。{' '}
            <button type="button" className="link-button" onClick={() => setProblem('')}>關閉</button>
            <br /><span className="small">英文語音：{describeEnglishVoices()} · {problem}</span>
          </p>
        )}
        <Outlet />
      </main>
      <footer className="container footer">© 2026 商務英文</footer>
    </>
  )
}
