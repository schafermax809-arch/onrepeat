# OnRepeat

Dein persönliches Musik-Dashboard: Top-Songs, Künstler, Hörverlauf und Hörminuten aus deinem Spotify-Datenexport.

**Website:** https://schafermax809-arch.github.io/onrepeat/

## Direkt benutzen

1. Öffne die Website. Ohne eigene Dateien startet sie mit deutlich gekennzeichneten Demodaten.
2. Wähle **Daten importieren**.
3. Entpacke deinen Spotify-Datenexport und wähle die JSON-Dateien mit dem Streamingverlauf aus. Unterstützt werden der Standardexport (`StreamingHistory*.json`) und der erweiterte Export (`Streaming_History_Audio_*.json`, ältere `endsong*.json`).
4. Wähle einen Zeitraum und entdecke die Übersicht, Top-Songs, Top-Künstler oder deinen Hörverlauf. Ranglisten und Verlauf lassen sich als CSV exportieren.

Den erweiterten Streamingverlauf kannst du in deinen [Spotify-Datenschutzeinstellungen](https://www.spotify.com/account/privacy/) anfordern. Die Anfrage muss per E-Mail bestätigt werden.

## Deine Daten

Die JSON-Dateien werden im Browser verarbeitet. Der normalisierte Hörverlauf bleibt lokal in IndexedDB; er wird weder ins Repository noch auf GitHub hochgeladen. Die Website selbst und ihr Quellcode sind öffentlich.

Die Speicherung gilt für Browser, Gerät und Website-Adresse. Bei einem Wechsel von der bisherigen Website zu GitHub Pages musst du die Originaldateien erneut importieren. Auch beim Löschen von Website-Daten geht die lokale Kopie verloren. Behalte deshalb deinen ursprünglichen Spotify-Export.

Identische Hörereignisse werden beim erneuten Import entfernt. Als Streams werden Musikereignisse ab 30 Sekunden gezählt; die gesamte Hörzeit umfasst auch kürzere Musikereignisse. Podcasts und Datensätze ohne Songinformationen werden übersprungen. Tagesstatistiken verwenden die lokale Zeitzone.

## Optionale Spotify-Verbindung

Die bestehende Oberfläche enthält eine optionale OAuth-Anmeldung mit PKCE. Dafür ist eine eigene Spotify-Developer-App erforderlich. Es sind keine Client-ID, Zugangstokens oder Client-Secrets im Repository hinterlegt. Die Client-ID wird erst vom jeweiligen Nutzer im Browser eingetragen.

Für GitHub Pages muss in der Spotify-App diese exakte Redirect URI eingetragen werden:

```text
https://schafermax809-arch.github.io/onrepeat/
```

Die API-Verbindung liefert Rankings und die zuletzt gehörten Songs. Ein vollständiger historischer Verlauf und genaue historische Hörminuten werden damit nicht abgerufen. Es gibt keine automatische Synchronisierung im Hintergrund. Vor Nutzung der API sind die aktuellen Spotify-Entwicklerbedingungen und Zugangsanforderungen zu prüfen. Für den Dateiimport ist keine Developer-App nötig.

## Technik und Hosting

Statische Website mit HTML, CSS und JavaScript-Modulen, ohne Build-Schritt und ohne Backend. GitHub Pages veröffentlicht den Branch `main` aus dem Repository-Stamm (`/`). `.nojekyll` deaktiviert die Jekyll-Verarbeitung.

Die relative Verlinkung der Dateien und die Navigation über URL-Hashes funktionieren auch unter dem Projektpfad `/onrepeat/`.

Für eine lokale Vorschau einen HTTP-Server im Repository-Stamm starten und die ausgegebene Adresse im Browser öffnen. JavaScript-Module benötigen HTTP(S); die `index.html` daher nicht direkt als lokale Datei öffnen.

OnRepeat ist ein unabhängiges Projekt und kein Produkt von Spotify oder stats.fm.
