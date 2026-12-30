# Family Arcade

A TV + phones party game: Trivia (Christmas, New Year, Diwali, Holi, General, Bollywood), Bingo, Draw & Guess, Family Face-Off, Emoji Challenge, Funny Answers, Word Scramble (off by default, like Poker) and Poker (Texas Hold'em or Omaha, play chips only, off by default until the host turns it on in Settings > Games).
One screen hosts on the TV, everyone else joins from their phone with a 4-letter code. Pure static HTML/CSS/JS, with Supabase Realtime for messaging.

## Files
- `index.html` page shell
- `style.css` look and themes (CSS variables per theme)
- `config.js` Supabase URL and publishable key
- `emoji.js` Emoji Challenge puzzles per theme
- `funny.js` Funny Answers prompts per theme
- `scramble.js` Word Scramble words per theme and the game logic
- `poker.js` / `poker.css` Poker: hand evaluator, betting engine, table, cards and chips (all drawn with SVG/CSS). Hole cards stay on the TV and reach each phone through the private `pv` event.
- `questions.js` all trivia questions and drawing words (easiest place to contribute)
- `app.js` game logic, themes (`TH`) and screens
- `howto.js` in-app "How to play" step-through guide (home screen and host lobby links)

## Run locally
Needs a Supabase project (free): copy the Project URL and **publishable** key into `config.js`, then serve the folder (`npx serve` or open `index.html`). Never commit a secret key.
Realtime settings: leave "Allow public access" on.

## Contribute
1. Create a branch: `git checkout -b add-bollywood-questions`
2. Change files (add questions in `questions.js`; keep the format `["Question?",["Right","Wrong","Wrong","Wrong"],0]`).
3. Open a pull request. Vercel posts a preview link on every PR; test with 2 phones before merging.
4. Merging into `main` deploys to production automatically.

## Ideas
Secret Santa "guess the gifter" round, family-specific question packs, sound effects, auto-draw bingo.

## Lobby, QR join and avatars
- The TV lobby shows a QR code (links to `?join=CODE`) next to the 4-letter room code, a live player dock with avatars, and bento game cards with a Start button.
- `vendor/qrcode.js` is [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 2.0.4 (MIT), vendored so the TV does not need another CDN.
- Each theme re-tints the dark stage (`:root[data-th=...]` variables in `style.css`) and has its own falling emoji and bottom garland (`TH` in `app.js`).


## Themes
See [THEMES.md](THEMES.md) for the checklist to add a theme. Run `node scripts/check-themes.js` to verify every theme has questions, draw words, photos, music and colours.
