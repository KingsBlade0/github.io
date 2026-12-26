# Persönliches Portfolio (GitHub Pages)

Statische Portfolio-Website ohne Build-Schritt, direkt lokal im Browser oder auf GitHub Pages lauffähig.

## Dateien

- `index.html` – Startseite (Hero, Wettbewerbe, Eigene Projekte, Auszeichnungen, Eigene Abschnitte, Kontakt)
- `projekt.html` – Ausführliche Projekt- und Wettbewerbsseiten mit Slideshow, Lightbox und interaktiven Grafiken
- `data.js` – Alle Inhalte, Texte, Auszeichnungen, Abschnitte und Bildverweise
- `illustrations.js` – Interaktive animierte SVG-Grafiken (Fallback solange keine eigenen Fotos eingetragen sind)
- `styles.css` & `app.js` – Gestaltung und Funktionen (Scroll-Leiste, Schreibmaschinen-Effekt, Filter, Slideshow, Lightbox, Hell/Dunkel)
- `editor.html`, `editor.css`, `editor.js` – Online-Editor zum Bearbeiten aller Inhalte, Fotos/Slideshows und eigener Abschnitte ohne Code

## Inhalte bearbeiten & Fotos hinzufügen

1. `editor.html` lokal oder auf der eigenen Domain (`https://jhaberecht.de/editor.html`) öffnen.
2. Unter **Wettbewerbe** oder **Projekte** eigene Bilder im Bereich **Fotos & Slideshow** hochladen (das erste Bild ist das Titelbild, ab 2 Bildern erscheint automatisch die Slideshow mit Lightbox).
3. Unter **Eigene Abschnitte** lassen sich beliebige weitere Bereiche (Karten, Liste oder Textblock) hinzufügen, verschieben oder entfernen.
4. Unter **Veröffentlichen** direkt per GitHub-Token speichern oder `data.js` und neue Bilder manuell herunterladen.

## Hinweise für GitHub Pages

- Alle Dateien aus dem ZIP direkt ins Hauptverzeichnis des Repositories (`KingsBlade0/github.io`, Branch `main`) legen.
- Die bestehende `CNAME`-Datei für `jhaberecht.de` im Repository behalten.
