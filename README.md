# Family Celebration Arcade

A TV + phones party game: Trivia (Christmas, New Year, Diwali, Holi, General, Bollywood), Bingo and Draw & Guess.
One screen hosts on the TV, everyone else joins from their phone with a 4-letter code. Pure static HTML/CSS/JS, with Supabase Realtime for messaging.

## Files
- `index.html` page shell
- `style.css` look and themes (CSS variables per theme)
- `config.js` Supabase URL and publishable key
- `questions.js` all trivia questions and drawing words (easiest place to contribute)
- `app.js` game logic, themes (`TH`) and screens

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
