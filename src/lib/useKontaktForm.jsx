// Schickt ein Formular an unsere eigene Serverfunktion /api/kontakt.
// Ersetzt das frühere Formspree-Paket und liefert dieselben Angaben
// (submitting, succeeded, errors), damit die Formulare gleich bleiben.
import { useState } from 'react'

export function useKontaktForm(formular) {
  const [state, setState] = useState({ submitting: false, succeeded: false, errors: [] })

  const handleSubmit = async (eventOderForm) => {
    let form = eventOderForm
    if (eventOderForm && typeof eventOderForm.preventDefault === 'function') {
      eventOderForm.preventDefault()
      form = eventOderForm.currentTarget
    }
    const daten = Object.fromEntries(new FormData(form))

    setState({ submitting: true, succeeded: false, errors: [] })
    try {
      const antwort = await fetch('/api/kontakt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...daten, formular }),
      })
      if (antwort.ok) {
        setState({ submitting: false, succeeded: true, errors: [] })
        return
      }
      const inhalt = await antwort.json().catch(() => ({}))
      const errors = Array.isArray(inhalt.errors) && inhalt.errors.length > 0
        ? inhalt.errors
        : [{ message: 'Senden fehlgeschlagen.' }]
      setState({ submitting: false, succeeded: false, errors })
    } catch {
      setState({ submitting: false, succeeded: false, errors: [{ message: 'Senden fehlgeschlagen.' }] })
    }
  }

  return [state, handleSubmit]
}

// Zeigt die Fehlermeldung zu einem bestimmten Feld an (wie früher bei Formspree)
export function ValidationError({ field, errors }) {
  const passend = (errors || []).filter((f) => f.field === field)
  if (passend.length === 0) return null
  return <div>{passend.map((f) => f.message).join(' ')}</div>
}

// Verstecktes Feld gegen Spam: Menschen sehen es nicht, Bots füllen es aus
export function SpamFalle() {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
      <label>
        Bitte leer lassen
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  )
}
