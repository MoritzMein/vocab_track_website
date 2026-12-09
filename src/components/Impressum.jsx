import './Rechtliches.css'

export default function Impressum() {
  return (
    <section className="legal">
      <div className="legal-inner">
        <h1 className="legal-heading">Impressum</h1>
        <p className="legal-stand">Angaben gemäß § 5 DDG</p>

        <h2>Anbieter der App „Vocab Track“ und der Website www.vocab-track.com</h2>
        <address className="legal-address">
          Moritz Mein (Entwickler, minderjährig)<br />
          gesetzlich vertreten durch:<br />
          Lidia Mein und Dominic Mein<br />
          Am Schultendiek 36<br />
          46284 Dorsten<br />
          Deutschland
        </address>

        <h2>Kontakt</h2>
        <p>
          E-Mail: <a href="mailto:kontakt@vocab-track.com">kontakt@vocab-track.com</a><br />
          Telefon: <a href="tel:+4917664031682">+49 176 64031682</a>
        </p>

        <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
        <address className="legal-address">
          Lidia Mein und Dominic Mein<br />
          Am Schultendiek 36<br />
          46284 Dorsten<br />
          Deutschland
        </address>
      </div>
    </section>
  )
}
