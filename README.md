# GitHub Pages Portfolio

Ein responsives Dark-Mode-Portfolio mit Deutsch/Englisch-Umschalter, animierten Projektkarten und GitHub-Links.

## Dateien

- `index.html` – Seitenstruktur und Inhalte
- `style.css` – Design, responsive Layout und Animationen
- `script.js` – Projekte und Sprachumschaltung
- `assets/` – Beispielbilder für die Projektkarten

## 1. Lokal ansehen

Öffne `index.html` im Browser. Für die Entwicklung kannst du auch die VS-Code-Erweiterung **Live Server** verwenden.

## 2. Eigene Daten eintragen

Öffne `script.js` und bearbeite:

- `title`: Projektname
- `category`: Kategorie auf Deutsch und Englisch
- `year`: Jahr
- `description`: Beschreibung auf Deutsch und Englisch
- `image`: Pfad zu deinem Vorschaubild
- `tags`: verwendete Technologien
- `github`: URL zum GitHub-Repository
- `demo`: optionaler Link zur Live-Demo

Kopiere einen bestehenden Eintrag im `projects`-Array, um weitere Projekte hinzuzufügen. Für eigene Screenshots lege deine Bilddateien in `assets/` ab und ändere den `image`-Pfad.

Suche außerdem in `index.html` und `script.js` nach diesen Platzhaltern und ersetze sie:
- `[Dein Name]` / `[Your Name]`
- `https://github.com/` durch dein GitHub-Profil
- `deine.email@example.com` durch deine E-Mail-Adresse
- `DEIN-NAME/PROJEKT-...` durch deine echten Repository-Links

## 3. Auf GitHub Pages veröffentlichen

1. Erstelle auf GitHub ein Repository, z. B. `portfolio`.
2. Lade den **Inhalt** dieses Ordners in das Repository hoch. `index.html` muss direkt im Hauptverzeichnis liegen.
3. Öffne im Repository **Settings → Pages**.
4. Unter **Build and deployment** wähle **Deploy from a branch**.
5. Wähle Branch `main` und Ordner `/ (root)`, dann **Save**.
6. Warte, bis GitHub Pages veröffentlicht hat. Die Adresse lautet normalerweise `https://DEIN-BENUTZERNAME.github.io/portfolio/`.

Wenn das Repository stattdessen `DEIN-BENUTZERNAME.github.io` heißt, liegt die Seite normalerweise direkt unter `https://DEIN-BENUTZERNAME.github.io/`.

## Hinweise

- Die Beispielprojekte und Beispielbilder sind Platzhalter. Ersetze sie vor der Veröffentlichung.
- Die Google-Fonts werden extern geladen. Ohne Internetverbindung nutzt die Seite eine Ersatzschrift.
- Verwende nur Bilder, die du veröffentlichen darfst.
