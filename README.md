# IT-Deutsch

Ein deutsch-russischer Vokabeltrainer für den Einstieg in die IT-Ausbildung. 25 Karten decken IT-Support, Netzwerke, Sicherheit, Entwicklung und Hardware ab. Jede Karte enthält eine Übersetzung und einen Beispielsatz in beiden Sprachen.

## Start

`index.html` in einem aktuellen Browser öffnen. Der Trainer läuft auf dem PC und dem Smartphone. Läuft die Seite über GitHub Pages, bleibt der Lernstand im Browser des jeweiligen Geräts gespeichert.

## Funktionen

- **Karten:** Übersetzung aufdecken und selbst entscheiden, ob man das Wort kennt.
- **Quiz:** Die passende russische Übersetzung aus vier Optionen wählen.
- **Wiederholung:** Falsch beantwortete Karten wandern ans Ende der laufenden Sitzung.
- **Fortschritt:** Bereits gelöste Karten werden je Thema gezählt. Ein Wechsel der Ansicht startet die Sitzung neu. Der gespeicherte Fortschritt bleibt erhalten.

Alle Bedienelemente funktionieren mit der Tastatur. Kartenwechsel und Übersetzungen werden kurz animiert. Wenn im System weniger Bewegung eingestellt ist, entfallen die Animationen.

## Projektstruktur

`cards.js` enthält das Vokabular, `study.js` die Lernlogik und `app.js` die Bedienung. Die Seite verwendet HTML, CSS, JavaScript und `localStorage`.

Tests mit Node.js 22 oder neuer ausführen. Im Projektordner `node --test study.test.cjs` eingeben.

Für GitHub Pages alle Projektdateien in das Stammverzeichnis eines Repositorys laden und dieses Verzeichnis als Veröffentlichungsquelle auswählen.
