# Adding or changing a theme

Every theme must get **everything** the other themes have. Use this checklist,
then run the check script. If it prints `All themes complete.` you are done.

```
node scripts/check-themes.js
```

The script fails (exit code 1) when a theme is missing something. Run it before
every push. Whenever a *new kind* of per-theme feature is added to the app
(for example, a new sound or a new backdrop type), add it to this checklist and
teach `scripts/check-themes.js` to check it, so future themes cannot skip it.

## Checklist for a new theme

| Where | What to add | Minimum |
|---|---|---|
| `app.js` `TH` | Entry with `n` (name), `e` (icon), `f` (falling icon), `t` (title), `g` (garland), `q` (trivia bank), `w` (draw words). The theme dropdown is built from `Object.keys(TH)`, so no other list needs editing. | all fields |
| `questions.js` | Its own trivia bank, format `["Question?",["Right","W1","W2","W3"],0]` | 100 questions, 4 distinct options, no duplicates. A game still draws only as many as the host picks. |
| `questions.js` | Its own Draw & Guess word list. Add Wikipedia search overrides to `WQ` for ambiguous words so the reference picture is right. | 50 words, no duplicates |
| `app.js` `BKI` + `bk/` | Backdrop images for the theme: a local 2560x1440 WebP in `bk/<theme>.webp` (entry `"bk/<theme>.webp"`), or Unsplash photo ids / https URLs. Each theme ships with its own scene (Diwali palace courtyard, Holi crowd, Christmas forest, New Year harbour fireworks, General arcade party) | at least 1 image; local files must exist |
| `app.js` `FXD` | Subtle animated canvas drawn ABOVE the theme photo (photo untouched), semi-transparent, on the host lobby and every game screen (softer during games) and lightly on phones (off in Draw and Poker). TVs get a low-resolution version; a frame-rate guard halves the frame rate and then switches it off on slow devices (`localStorage.faFx="0"` disables it). `init(W,H)` and `draw(ctx,state,t,dt,W,H)` work in CSS pixels. Existing: general colour clouds and shimmer, Christmas snowfall and LED string lights, New Year star trails, shooting stars and firework rockets, Diwali golden sparks and firework rockets, Holi colour clouds, petals and paint splashes | `init` and `draw` present |
| `app.js` `YTM` | Lounge music, real track: a YouTube video id per theme (small, subtle player bottom-right of the host lobby; YouTube terms forbid hiding it). A theme needs a `YTM` id **or** an `LMT` config | valid 11-char id |
| `app.js` `LMT` | Fallback generated lounge music for themes without a `YTM` id: Lounge music: `bpm`, `root`, `sc` (scale), `ch` (chords), `lead`, `p`, optional `bass`, `perc`, `drone` | all required keys |
| `style.css` + `index.html` | A `--tf` artistic title font in `:root[data-th="name"]{...}` (and add the font to the Google Fonts link in `index.html`); page colours (`--bg --bg2 --rd --gn --go --mu --hg --glow`), trivia colours (`--kr --k1 --k2 --ko --ks --kb`) and the fallback backdrop `--bk` | all variables |
| `README.md` | Mention the theme | |

## Family Face-Off boards (per theme)
Every theme needs its own list in `faceoff.js` (`FF.<themeKey>`): at least 10 boards, each `B("Question","Answer/alias:points|...")` with 4 to 8 answers, points in descending order, totalling 85 to 100. They are survey-style estimates, not real polling. `node scripts/check-themes.js` enforces this.

Answers are matched by meaning (free, offline): synonym groups `FSYN` and extra phrases `PAL` at the bottom of `faceoff.js`. When you add boards for a theme, add any new words (e.g. local dish names, spellings) to `FSYN` and unusual phrasings to `PAL`.

## Emoji Challenge puzzles (per theme)
Every theme needs its own list in `emoji.js` (`EM.<themeKey>`): at least 30 puzzles, each `E("🦁👑","The Lion King|Lion King","M","hint","optional label")`. The badge players see is the label (e.g. "English Song", "American Singer", "Bollywood Movie"); without one it falls back to the theme default in `EML` (app.js), so add a default row there for any new theme. Keep General generic and English-language (Hollywood, English songs, world-famous people); regional content (e.g. Bollywood) belongs in a regional theme such as Diwali. The category is `M` (movie), `S` (song) or `P` (personality) and each theme must contain all three. List only real alternative answers; case, punctuation, a leading "the", accents and small typos are forgiven automatically. The hint appears after 10 seconds. Keep each theme's puzzles on theme (Christmas films and carols, Bollywood for Diwali and Holi, party songs for New Year); the General theme mixes Hollywood and Bollywood. `node scripts/check-themes.js` enforces this.

