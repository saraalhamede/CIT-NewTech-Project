import { useEffect, useRef, useState } from 'react'
import './Header.css'
import logo from '../assets/madar-logo.png'

const links = [
  ['/', 'الرئيسية'],
  ['/courses', 'الدورات'],
  ['/departments', 'الأقسام'],
  ['/staff', 'طاقم المركز'],
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef(null)
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'

  useEffect(() => {
    if (!menuOpen) return
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 960px)')
    function onResize(event) {
      if (event.matches) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onResize)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  return (
    <header className="header" dir="rtl">
      <div className="header-container">
        <a className="header-logo" href="/" aria-label="مدار للتعلّم — الرئيسية">
          <img src={logo} alt="مدار للتعلّم" />
        </a>
        <button
          ref={toggleRef}
          className="header-menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="header-menu"
          aria-label={menuOpen ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={menuOpen ? 'M6 6l12 12M6 18L18 6' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>
        <div id="header-menu" className={`header-menu${menuOpen ? ' header-menu--open' : ''}`}>
          <nav className="header-nav" aria-label="التنقل الرئيسي">
            {links.map(([href, label]) => (
              <a key={href} href={href} className="header-nav-link" aria-current={pathname === href ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <a href="/login" className="header-login" onClick={() => setMenuOpen(false)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5M3 12h12m-5-5 5 5-5 5" />
            </svg>
            <span>تسجيل الدخول</span>
          </a>
        </div>
      </div>
    </header>
  )
}
