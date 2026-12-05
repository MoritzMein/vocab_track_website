import { Link } from 'react-router-dom'
import './Preise.css'

// Preise pro Jahr. Bei Änderungen auch die Beschreibung in seo.js anpassen.
const PLANS = [
  {
    name: 'Lehrkräfte',
    price: '0 €',
    period: 'kostenlos',
    text: 'Kurse anlegen, Klassen einladen und den Lernstand sehen.',
  },
  {
    name: 'Schüler',
    price: '7,99 €',
    period: 'pro Jahr · eine Sprache',
    text: 'Alle Abfragen, Lernspiele und Vokabeltests in einer Sprache.',
    highlight: true,
  },
  {
    name: 'Jede weitere Sprache',
    price: '3,99 €',
    period: 'pro Jahr',
    text: 'Zum Beispiel Englisch und Französisch zusammen für 11,98 € im Jahr.',
  },
]

const FINANCING = [
  {
    title: 'Elternfinanzierung',
    text: 'Die Eltern übernehmen die Lizenz ihres Kindes, ähnlich wie bei einem Arbeitsheft. Mit 7,99 € im Jahr kostet VocabTrack weniger als 70 Cent im Monat.',
  },
  {
    title: 'Schulbudget oder Förderverein',
    text: 'Die Schule oder der Förderverein übernimmt die Lizenzen für ganze Klassen. Sprechen Sie uns an, dann klären wir die Abrechnung gemeinsam.',
  },
  {
    title: 'DigitalPakt Schule 2.0',
    text: 'Bund und Länder fördern mit dem DigitalPakt 2.0 die Digitalisierung an Schulen. Ob Lizenzen für VocabTrack darüber finanziert werden können, hängt von Bundesland und Schulträger ab. Wir unterstützen Sie gern bei der Abstimmung.',
  },
]

export default function Preise() {
  return (
    <main className="preise page-enter">
      <header className="preise-header">
        <p className="preise-brand"><span>Preise</span></p>
        <h1>Einfache Preise für die ganze Klasse</h1>
        <p className="preise-intro">
          Für Lehrkräfte ist VocabTrack kostenlos. Schüler zahlen eine Jahreslizenz pro Sprache.
        </p>
      </header>

      <section className="preise-section" aria-label="Preise">
        <ul className="preise-plans">
          {PLANS.map(plan => (
            <li key={plan.name} className={`preise-card${plan.highlight ? ' preise-card--highlight' : ''}`}>
              <h2>{plan.name}</h2>
              <p className="preise-price">{plan.price}</p>
              <p className="preise-period">{plan.period}</p>
              <p className="preise-card-text">{plan.text}</p>
            </li>
          ))}
        </ul>
        <p className="preise-note">Alle Preise inkl. MwSt.</p>
      </section>

      <section className="preise-section" aria-labelledby="preise-finanzierung">
        <h2 id="preise-finanzierung" className="preise-heading">Wer bezahlt?</h2>
        <p className="preise-lead">Je nach Schule gibt es verschiedene Wege, die Lizenzen zu finanzieren.</p>
        <ul className="preise-financing">
          {FINANCING.map(item => (
            <li key={item.title} className="preise-card">
              <h3>{item.title}</h3>
              <p className="preise-card-text">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="preise-section preise-trial" aria-labelledby="preise-testen">
        <h2 id="preise-testen">Zwei Monate kostenlos testen</h2>
        <p>
          Bevor Kosten entstehen, testen Sie VocabTrack zwei Monate lang kostenlos in einigen Kursen.
          Erst dann entscheiden Sie, ob Sie VocabTrack weiter nutzen möchten.
        </p>
        <Link to="/schulen#anfrage" className="preise-button">Kontakt aufnehmen</Link>
      </section>
    </main>
  )
}