## Funny Answers prompts (per theme)
Every theme needs its own list in `funny.js` (`FQ.<themeKey>`): at least 30 open-ended, family-friendly prompts such as `"What's the worst thing to say at a wedding?"`. No yes/no questions, nothing that needs a particular answer, and no alcohol or adult themes (kids and grandparents play). Keep each theme on theme (Christmas and Secret Santa jokes, Diwali sweets and rangoli, Holi colours, New Year resolutions). `node scripts/check-themes.js` enforces the count and duplicates.

## Word Scramble words (per theme)
Every theme needs its own list in `scramble.js` (`SCQ.<themeKey>`): at least 60 words, each `"answer|hint"`, for example `"reindeer|They pull Santa's sleigh"`. Answers are 4 to 10 letters (a to z only, no spaces), have at least 3 different letters, never appear in their own hint, and no two words in a theme may be anagrams of each other. Add extra accepted spellings after the answer with `/` (`"gulal/gulaal|Fine coloured powder"`), and do the same for any answer that has a common anagram twin (for example `"lights/slight|..."`) so a valid rearrangement is never marked wrong. Keep words family-friendly and on theme (Christmas words, Diwali sweets and customs, Holi colours, New Year traditions; General is everyday words). The game is switched off by default (`OFFDEF` in `app.js`), like Poker, and the host turns it on in Settings > Games. `node scripts/check-themes.js` enforces the count, format and duplicates.

## Things every theme gets automatically (do not break them)

* Random photo backdrop on every load and every new game, never twice in a row.
* Soft lounge music in the host lobby, chosen by theme, with an on/off switch and a Music volume slider (default low) in the speaker panel; the slider applies to every theme automatically.
* Trivia screen colours (hexagon rim, fill, letters, spotlight) follow the theme.
* Host-picked number of questions, scores panel, final podium with applause.
* Draw & Guess words with no repeats and a real reference photo.
* Game and theme label on every in-game screen.

## Workflow

1. Make the change.
2. `node scripts/check-themes.js` must pass.
3. Commit, push to `main`, confirm the Vercel deployment is READY.

## Admin Settings (first page, password protected)

`admin.js` is the content manager behind the Settings link on the first page. It is built from the theme list, so a new theme appears in it automatically as long as it has its `TH` entry, a `BKI` photo list, and (optionally) a `YTM` YouTube id. Admin edits are stored in the browser (`fa_admin`) and applied on top of the built-in content by `applyAdmin()` in `app.js`. If you add a new kind of per-theme content, add a tab for it in `admin.js` and apply it in `applyAdmin()`.

The admin password has a one-time recovery key (`rk`, stored hashed like the password). It is shown once at first setup, resets a forgotten password without losing content, and is rotated after each use. Backup export never includes `pw` or `rk`; import and Reset keep the current ones.

**Custom Trivia** is not a theme: it is one extra question bank (`qa.cu` in `fa_admin`, name in `cn`) written by the admin. It joins the game menu only once it has 20 or more questions (`CUMIN` in `app.js`) and can be turned on or off in Settings > Games like any other game. Theme checks do not apply to it.

## Adding a new game (checklist)

1. Add it to `GAMES` and `GM0()` in `app.js` (id, name, one-line description, players, duration, colour, icon).
2. **Add the hover thumbnail:** a real screenshot of the game saved as `shots/<id>.webp` (480x300), and register it in the `SHOT` map in `app.js`. The check script fails without it.
3. Add it to the How to Play guide (`howto.js`), the README, `gmeta()`, `tv()`, `phone()` and the exit/finish handling.
4. If it should start switched off, add its id to `OFFDEF` in `app.js`.
5. Run `node scripts/check-themes.js`, then commit, push and confirm the Vercel deployment is READY.
