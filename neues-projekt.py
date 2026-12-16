#!/usr/bin/env python3
"""Pixelblüte: Projekte anlegen und entfernen.

Neues Projekt anlegen (macht eine neue Seite und trägt sie ins Panel ein):
    python3 neues-projekt.py "Name des Projekts" "Ein Satz, worum es geht"

Status ändern (geplant, in-arbeit oder fertig):
    python3 neues-projekt.py --status name-des-projekts in-arbeit

Projekt wieder entfernen (Seite und Eintrag):
    python3 neues-projekt.py --entfernen name-des-projekts
"""
import html
import json
import re
import shutil
import sys
from pathlib import Path

ORDNER = Path(__file__).resolve().parent
LISTE = ORDNER / "projekte.js"
VORLAGE = ORDNER / "_vorlage" / "index.html"
STATUS = ("geplant", "in-arbeit", "fertig")
KOPF = (
    "// Liste aller Projekte, in dieser Reihenfolge im Panel.\n"
    "// Am einfachsten pflegst du sie mit neues-projekt.py.\n"
    '// Von Hand geht auch: Status ist "geplant", "in-arbeit" oder "fertig".\n'
    "window.PROJEKTE = "
)


def lesen():
    if not LISTE.exists():
        return []
    text = LISTE.read_text(encoding="utf-8")
    return json.loads(text[text.index("["): text.rindex("]") + 1])


def schreiben(liste):
    LISTE.write_text(KOPF + json.dumps(liste, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")


def kurzname(name):
    s = name.lower()
    for alt, neu in (("ä", "ae"), ("ö", "oe"), ("ü", "ue"), ("ß", "ss")):
        s = s.replace(alt, neu)
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-") or "projekt"


def finden(liste, slug):
    for p in liste:
        if p["slug"] == slug:
            return p
    namen = ", ".join(p["slug"] for p in liste) or "keine"
    sys.exit(f"Kein Projekt '{slug}' gefunden. Vorhanden: {namen}")


def anlegen(titel, kurz):
    liste = lesen()
    slug = basis = kurzname(titel)
    n = 2
    while any(p["slug"] == slug for p in liste) or (ORDNER / "projekte" / slug).exists():
        slug = f"{basis}-{n}"
        n += 1
    seite = VORLAGE.read_text(encoding="utf-8")
    for platzhalter, wert in (("{{TITEL}}", html.escape(titel)), ("{{KURZ}}", html.escape(kurz)), ("{{SLUG}}", slug)):
        seite = seite.replace(platzhalter, wert)
    ziel = ORDNER / "projekte" / slug
    ziel.mkdir(parents=True)
    (ziel / "index.html").write_text(seite, encoding="utf-8")
    liste.append({"slug": slug, "titel": titel, "status": "geplant", "kurz": kurz})
    schreiben(liste)
    print(f"Neues Projekt angelegt: projekte/{slug}/index.html")
    print("Deinen Inhalt schreibst du dort zwischen die Kommentare DEIN INHALT und ENDE DEIN INHALT.")


def status(slug, neu):
    if neu not in STATUS:
        sys.exit("Status muss einer davon sein: " + ", ".join(STATUS))
    liste = lesen()
    finden(liste, slug)["status"] = neu
    schreiben(liste)
    print(f"Status von '{slug}' ist jetzt: {neu}")


def entfernen(slug):
    liste = lesen()
    finden(liste, slug)
    schreiben([p for p in liste if p["slug"] != slug])
    seite = ORDNER / "projekte" / slug
    if seite.exists():
        shutil.rmtree(seite)
    print(f"Projekt '{slug}' entfernt.")


if __name__ == "__main__":
    a = sys.argv[1:]
    if len(a) == 2 and a[0] == "--entfernen":
        entfernen(a[1])
    elif len(a) == 3 and a[0] == "--status":
        status(a[1], a[2])
    elif 1 <= len(a) <= 2 and not a[0].startswith("--"):
        anlegen(a[0].strip(), a[1].strip() if len(a) > 1 else "")
    else:
        print(__doc__)
        sys.exit(1)
