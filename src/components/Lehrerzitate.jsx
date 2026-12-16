import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import './Lehrerzitate.css'

// Wörtliche Auszüge aus den freigegebenen Zitaten (Dezember 2026), Kürzungen mit […]
// marker: Kernaussage, die beim Hover angestrichen wird (muss wörtlich im Text stehen)
const ZITATE = [
  {
    text: 'Vokabellernen und Vokabeltests sind für Lehrkräfte oft mit viel Korrekturaufwand und für die Schülerinnen und Schüler häufig mit geringer Motivation verbunden. […] Für mich hat VocabTrack die Vokabelarbeit in meinem Englischkurs sehr erleichtert. […] Vokabeltests werden direkt ausgewertet und korrigiert, und in der Übersicht sehe ich auf einen Blick, wer gut vorbereitet ist und bei welchen Wörtern es noch hakt.',
    marker: 'die Vokabelarbeit in meinem Englischkurs sehr erleichtert',
    name: 'Frau Hönekop',
    fach: 'Englisch',
    icon: '/languages/englisch.svg',
  },
  {
    text: 'Vokabellernen gehört zum Sprachenunterricht einfach dazu. VocabTrack bietet die Chance, diesen wichtigen Lernbereich zeitgemäß und transparent zu gestalten.',
    marker: 'zeitgemäß und transparent',
    name: 'Frau Brosda',
    fach: 'Französisch',
    icon: '/languages/franzoesisch.svg',
  },
  {
    text: 'Ich freue mich wirklich sehr darauf, die App in meinen Unterricht zu integrieren! Sie schließt aus meiner Sicht genau eine Lücke, die es im Fremdsprachenunterricht bisher noch gab.',
    marker: 'genau eine Lücke',
    name: 'Frau De Jong',
    fach: 'Niederländisch',
    icon: '/languages/niederlaendisch.svg',
  },
]

export default function Lehrerzitate() {
  const listRef = useRef(null)

  // Ohne Maus (Handy): Effekte einmal auslösen, sobald eine Karte ins Bild scrollt
  useEffect(() => {
    if (!window.matchMedia('(hover: none)').matches) return
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('zitate-item--aktiv')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.6 })
    Array.from(listRef.current.children).forEach(item => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="zitate">
      <h2 className="zitate-heading">Das sagen Lehrer über VocabTrack</h2>
      <ul className="zitate-list" ref={listRef}>
        {ZITATE.map(zitat => (
          <li key={zitat.name}>
            <Zitat {...zitat} />
          </li>
        ))}
      </ul>
      <Link to="/pilotprojekt" className="zitate-link">Zur Auswertung des Pilotprojekts</Link>
    </section>
  )
}

// Einzelne Zitatkarte, auch auf der Kontaktseite
export function Zitat({ text, marker, name, fach, icon }) {
  const [davor, danach] = marker ? text.split(marker) : [text]
  return (
    <figure className="zitat">
      <blockquote>
        „{davor}{marker && <span className="zitat-marker">{marker}</span>}{danach}“
      </blockquote>
      <figcaption>
        <img src={icon} alt="" width="36" height="36" />
        <span>
          <span className="zitat-name">{name}</span>
          <span className="zitat-fach">{fach}</span>
        </span>
      </figcaption>
    </figure>
  )
}
