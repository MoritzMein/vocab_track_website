// Nimmt die Daten aus dem Feedback- und dem Schulen-Formular an und schickt sie
// per E-Mail (Google Workspace, SMTP) an kontakt@vocab-track.com.
// Zugangsdaten kommen aus den Vercel-Umgebungsvariablen SMTP_USER und SMTP_PASSWORD.
import nodemailer from 'nodemailer'

const EMPFAENGER = 'kontakt@vocab-track.com'
const ABSENDER = '"VocabTrack Website" <kontakt@vocab-track.com>'

const KATEGORIEN = {
  bug: 'Bug',
  problem: 'Problem',
  feedback: 'Feedback',
  verbesserung: 'Verbesserungsvorschlag',
}

const EMAIL_MUSTER = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Wert als Text holen, Leerzeichen am Rand entfernen
function text(wert) {
  return typeof wert === 'string' ? wert.trim() : ''
}

// Für Betreffzeilen: keine Zeilenumbrüche zulassen
function einzeilig(wert) {
  return wert.replace(/[\r\n]+/g, ' ')
}

function pruefen(daten) {
  const fehler = []
  const formular = text(daten.formular)
  const email = text(daten.email)
  const nachricht = text(daten.nachricht)

  if (email && (email.length > 254 || !EMAIL_MUSTER.test(email))) {
    fehler.push({ field: 'email', message: 'Bitte gib eine gültige E-Mail-Adresse ein.' })
  }
  if (nachricht.length > 5000) {
    fehler.push({ field: 'nachricht', message: 'Die Nachricht ist zu lang (höchstens 5000 Zeichen).' })
  }

  if (formular === 'feedback') {
    const kategorie = text(daten.kategorie)
    if (!KATEGORIEN[kategorie]) {
      fehler.push({ field: 'kategorie', message: 'Bitte wähle eine Kategorie.' })
    }
    if (!nachricht) {
      fehler.push({ field: 'nachricht', message: 'Bitte beschreibe dein Anliegen.' })
    }
    return {
      fehler,
      mail: {
        betreff: `Website-Feedback: ${KATEGORIEN[kategorie] || 'ohne Kategorie'}`,
        antwortAn: email || undefined,
        inhalt: [
          `Kategorie: ${KATEGORIEN[kategorie] || '-'}`,
          `E-Mail: ${email || '(nicht angegeben)'}`,
          '',
          nachricht,
        ].join('\n'),
      },
    }
  }

  if (formular === 'schulen') {
    const name = text(daten.name)
    const schule = text(daten.schule)
    if (!name || name.length > 200) {
      fehler.push({ field: 'name', message: 'Bitte geben Sie Ihren Namen an.' })
    }
    if (!schule || schule.length > 200) {
      fehler.push({ field: 'schule', message: 'Bitte geben Sie Schule und Ort an.' })
    }
    if (!email) {
      fehler.push({ field: 'email', message: 'Bitte geben Sie Ihre E-Mail-Adresse an.' })
    }
    return {
      fehler,
      mail: {
        betreff: `Schulanfrage: ${einzeilig(schule)}`,
        antwortAn: email || undefined,
        inhalt: [
          `Name: ${name}`,
          `Schule & Ort: ${schule}`,
          `E-Mail: ${email}`,
          '',
          nachricht || '(keine Nachricht)',
        ].join('\n'),
      },
    }
  }

  fehler.push({ field: 'formular', message: 'Unbekanntes Formular.' })
  return { fehler }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ errors: [{ message: 'Nur POST erlaubt.' }] })
  }

  let daten = req.body
  if (typeof daten === 'string') {
    try {
      daten = JSON.parse(daten)
    } catch {
      daten = null
    }
  }
  if (!daten || typeof daten !== 'object') {
    return res.status(400).json({ errors: [{ message: 'Ungültige Anfrage.' }] })
  }

  // Spam-Schutz: Dieses Feld ist für Menschen unsichtbar. Ist es ausgefüllt,
  // war es ein Bot. Wir tun so, als hätte alles geklappt, schicken aber nichts.
  if (text(daten.website)) {
    return res.status(200).json({ ok: true })
  }

  const { fehler, mail } = pruefen(daten)
  if (fehler.length > 0) {
    return res.status(400).json({ errors: fehler })
  }

  const { SMTP_USER, SMTP_PASSWORD } = process.env
  if (!SMTP_USER || !SMTP_PASSWORD) {
    console.error('kontakt: SMTP_USER oder SMTP_PASSWORD fehlt')
    return res.status(500).json({ errors: [{ message: 'Versand ist nicht eingerichtet.' }] })
  }

  try {
    const transport = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    })
    await transport.sendMail({
      from: ABSENDER,
      to: EMPFAENGER,
      replyTo: mail.antwortAn,
      subject: mail.betreff,
      text: mail.inhalt,
    })
    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('kontakt: Versand fehlgeschlagen', err?.message)
    return res.status(502).json({ errors: [{ message: 'Senden fehlgeschlagen.' }] })
  }
}
