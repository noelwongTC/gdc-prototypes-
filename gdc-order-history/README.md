# GDC Order history prototype

Clickable prototype of the GDC back-office **Order history** module (Project Janus design system).
For demonstration and stakeholder testing only. It uses mock data and a mock API; nothing here is production code.

## Run

Open `index.html` in a browser. It is one self-contained file (CSS and JS inline). Only the Noto Sans font loads from Google Fonts; offline it falls back to a system font.

## Host on GitHub Pages

1. Push this folder to a repository.
2. Settings > Pages > Deploy from a branch > `main` / root.
3. The prototype opens at `https://<user>.github.io/<repo>/`.

## What's inside

| Path | Purpose |
|---|---|
| `index.html` | The built prototype (this is what Pages serves) |
| `src/app.bundle.js` | Application code (React, readable but compiled; internal names are shortened) |
| `src/app.css` | Styles |
| `src/template.html` | HTML shell with `{{CSS}}` and `{{JS}}` placeholders |
| `build.py` | Rebuilds `index.html` from `src/` (`python3 build.py`) |

## Using the prototype

- Bottom-right bar: **Spec** and **Assumptions** show requirement tags; **Scenarios** jumps to states (results Case A / Case B, loading, empty, search error, Game result pop-up, Grand total, failures).
- Scenarios > Failure injection: *Fail next search*, *Fail next pop-up*, *Fail one pop-up table*.
- Mock API speed (Fast / Normal / Slow) is in the Scenarios panel.

## Notes

- Case A (Live, Slot, YoPlay, and any mix containing one) and Case B (Fish Hunter / Ocean Hunter only) use different table templates. Optional filters follow the selected Game category immediately; the table changes on Apply.
- Mock data is random but fixed per page load. About 1 in 25 Case B scenes has both Jackpot and Weapon tables in the Game result pop-up.
- Icons are redrawn with a generic set, not the Janus icon assets.
- The Game result "Search Player name" bar is visual only (requirement incomplete).
- The readable JSX source of earlier rounds was lost; `src/app.bundle.js` was recovered from the published build and carries all changes up to 3 Dec 2026.
