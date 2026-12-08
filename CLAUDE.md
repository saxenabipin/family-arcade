# Family Arcade: instructions for Claude

* After every change: commit, push to `main` on GitHub, and confirm the Vercel deployment is READY.
* **Whenever a theme is added or a per-theme feature changes, keep all themes in sync.** Follow `THEMES.md`, and run `node scripts/check-themes.js` before pushing. A new theme must get everything existing themes have: trivia bank (100+), draw words (50+), background photos, lounge music, colour variables, and any feature added later. When you add a new per-theme feature, extend `THEMES.md` and the check script so future themes cannot miss it.
* Static HTML/CSS/JS, no build step. Realtime goes through Supabase broadcast.
