import './Rechtliches.css'

// Inhalt übernommen aus „Vocab Track/Rechtliches/Datenschutzerklaerung_VocabTrack_2026-12-08.docx“.
// Bei Änderungen bitte Word-Fassung und diese Seite gemeinsam anpassen.
const STAND = '08.12.2026'

export default function Datenschutz() {
  return (
    <section className="legal">
      <div className="legal-inner">
        <h1 className="legal-heading">Datenschutzerklärung</h1>
        {STAND && <p className="legal-stand">Stand: {STAND}</p>}

        <h2>1. Verantwortlicher und Rollen</h2>
        <p><strong>Anbieter und Entwickler der App:</strong></p>
        <p>Moritz Mein (Entwickler, minderjährig) – gesetzlich vertreten durch Lidia Mein und Dominic Mein, Am Schultendiek 36, 46284 Dorsten, Deutschland. E-Mail: <a href="mailto:kontakt@vocab-track.com">kontakt@vocab-track.com</a></p>
        <p>Vocab Track wird von Schulen im Unterricht eingesetzt. Dabei gilt folgende Rollenverteilung:</p>
        <ul>
          <li><strong>Schulische Nutzung (Konten, Kurse, Lektionen, Tests, Lernfortschritt):</strong> Verantwortlich im Sinne der DSGVO ist die jeweilige <strong>Schule</strong>. Der Anbieter verarbeitet diese Daten als <strong>Auftragsverarbeiter</strong> nach Art. 28 DSGVO ausschließlich nach Weisung der Schule.</li>
          <li><strong>Eigene Zwecke des Anbieters:</strong> Für die Auswertung des Pilotprojekts (Ziff. 3.15), für die technische Absicherung der App gegen Missbrauch (Ziff. 3.12) sowie für Support-Anfragen (Ziff. 3.14) ist der <strong>Anbieter selbst Verantwortlicher</strong>.</li>
        </ul>
        <p>Anfragen zur schulischen Nutzung richten Sie bitte vorrangig an Ihre Schule. Wir unterstützen die Schule bei der Beantwortung.</p>
        <h2>2. Geltungsbereich</h2>
        <p>Diese Erklärung gilt für die App „Vocab Track“ für iOS, iPadOS und Android sowie für die Website www.vocab-track.com. Die Website wird bei Vercel Inc. (USA) gehostet und über ein Rechenzentrum in Frankfurt am Main ausgeliefert; beim Aufruf verarbeitet Vercel technisch notwendige Daten wie IP-Adresse, Zeitpunkt und aufgerufene Seite. Die Website setzt keine Cookies ein. Um die Website zu verbessern, nutzen wir Vercel Web Analytics (Vercel, siehe Ziff. 5). Erfasst werden Zeitpunkt, aufgerufene Seite (einschließlich gefilterter Link-Parameter), die verweisende Website, der ungefähre Standort (Land, Region, Stadt), Browser und Betriebssystem jeweils mit Version sowie der Gerätetyp; die IP-Adresse wird dabei nicht gespeichert. Dabei werden keine Cookies gesetzt und keine Daten auf Ihrem Gerät gespeichert oder ausgelesen; Besucher werden nur über einen verschlüsselten Wert aus der Anfrage unterschieden, der nach 24 Stunden verworfen wird. Eine Wiedererkennung über verschiedene Tage oder Websites hinweg findet nicht statt; wir sehen nur zusammengefasste Zahlen. Rechtsgrundlage ist unser berechtigtes Interesse an der Verbesserung der Website (Art. 6 Abs. 1 lit. f DSGVO). Vercel ist nach dem EU-US Data Privacy Framework zertifiziert; ein Auftragsverarbeitungsvertrag ist Bestandteil der Vercel-Nutzungsbedingungen.</p>
        <h2>3. Welche Daten wir verarbeiten</h2>
        <h3>3.1 Konto- und Stammdaten</h3>
        <ul>
          <li>Firebase-Nutzer-ID (UID), E-Mail-Adresse, Art der Anmeldung (E-Mail/Passwort, „Mit Google anmelden“, „Mit Apple anmelden“), Zeitpunkt der Kontoerstellung und der letzten Anmeldung, Status der E-Mail-Bestätigung.</li>
          <li>Vor- und Nachname, Rolle (Lehrkraft oder Schüler/in), Klassenstufe.</li>
          <li>Bei Anmeldung über Google oder Apple: die vom Anbieter übermittelte Adresse des Profilbilds (sofern vorhanden). Bei „Mit Apple anmelden“ kann eine anonymisierte Weiterleitungs-E-Mail-Adresse verwendet werden.</li>
          <li>Sechsstellige Bestätigungscodes zur Verifizierung der E-Mail-Adresse, Lehrkraft-Freischaltcodes sowie Protokolle über Versuche eines Rollenwechsels (Schutz vor Missbrauch).</li>
        </ul>
        <h3>3.2 Kurs- und Organisationsdaten</h3>
        <ul>
          <li>Kurse/Klassen mit Kurs-ID, Kursname, Beitrittscode bzw. QR-Code, Einladungen und Mitgliederlisten.</li>
          <li><strong>Schüler/innen ohne eigenes Konto:</strong> Lehrkräfte können Schüler/innen mit Namen in einem Kurs anlegen, bevor diese ein Konto haben. Sobald die Person ein Konto erstellt, werden die Einträge zusammengeführt.</li>
          <li>Von Lehrkräften erstellte Inhalte: Lektionen und Vokabellisten, Tests (auch geplante und Live-Tests), Kreuzworträtsel. Gelöschte Lektionen werden vorübergehend in einem Papierkorb aufbewahrt und können wiederhergestellt werden.</li>
        </ul>
        <h3>3.3 Lern- und Leistungsdaten</h3>
        <ul>
          <li>Antworten in Abfragen und Tests, Anzahl der Fragen und richtigen Antworten, Prozentwerte, Zeitpunkte, Kursbezug.</li>
          <li>Lernverlauf (z. B. Wochenübersicht, Wiederholungen älterer Lektionen), Lernserien („Streak“), Tickets und Leben.</li>
          <li>Statistiken pro Vokabel und Kurs (z. B. welche Wörter häufig falsch beantwortet werden), die der Lehrkraft angezeigt werden.</li>
          <li>Ausgang einzelner Übungsdurchläufe einer Lektion (perfekt, mit Fehlern abgeschlossen oder abgebrochen) mit Zeitpunkt.</li>
          <li>Ergebnisse und Höchstpunktzahlen in Lernspielen sowie Spielstände in 1-gegen-1-Duellen.</li>
          <li><strong>Monatsrückblick:</strong> Aus den Lerndaten wird monatlich eine Zusammenfassung erstellt (z. B. gelernte Vokabeln, Serien, verdiente Tickets). Der Rückblick kann freiwillig über die Teilen-Funktion des Geräts geteilt werden; dafür kann einmal im Monat eine Belohnung in der App vergeben werden.</li>
        </ul>
        <p><strong>Pseudonymisierung:</strong> Lernergebnisse werden unter einer pseudonymen Kennung gespeichert. Die Zuordnung zu einem Klarnamen erfolgt nur serverseitig für berechtigte Lehrkräfte des jeweiligen Kurses; jeder solche Zugriff wird protokolliert (wer, wann, welche Kennung).</p>
        <h3>3.4 Wer innerhalb der App was sieht</h3>
        <ul>
          <li><strong>Lehrkräfte</strong> eines Kurses sehen Namen, Ergebnisse, Lernfortschritt und Vokabelstatistiken der Kursmitglieder.</li>
          <li><strong>Mitschüler/innen</strong> desselben Kurses sehen in der Rangliste und in Duellen Namen und Punktestände. Wer nicht in der Rangliste erscheinen möchte, kann das selbst in den Einstellungen der App abschalten („In Ranglisten anzeigen“); auf Wunsch der Eltern kann auch die Lehrkraft einzelne Schüler/innen herausnehmen. Bisherige Einträge werden dann gelöscht, die Lernspiele bleiben nutzbar.</li>
          <li>Personen außerhalb des Kurses sehen keine Lern- oder Leistungsdaten.</li>
        </ul>
        <h3>3.5 Fotos und Kamera (Vokabel-Scan)</h3>
        <p>Lehrkräfte können Vokabeln von Arbeitsblättern per Kamera oder aus der Fotomediathek einlesen. Das Bild wird verschlüsselt an unsere Serverfunktion und von dort an den KI-Dienst Anthropic (Ziff. 5) übermittelt, der den Text erkennt. Das Bild wird von uns <strong>nicht gespeichert</strong>. Bitte fotografieren Sie keine Dokumente mit Namen oder anderen personenbezogenen Daten. QR-Codes zum Kursbeitritt werden ausschließlich auf dem Gerät ausgewertet.</p>
        <h3>3.6 Mikrofon und Spracherkennung</h3>
        <p>In Sprech-Lektionen können Antworten gesprochen werden. Dafür nutzt die App die Spracherkennung des Betriebssystems (Apple bzw. Google). Je nach Gerät und Einstellungen kann die Sprachaufnahme dabei an Server von Apple bzw. Google übermittelt werden; es gelten deren Datenschutzbestimmungen. Wir erhalten nur den erkannten Text, keine Audioaufnahme, und speichern keine Aufnahmen.</p>
        <h3>3.7 KI- und Übersetzungsfunktionen</h3>
        <p>Zum Erstellen von Lektionen können Vokabeln, Beispielsätze, Wortarten, Lektionstitel und Übersetzungen automatisch erzeugt werden. Beispielsätze und ihre Übersetzungen werden beim Speichern einer Lektion einmalig vorab durch Anthropic (Ziff. 5) erzeugt. Fehlt zu einer Vokabel noch ein Beispielsatz, wird er beim Anzeigen nachträglich ebenfalls durch Anthropic erzeugt und übersetzt. Übermittelt werden ausschließlich Lerninhalte (Wörter, Sätze, Sprache) – keine Namen, E-Mail-Adressen oder Leistungsdaten. Die Anfragen stellt unser Server, nicht Ihr Gerät; Anthropic erhält daher auch nicht Ihre IP-Adresse. Die Ergebnisse werden von der Lehrkraft geprüft und können bearbeitet werden.</p>
        <h3>3.8 Push-Benachrichtigungen</h3>
        <p>Mit Ihrer Erlaubnis senden wir Mitteilungen, z. B. Erinnerungen an Lektionen durch die Lehrkraft oder Hinweise auf neue bzw. geänderte Tests. Dazu wird ein gerätebezogenes Push-Token gespeichert und über Firebase Cloud Messaging (Google) zugestellt. Mitteilungen können jederzeit in den Geräteeinstellungen deaktiviert werden.</p>
        <h3>3.9 E-Mail-Versand</h3>
        <p>Zur Bestätigung der E-Mail-Adresse und für Einladungen versenden wir E-Mails. Dabei werden E-Mail-Adresse, Bestätigungscode bzw. Einladungsinhalt verarbeitet. Der Versand erfolgt über die Firebase-Erweiterung „Trigger Email“ und den E-Mail-Dienst Google Workspace (Google, siehe Ziff. 5).</p>
        <h3>3.10 Keine Nutzungsstatistik und kein Tracking</h3>
        <p>Die App enthält keine Analyse-, Tracking- oder Werbewerkzeuge (z. B. kein Google Analytics). Es werden keine Nutzungsprofile erstellt und keine Werbe-IDs erfasst. Wie die App genutzt wird, werten wir ausschließlich im Rahmen der Pilotauswertung (Ziff. 3.15) und nur mit Einwilligung aus.</p>
        <h3>3.11 Käufe und Abonnements</h3>
        <p>Die App bietet derzeit keine kostenpflichtigen Funktionen an; es werden keine Kauf- oder Zahlungsdaten verarbeitet. Führen wir später kostenpflichtige Funktionen ein, ergänzen wir diese Erklärung vorher.</p>
        <h3>3.12 Technische Daten und Sicherheit</h3>
        <ul>
          <li>IP-Adresse, Zeitpunkt, App-Version, Betriebssystem und Gerätetyp bei jedem Zugriff auf unsere Server (Server- und Fehlerprotokolle in Google Cloud Logging).</li>
          <li><strong>Firebase App Check:</strong> Zum Schutz vor missbräuchlichen Zugriffen prüft die App über Apple App Attest/DeviceCheck bzw. Google Play Integrity, ob Anfragen von einer echten, unveränderten App stammen.</li>
          <li><strong>Firebase Remote Config:</strong> Abruf von App-Einstellungen (z. B. Hinweis auf erforderliche Updates).</li>
        </ul>
        <h3>3.13 Daten auf Ihrem Gerät</h3>
        <p>Die App speichert Einstellungen und Zwischenstände lokal auf dem Gerät. Für das Homescreen-Widget werden Lerninformationen (z. B. Lernserie, anstehende Lektion) in einem gemeinsamen Speicherbereich von App und Widget abgelegt. Diese Daten verlassen das Gerät dadurch nicht und werden beim Löschen der App entfernt.</p>
        <h3>3.14 Kommunikation und Support</h3>
        <p>Wenn Sie uns per E-Mail oder über ein Formular auf der Website kontaktieren (Feedback-Formular oder Kontaktformular für Schulen), verarbeiten wir Ihre Nachricht, Ihre E-Mail-Adresse (beim Feedback-Formular freiwillig), die gewählte Kategorie bzw. Name sowie Schule und Ort und technische Metadaten zur Bearbeitung der Anfrage. Die Formulare werden über eine eigene Serverfunktion bei Vercel (Ziff. 5) per E-Mail an unser Postfach bei Google Workspace (Ziff. 5) weitergeleitet. Ein weiterer Formular-Dienst wird nicht eingesetzt; die Angaben werden nicht in einer Datenbank gespeichert, sondern nur in unserem E-Mail-Postfach.</p>
        <h3>3.15 Auswertung des Pilotprojekts</h3>
        <p>An Schulen, die VocabTrack im Rahmen eines Pilotprojekts einsetzen, werten wir aus, ob und wie gut die App beim Vokabellernen hilft: wie oft und wie lange geübt wird, wie viele Vokabeln behalten werden, wie sich Test- und Abfrageergebnisse entwickeln, wie Übungsdurchläufe ausgehen und wie die Lernspiele genutzt werden. Dafür ist der Anbieter selbst Verantwortlicher.</p>
        <p>Ausgewertet werden nur Schülerinnen und Schüler, deren Erziehungsberechtigte dem gesondert zugestimmt haben (bei uns die gesonderte Einwilligung im Elternbrief der Schule); die Lehrkraft trägt diese Einwilligungen im Kurs ein. Die Auswertung erfolgt mit pseudonymen Kennungen statt Namen; veröffentlicht oder weitergegeben werden ausschließlich zusammengefasste Zahlen über Gruppen von mindestens fünf Personen. Die Einwilligung ist freiwillig, hat keinen Einfluss auf die Nutzung der App und kann jederzeit gegenüber der Schule oder uns widerrufen werden.</p>
        <h2>4. Zwecke und Rechtsgrundlagen</h2>
        <div className="legal-table-wrap">
          <table className="legal-table">
            <thead>
              <tr><th><strong>Zweck</strong></th><th><strong>Rechtsgrundlage</strong></th></tr>
            </thead>
            <tbody>
              <tr><td>Bereitstellung der App im Unterricht: Konten, Kurse, Lektionen, Tests, Lernfortschritt, Ranglisten, Spiele, Benachrichtigungen, E-Mail-Bestätigung</td><td>Art. 6 Abs. 1 lit. e, Abs. 3 DSGVO i. V. m. dem Schulrecht des Landes (in NRW §§ 120, 121 SchulG NRW und VO-DV I); soweit die Schule dies vorsieht, Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO. Verantwortlich ist die Schule.</td></tr>
              <tr><td>Erfüllung gesetzlicher Pflichten</td><td>Art. 6 Abs. 1 lit. c DSGVO</td></tr>
              <tr><td>Sicherheit, Missbrauchsschutz, Fehleranalyse (App Check, Server-Protokolle)</td><td>Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse des Anbieters an einem sicheren Betrieb) und § 25 Abs. 2 Nr. 2 TDDDG</td></tr>
              <tr><td>Support-Anfragen</td><td>Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO</td></tr>
              <tr><td>Reichweitenmessung der Website (Vercel Web Analytics, ohne Cookies)</td><td>Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse des Anbieters an der Verbesserung der Website)</td></tr>
              <tr><td>Auswertung des Pilotprojekts</td><td>Einwilligung, Art. 6 Abs. 1 lit. a DSGVO; bei Schülerinnen und Schülern unter 16 Jahren durch die Erziehungsberechtigten (Art. 8 DSGVO)</td></tr>
            </tbody>
          </table>
        </div>
        <p>Öffentliche Schulen stützen die Verarbeitung im Rahmen ihrer Aufgaben nicht auf berechtigte Interessen (Art. 6 Abs. 1 Satz 2 DSGVO).</p>
        <h2>5. Empfänger und Dienstleister</h2>
        <p>Wir setzen folgende Dienstleister ein. Mit Auftragsverarbeitern bestehen Verträge nach Art. 28 DSGVO; bei Google, Anthropic und Vercel sind sie Bestandteil der jeweiligen Nutzungsbedingungen.</p>
        <div className="legal-table-wrap">
          <table className="legal-table">
            <thead>
              <tr><th><strong>Dienstleister</strong></th><th><strong>Zweck / Daten</strong></th><th><strong>Sitz / Übermittlung</strong></th></tr>
            </thead>
            <tbody>
              <tr><td>Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland (Firebase / Google Cloud)</td><td>Anmeldung (Firebase Authentication), Datenbank (Cloud Firestore), Serverfunktionen (Cloud Functions), Push (Cloud Messaging), Remote Config, App Check, Server-Protokolle</td><td>Irland; Datenbank, Backups und Serverfunktionen in Frankfurt am Main (Region europe-west3); E-Mail-Versand in Berlin (Region europe-west10); für ältere App-Versionen übergangsweise zusätzlich in den USA (Region us-central1); Zugriff durch Google LLC (USA) möglich</td></tr>
              <tr><td>Anthropic Ireland, Limited, Dublin, Irland (Vertragspartner für Kunden im EWR); Verarbeitung auch durch Anthropic, PBC, San Francisco, USA</td><td>Texterkennung auf Fotos von Arbeitsblättern; Erzeugen von Vokabeln, Sätzen, Wortarten und Lektionstiteln</td><td>USA; Auftragsverarbeitungsvertrag (Data Processing Addendum) ist Bestandteil der Anthropic-Nutzungsbedingungen. Eingaben und Ergebnisse werden nicht zum Training verwendet und spätestens nach 30 Tagen gelöscht. Übermittlung auf Grundlage der EU-Standardvertragsklauseln (Bestandteil des Auftragsverarbeitungsvertrags).</td></tr>
              <tr><td>Vercel Inc., San Francisco, USA</td><td>Hosting der Website; Serverfunktion für die Formulare der Website; Reichweitenmessung (Web Analytics, ohne Cookies)</td><td>Auslieferung über Frankfurt am Main, Serverfunktion in Frankfurt am Main (Region fra1); Zugriff aus den USA möglich; nach dem EU-US Data Privacy Framework zertifiziert</td></tr>
              <tr><td>Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland (Google Workspace)</td><td>Versand von Bestätigungscodes und Einladungen; Kontaktpostfach (E-Mail-Adresse, Inhalt der Nachricht)</td><td>Rechenzentren von Google, auch außerhalb der EU; Zugriff durch Google LLC (USA) möglich; Google LLC ist nach dem EU-US Data Privacy Framework zertifiziert; Auftragsverarbeitung nach dem „Zusatz zur Verarbeitung von Cloud-Daten“</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Eigenständige Verantwortliche:</strong> Apple Distribution International Ltd. (Irland) bzw. Apple Inc. und Google Ireland Limited bzw. Google LLC verarbeiten Daten in eigener Verantwortung, soweit Sie den App Store oder Google Play nutzen, Käufe tätigen, sich über „Mit Apple anmelden“ bzw. „Mit Google anmelden“ anmelden oder die Spracherkennung des Betriebssystems verwenden. Es gelten deren Datenschutzbestimmungen.</p>
        <p>Eine Weitergabe an sonstige Dritte erfolgt nicht, es sei denn, wir sind gesetzlich dazu verpflichtet oder die Schule hat dies angewiesen.</p>
        <h2>6. Übermittlung in Drittländer</h2>
        <p>Einige Dienstleister haben ihren Sitz in den USA oder können von dort auf Daten zugreifen (Google LLC, Anthropic, Vercel). Die Datenbank, ihre Backups und unsere Serverfunktionen liegen in Frankfurt am Main. Nur für ältere App-Versionen laufen die Serverfunktionen übergangsweise zusätzlich in Rechenzentren in den USA. Für die USA besteht ein Angemessenheitsbeschluss der EU-Kommission (EU-US Data Privacy Framework), soweit der Empfänger danach zertifiziert ist. Google LLC und Vercel Inc. sind zertifiziert. Für Anthropic gelten die EU-Standardvertragsklauseln nach Art. 46 Abs. 2 lit. c DSGVO, die Bestandteil des Auftragsverarbeitungsvertrags sind.</p>
        <h2>7. Speicherdauer</h2>
        <div className="legal-table-wrap">
          <table className="legal-table">
            <thead>
              <tr><th><strong>Daten</strong></th><th><strong>Speicherdauer</strong></th></tr>
            </thead>
            <tbody>
              <tr><td>Konto- und Profildaten</td><td>Bis zur Löschung des Kontos. Das Konto kann jederzeit in der App gelöscht werden; dabei werden Profil, Zugangsdaten und alle mit dem Konto verknüpften Lern-, Test- und Spieldaten automatisch gelöscht und die Person aus allen Kursen entfernt. Die Schule bzw. Lehrkraft kann die Löschung ebenfalls per E-Mail beantragen.</td></tr>
              <tr><td>Lern- und Leistungsdaten in Kursen</td><td>Bis zur Löschung durch die Lehrkraft oder Schule oder bis zur Löschung des Kontos, spätestens 24 Monate nach dem Ergebnis bzw. der letzten Übung; danach automatische Löschung.</td></tr>
              <tr><td>Bestätigungscodes, Protokolle zu Rollenwechseln</td><td>Automatische Bereinigung täglich nach Ablauf</td></tr>
              <tr><td>Protokolle der Klarnamen-Auflösung</td><td>6 Monate, danach automatische Löschung</td></tr>
              <tr><td>E-Mail-Versandaufträge (Bestätigungscodes, Einladungen)</td><td>7 Tage, danach automatische Löschung</td></tr>
              <tr><td>Push-Token</td><td>Bis zur Abmeldung, Kontolöschung oder bis das Token ungültig wird</td></tr>
              <tr><td>Gelöschte Lektionen (Papierkorb)</td><td>30 Tage, danach automatische Löschung</td></tr>
              <tr><td>Fotos zum Vokabel-Scan</td><td>Keine Speicherung durch uns; beim KI-Dienst höchstens 30 Tage, keine Verwendung zum Training</td></tr>
              <tr><td>Server- und Fehlerprotokolle</td><td>14 Tage, danach automatische Löschung</td></tr>
              <tr><td>Datenbank-Sicherungen</td><td>Tägliche Sicherungen 14 Tage, danach automatische Löschung; Wiederherstellungspunkte 7 Tage</td></tr>
              <tr><td>Support-Anfragen</td><td>12 Monate nach Abschluss der Anfrage</td></tr>
            </tbody>
          </table>
        </div>
        <p>Nach Ablauf der Fristen oder bei Wegfall des Zwecks werden die Daten gelöscht oder anonymisiert. Lokal gespeicherte Daten werden mit dem Löschen der App entfernt.</p>
        <h2>8. Nutzung durch Minderjährige</h2>
        <p>Die App wird im Rahmen der schulischen Nutzung eingesetzt. Soweit die Schule die Nutzung auf eine Einwilligung stützt, holt die Schule diese – bei Schüler/innen unter 16 Jahren bei den Erziehungsberechtigten – ein und dokumentiert sie. Gleiches gilt für die gesonderte Einwilligung in die Auswertung des Pilotprojekts (Ziff. 3.15). Wir erheben selbst keine Einwilligungen. Ein Widerruf ist jederzeit mit Wirkung für die Zukunft möglich.</p>
        <h2>9. Berechtigungen auf dem Gerät</h2>
        <p>Die App fragt Berechtigungen erst, wenn eine Funktion sie benötigt: Kamera (Vokabel-Scan, QR-Code), Fotomediathek (Bild auswählen), Mikrofon und Spracherkennung (Sprech-Lektionen), Mitteilungen (Push). Alle Berechtigungen können in den Geräteeinstellungen jederzeit widerrufen werden; die übrigen Funktionen bleiben nutzbar.</p>
        <h2>10. Ihre Rechte</h2>
        <p>Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21) sowie das Recht, eine Einwilligung jederzeit mit Wirkung für die Zukunft zu widerrufen (Art. 7 Abs. 3). Bei der schulischen Nutzung wenden Sie sich bitte an Ihre Schule; Anfragen an uns leiten wir an die Schule weiter bzw. bearbeiten sie in ihrem Auftrag. Kontakt: <a href="mailto:kontakt@vocab-track.com">kontakt@vocab-track.com</a>.</p>
        <p>Sie können sich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren, z. B. bei der Landesbeauftragten für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW), Kavalleriestraße 2–4, 40213 Düsseldorf.</p>
        <h2>11. Pflicht zur Bereitstellung</h2>
        <p>Für die Nutzung im Kurs sind Konto- und Kursangaben erforderlich; ohne sie ist die Nutzung nicht möglich. Die Einwilligung in die Auswertung des Pilotprojekts und die Freigabe von Gerätefunktionen sind freiwillig.</p>
        <h2>12. Automatisierte Entscheidungen</h2>
        <p>Es finden keine automatisierten Entscheidungen im Sinne von Art. 22 DSGVO statt. Lernstatistiken, Ranglisten und der Monatsrückblick sind Auswertungen ohne rechtliche oder ähnlich erhebliche Wirkung; Bewertungen nimmt ausschließlich die Lehrkraft vor.</p>
        <h2>13. Datensicherheit</h2>
        <ul>
          <li>Verschlüsselte Übertragung (TLS) zwischen App und Servern; Verschlüsselung der gespeicherten Daten durch Google Cloud.</li>
          <li>Passwörter werden nicht im Klartext gespeichert, sondern von Firebase Authentication mit einem gesalzenen Hashverfahren (scrypt) gesichert.</li>
          <li>Rollenbasierte Zugriffsrechte über Firestore-Sicherheitsregeln: Schüler/innen sehen nur eigene Daten und Kursinhalte, Lehrkräfte nur ihre Kurse; Duelle sehen nur die beiden Beteiligten, persönliche Bestwerte nur die Person selbst.</li>
          <li>Pseudonyme Speicherung der Lernergebnisse; Auflösung von Klarnamen nur serverseitig und protokolliert.</li>
          <li>Missbrauchsschutz über Firebase App Check und E-Mail-Verifizierung.</li>
          <li>Tägliche Sicherungen der Datenbank sowie Wiederherstellung zu einem beliebigen Zeitpunkt der letzten 7 Tage (Point-in-Time-Recovery); die Sicherungen liegen ebenfalls in Frankfurt am Main.</li>
        </ul>
        <h2>14. Datenschutzbeauftragter</h2>
        <p>Für den Anbieter ist kein Datenschutzbeauftragter bestellt, da keine gesetzliche Pflicht besteht. Bei Fragen zur schulischen Nutzung wenden Sie sich bitte an die Schule bzw. deren Datenschutzbeauftragte/n, sonst an die oben genannte Kontaktadresse.</p>
        <h2>15. Änderungen</h2>
        <p>Wir passen diese Erklärung an, wenn sich die App oder die Rechtslage ändert. Die aktuelle Fassung ist in der App und unter <a href="https://www.vocab-track.com/datenschutz">https://www.vocab-track.com/datenschutz</a> abrufbar.</p>
      </div>
    </section>
  )
}
