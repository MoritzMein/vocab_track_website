import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <Link to="/" className="footer-brand">
        VocabTrack
      </Link>
      <nav className="footer-links" aria-label="Rechtliches und Kontakt">
        <Link to="/feedback">Feedback</Link>
        <Link to="/impressum">Impressum</Link>
        <Link to="/datenschutz">Datenschutzerklärung</Link>
      </nav>
    </footer>
  )
}
