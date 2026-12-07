# Family Celebration Arcade (Trivia, Bingo, Draw & Guess)

Static page (`index.html`) + Supabase Realtime for phone/TV messaging. No database tables needed.

## 1. Supabase (free)
1. Create a project at supabase.com.
2. Project Settings → API: copy the **Project URL** and the **anon public** key.
3. Realtime settings: leave "Allow public access" ON (the default), since the game uses public Broadcast channels.
4. In `index.html`, replace `PASTE_SUPABASE_PROJECT_URL` and `PASTE_SUPABASE_ANON_KEY` near the top of the script. (The anon key is designed to be public.)

## 2. GitHub + Vercel
1. Push this folder to a GitHub repo.
2. Vercel → Add New Project → import the repo. Framework preset: **Other**, no build command, output directory blank.
3. Deploy and open the Vercel URL.

## 3. Play
- TV: open the URL, tap "Host on the TV", pick a theme and a game.
- Phones: open the same URL, tap "Join with a code", enter name + the 4-letter code. No sign-in needed.
- Test with 2 phones before the party.
