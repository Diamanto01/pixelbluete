# Pixelblüte

Meine Website mit Titelseite und einer Seitenleiste links, in der alle meine Website-Projekte stehen.
Jedes Projekt hat seine eigene Seite unter `projekte/<name>/index.html`.

## Neues Projekt anlegen

```bash
python3 neues-projekt.py "Name des Projekts" "Ein Satz, worum es geht"
```

Das legt die Seite an und trägt das Projekt in die Seitenleiste ein.
Deinen Inhalt schreibst du in die neue `index.html` zwischen die Kommentare
`DEIN INHALT` und `ENDE DEIN INHALT`. Bilder legst du einfach in denselben Ordner.

## Status ändern

```bash
python3 neues-projekt.py --status name-des-projekts in-arbeit
```

Mögliche Werte: `geplant`, `in-arbeit`, `fertig`.

## Projekt entfernen

```bash
python3 neues-projekt.py --entfernen name-des-projekts
```

## Online stellen

```bash
git add -A
git commit -m "Neues Projekt"
git push
```

Nach etwa einer Minute ist die neue Version auf GitHub Pages zu sehen.

## Dateien

- `index.html` – die Titelseite
- `style.css` – das Design für alle Seiten
- `site.js` – baut die Seitenleiste und die Projektliste
- `projekte.js` – die Liste aller Projekte
- `_vorlage/index.html` – Vorlage für neue Projektseiten
