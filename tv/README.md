# Family Arcade TV apps

The website stays exactly as it is. The TV apps are thin wrappers that open the **live site** (`https://arcade.bipinsaxena.com/?tv=1`) full screen, so every game update you push reaches the TVs without reinstalling anything. The TV needs internet anyway for the phone connection.

`?tv=1` switches on **TV mode** (`tv.js` and `tv.css` at the repo root): the normal start page (TV picture, "Start the party" highlighted), arrow-key and OK navigation, and a Back key that closes popups, steps back to the menu and exits only on a second press. The normal website ignores all of this. `?tv=0` turns it off again.

Fire TV and Android TV report a 960x540 page even on a 1080p or 4K screen. So on TVs a small script in `index.html` multiplies every `px` in the stylesheets by page width / 1920, which gives the normal 1920 layout at the TV's own size. Pixel sizes set from JavaScript must be multiplied by `faK` (it is 1 on everything except TVs). Do not go back to an iframe or page zoom: Fire TV forces framed pages to 960px wide. TV mode also turns off live blur, 3D tile flips and decorative animation, which are too slow on TV sticks.

| Platform | Installer | Built by |
|---|---|---|
| LG webOS | `FamilyArcade-LG-webOS.ipk` | `tv/build.sh` (uses the free `ares-cli`) |
| Samsung Tizen | `FamilyArcade-Samsung-unsigned.wgt` (must be signed, see below) | `tv/build.sh` |
| Android TV, Google TV, Fire TV | `FamilyArcade-AndroidTV-GoogleTV-FireTV.apk` | Gradle, in GitHub Actions |

## Getting the installers
The GitHub Actions workflow `.github/workflows/tv-apps.yml` builds all three for free and attaches them to **Releases > TV apps (latest)**. It runs when anything under `tv/` changes, or by hand from the **Actions** tab (Run workflow). Download the file for your TV.

To build locally: `bash tv/build.sh` (LG and Samsung, needs `npm i -g @webosose/ares-cli` for the LG file) and `gradle -p tv/android assembleDebug` (Android, needs the Android SDK and JDK 17).

## Installing (sideloading, free)
Store listings are optional and separate. Sideloading works for your own TVs and family.

**Android TV / Google TV**
1. On the TV: Settings > Device Preferences > About, tap *Build* 7 times, then Settings > Developer options > turn on *USB debugging* / *Network debugging*.
2. On a computer on the same Wi-Fi: `adb connect <TV IP address>` then `adb install FamilyArcade-AndroidTV-GoogleTV-FireTV.apk`.
3. Or put the file on a USB stick / cloud drive and open it with a file manager app on the TV after allowing *Install unknown apps*.

**Fire TV**
1. Settings > My Fire TV > Developer Options: turn on *ADB debugging* and *Apps from Unknown Sources*.
2. Easiest: install the free **Downloader** app, enter `arcade.bipinsaxena.com/apk` (a redirect in `vercel.json` to the latest release `.apk`), and install. Or use `adb connect` + `adb install` as above.

**LG webOS**
1. Make a free LG developer account and install the **Developer Mode** app from the LG Content Store on the TV. Sign in and turn *Dev Mode Status* on (the TV restarts). Note the TV's IP address and passphrase.
2. On a computer: `npm i -g @webosose/ares-cli`, then `ares-setup-device` to add the TV, then `ares-install --device <name> FamilyArcade-LG-webOS.ipk`.
3. The developer mode session can expire after a while. Open the Developer Mode app and extend it if the app stops launching.

**Samsung Tizen**
1. Samsung TVs only accept signed packages. Install **Tizen Studio** (free), open *Certificate Manager* and create a **Samsung** certificate (you need a free Samsung account). Add your TV's DUID to it.
2. On the TV: Apps, press 1 2 3 4 5 on the remote, turn *Developer mode* on and enter your computer's IP, then restart the TV.
3. Import the files from `tv/tizen` and `tv/common` into a Tizen Studio project, or re-sign the downloaded `.wgt`, and run *Run As > Tizen Web Application* or `tizen install`.

## Remote control
Arrow keys move the highlight, OK selects, Back closes a popup or steps back to the menu, and pressing Back twice in a row at the main screen exits the app. The LG Magic Remote and Samsung Smart Remote pointers also work.

## Supported TVs
The game needs a reasonably modern browser engine. It works best on **LG webOS 22 or newer, Samsung Tizen 6.5 or newer, and current Android TV, Google TV and Fire TV software** (roughly 2022 TVs and newer). Older TVs may run it with tighter spacing, and the **Poker** game needs a very new engine (Chromium 105 or newer). These limits are from browser-version notes and have not been checked on real TVs.

## Bingo caller voice
The Android and Fire TV apps have no speech engine, so when a browser offers no voices the caller plays recorded clips from `voice/f` and `voice/m` (`1`..`75`, `l0`..`l5` lead-ins, `t` test line). They were made with the open-source Kokoro voice model (Apache 2.0). Anything new that is spoken aloud needs a clip there too.

## Keeping it working
- Every new screen must be usable with arrow keys and OK. Use real `<button>` or `<input>` elements (or add `tabindex="0"`), and avoid hover-only controls.
- Avoid very new JavaScript and CSS features without a fallback (for example `?.`, `??`, `inset`, `aspect-ratio`, container query units) so older TVs keep working.
- Changing the website URL means changing `URL_` in `tv/common/index.html` and `URL` in `tv/android/.../MainActivity.java`.
