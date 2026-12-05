import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Nav.css'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const navRef = useRef(null)
  const { pathname } = useLocation()

  // Dark nav while it sits above a black section (data-nav-dark)
  useEffect(() => {
    const hero = document.querySelector('[data-nav-dark]')
    if (!hero) {
      setDark(false)
      return
    }
    const update = () => {
      const navHeight = navRef.current?.offsetHeight ?? 0
      setDark(hero.getBoundingClientRect().bottom > navHeight)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname])

  return (
    <nav ref={navRef} className={`nav${dark ? ' nav--dark' : ''}`}>
      <div className="nav-left">
        <Link to="/" className="nav-brand-link" onClick={() => setOpen(false)}>
          <span className="nav-icon">
            <img src="/app-icon.png" alt="" width="32" height="32" />
            {/* Beim Hover wird aus dem Icon ein Pfeil zur Startseite */}
            <span className="nav-icon-arrow" aria-hidden="true"><ArrowLeftIcon /></span>
          </span>
          <span className="nav-brand">VocabTrack</span>
        </Link>
      </div>
      <div className="nav-right">
        <Link to="/konzept" className="nav-link">
          Konzept
        </Link>
        <Link to="/werdegang" className="nav-link">
          Werdegang
        </Link>
        <Link to="/wissenschaft" className="nav-link">
          Wissenschaft
        </Link>
        <Link to="/preise" className="nav-link">
          Preise
        </Link>
        <Link to="/schulen" className="nav-link">
          Kontakt aufnehmen
        </Link>
        <a
          href="https://apps.apple.com/de/app/vocab-track/id6753958684"
          className="nav-appstore"
          target="_blank"
          rel="noopener noreferrer"
        >
          <AppleIcon />
          App Store
        </a>
        <button
          className={`nav-hamburger${open ? ' nav-hamburger--open' : ''}`}
          onClick={() => setOpen(o => !o)}
          aria-label="Menü öffnen"
        >
          {open ? <CloseIcon /> : <HamburgerIcon />}
        </button>
      </div>

      <div className={`nav-mobile-menu${open ? ' nav-mobile-menu--open' : ''}`}>
        <Link to="/konzept" className="nav-mobile-link" onClick={() => setOpen(false)}>
          Konzept
        </Link>
        <Link to="/werdegang" className="nav-mobile-link" onClick={() => setOpen(false)}>
          Werdegang
        </Link>
        <Link to="/wissenschaft" className="nav-mobile-link" onClick={() => setOpen(false)}>
          Wissenschaft
        </Link>
        <Link to="/preise" className="nav-mobile-link" onClick={() => setOpen(false)}>
          Preise
        </Link>
        <Link to="/schulen" className="nav-mobile-link" onClick={() => setOpen(false)}>
          Kontakt aufnehmen
        </Link>
        <a
          href="https://apps.apple.com/de/app/vocab-track/id6753958684"
          className="nav-mobile-appstore"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
        >
          <AppleIcon />
          Im App Store laden
        </a>
      </div>
    </nav>
  )
}

function ArrowLeftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M13 8H3M7.5 3.5L3 8l4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function HamburgerIcon() {
  return (
    <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
      <rect y="0" width="20" height="2" rx="1" fill="currentColor"/>
      <rect y="6" width="20" height="2" rx="1" fill="currentColor"/>
      <rect y="12" width="20" height="2" rx="1" fill="currentColor"/>
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M1 1L15 15M15 1L1 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}

function AppleIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 814 1000" fill="currentColor">
      <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-42.2-150.3-99.7C27.2 736.4 1 656.8 1 577.4C1 384.5 127.4 282.7 252.3 282.7c61.6 0 112.7 40.5 151.6 40.5 37.2 0 95.7-42.7 165.1-42.7 26.5 0 108.2 2.6 168.1 80.4zm-240-166.1c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/>
    </svg>
  )
}
