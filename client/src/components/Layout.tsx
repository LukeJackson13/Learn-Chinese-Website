import { useEffect, useRef } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router'
import { AudioHelp, DesktopSiteNotice } from './AudioHelp'

const links = [
  { to: '/', label: 'Home' },
  { to: '/vocabulary', label: 'Vocabulary' },
  { to: '/flashcards', label: 'Flashcards' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/tones', label: 'Tones' },
  { to: '/pronunciation', label: 'Pronunciation' },
  { to: '/lessons', label: 'Lessons' },
  { to: '/sounds', label: 'Sounds' },
  { to: '/topics', label: 'Topics' },
]

export function Layout() {
  const nav = useRef<HTMLElement>(null)
  const { pathname } = useLocation()

  // On phones the menu is one row you swipe: keep the current page's link in view.
  useEffect(() => {
    const link = nav.current?.querySelector<HTMLElement>('.active')
    if (nav.current && link) nav.current.scrollLeft = link.offsetLeft - (nav.current.clientWidth - link.offsetWidth) / 2
  }, [pathname])

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <NavLink to="/" className="brand"><span className="hanzi">中文</span> Learn Chinese</NavLink>
          <nav ref={nav}>
            {links.map(l => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className="nav-link">{l.label}</NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="container">
        <DesktopSiteNotice />
        <Outlet />
      </main>
      <footer className="container footer">© 2026 Learn Chinese · <AudioHelp /></footer>
    </>
  )
}
