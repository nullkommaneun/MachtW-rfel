# Machtwürfel (statisch, client‑only)

Rundenbasierte Würfel‑Experience: **3 Würfe**, **5 Würfel pro Wurf**, **Augensumme + Kombi‑Bonus**. Exklusive Kombis, mobilfreundliche UI, deterministische Seeds für Replays.

## Regeln

- Eine Runde: **genau 3 Würfe**
- Pro Wurf: **5× d6**
- **Wurf‑Score = Augensumme (5–30) + Kombi‑Bonus**
- **Exklusivprinzip**: nur die höchste gültige Kombination zählt
- **Runden‑Score = Summe** der 3 Wurf‑Scores
- Nach Wurf 3: Runde beendet, „Neue Runde“ setzt zurück

### Kombinations‑Hierarchie & Boni

1. **Fünfling** (alle 5 gleich) → **+60**  
2. **Große Straße** (1‑5 oder 2‑6) → **+50**  
3. **Vierling** (4 gleich) → **+40**  
4. **Full House** (3 gleich + 2 gleich) → **+35**  
5. **Kleine Straße** (4 in Folge) → **+30**  
6. **Drilling** (3 gleich) → **+20**  
7. **Zwei Paare** → **+12**  
8. **Ein Paar** → **+6**  
9. **Keine** → **+0**  

## Technik

- Reines **HTML/CSS/JS**, keine Abhängigkeiten, **GitHub Pages** geeignet.
- **Seed‑RNG** via Mulberry32 + Fallback **`crypto.getRandomValues`**.
- Module:
  - `rng.js` – Seed setzen, fairer Zufall, `roll5()`
  - `score.js` – Auswertung, Bonusmapping, Tests
  - `ui.js` – Rendering, Historie, Badges
- **Accessibility**: ARIA‑Labels, Tastatur (Enter=würfeln, R=neue Runde), Kontraste.
- **Persistenz**: Highscore per `localStorage`.

## Akzeptanztests

Öffne die Konsole und führe aus:

```js
import('./score.js').then(m => m.__selftest())
```

Erwartete Fälle (Auszug):

- `[6,6,6,6,6]` → Fünfling, Summe 30, Bonus +60, Total 90  
- `[2,3,4,5,6]` → Große Straße +50  
- `[3,3,3,2,2]` → Full House +35  
- `[1,2,3,4,6]` → Kleine Straße +30  
- `[4,4,4,4,1]` → Vierling +40  
- `[5,5,2,2,1]` → Zwei Paare +12  
- `[2,2,2,4,6]` → Drilling +20  
- `[1,1,3,4,6]` → Ein Paar +6  

## Deployment

Diese Dateien direkt in ein GitHub‑Repo legen (z. B. `main`‑Branch, Pages aktivieren). Kein Build nötig. Öffne `index.html`.
