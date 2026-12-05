# TV Home

**A calmer home screen for Samsung Smart TVs.** A flip clock, live weather, your music and every streaming app on one glass screen, plus an ambient display, a genre dial for tonight's pick, an AI assistant called Jarvis and a phone remote.

Plain HTML, CSS and JavaScript. No framework, no build step, no ads, no tracking.

**[Take the tour on the website →](https://tan12d.github.io/tv-home/)**

![The TV Home screen: an orange flip clock, daylight and weather cards, the hourly forecast, a vinyl music player, a Formula 1 weekend card and a dock of streaming apps](docs/images/home.jpg)

## Features

- **Home**: a flip clock, weather with an hourly forecast, air quality, wind, rain and a daylight arc, a Formula 1 race weekend countdown, festival greetings, a vinyl music player and your streaming apps. Four profiles each keep their own recent apps.
- **Ambient** (Yellow): a dashboard for the room, with a turntable, the day's plan, a 25 minute focus timer, a world clock lit by where the sun is up, and air, wind and rain in a status bar.
- **StandBy** (Green): a large clock on black for the night, with several faces.
- **Tonight**: a retro genre dial. Each turn brings one pick, six series and six films, and opens the app it streams on. Marvel and DC modes list the heroes' films.
- **Jarvis** (Blue): ask in your own words. It opens apps, plays music, sets timers and reminders, changes the volume, switches profiles and answers questions out loud.
- **Phone remote**: scan the QR code on the TV for a touch remote, music controls, Jarvis by voice or typing, and notes that appear on the TV. Nothing to install on the phone. Its code lives in its own repo, [tv-remote](https://github.com/Tan12d/tv-remote).
- **Control Center** (Red): Night Shift, themes, backgrounds, profiles and voice replies.

| Ambient | Tonight |
|---|---|
| ![The Ambient screen with a turntable, system monitor, Pomodoro timer, quick apps and a world map clock](docs/images/ambient.jpg) | ![The Tonight screen with a red genre dial, a featured series and rows of posters](docs/images/tonight.jpg) |

## Requirements

- A Samsung Smart TV running Tizen. Built and tested at 1920 × 1080 on one Samsung TV; other Tizen models should work but haven't been tested.
- A Windows laptop with [Tizen Studio](https://developer.samsung.com/smarttv/develop/getting-started/setting-up-sdk/installing-tv-sdk.html) and a Samsung certificate for your TV.
- For Jarvis and Tonight only: a free [Supabase](https://supabase.com) project, an [Anthropic API key](https://console.anthropic.com) and a free [TMDB](https://www.themoviedb.org/settings/api) read access token.

## Install on your TV

Samsung TVs only accept apps signed for that exact TV, so each person builds and signs their own copy.

1. **Turn on Developer Mode.** On the TV, open Apps, type `12345` on the remote, switch Developer Mode on and enter your laptop's IP address. Restart the TV.
2. **Create a certificate.** In Tizen Studio's Certificate Manager, create a Samsung certificate profile named `tvhome` for your TV.
3. **Add your settings.** Copy `app/lib/secret.example.js` to `app/lib/secret.js` and set your city (and your TV token, see below). Git ignores `secret.js`.
4. **Add your music and wallpapers** (optional). Put MP3s in `app/music` and images in `app/wallpapers`.
5. **Run the installer.** Put your TV's IP address in `install.ps1`, then run it. It builds, signs, installs and opens TV Home.

```powershell
.\install.ps1
```

To uninstall, remove TV Home from the TV like any other app.

## Set up Jarvis and Tonight

No keys ship with the code. Jarvis and the Tonight picks run on two small Supabase functions that call Claude and The Movie Database, so they only work once you add keys of your own. Everything else works without them.

| Secret | What it's for |
|---|---|
| `ANTHROPIC_API_KEY` | Jarvis and the Tonight picks. Billed by Anthropic per request. |
| `TMDB_TOKEN` | Tonight's titles and posters. Free. |
| `TV_TOKEN` | Any long random text you make up. Only your TV knows it, so strangers can't spend your API credit. |

With the [Supabase CLI](https://supabase.com/docs/guides/cli) linked to your project:

```powershell
supabase secrets set ANTHROPIC_API_KEY=your_key TMDB_TOKEN=your_token TV_TOKEN=your_tv_token
supabase functions deploy tv-assistant --no-verify-jwt
supabase functions deploy tv-tonight --no-verify-jwt
```

Then point the TV at your project:

- Put the same `TV_TOKEN` in `app/lib/secret.js` as `window.ASSISTANT_TOKEN`.
- Replace the Supabase project address in `app/main.js` (`ASSISTANT_URL`, `TONIGHT_URL`), `app/lib/relay.js` and `app/config.xml`, and put your project's publishable key in `app/lib/relay.js`.
- The phone remote page lives in its own repo, [tv-remote](https://github.com/Tan12d/tv-remote). Make the same change in its `relay.js` if you host your own copy.

## Try it on a laptop

Serve the app folder and open it in a browser at 1920 × 1080:

```powershell
python -m http.server 8765 --directory app
```

Then open `http://localhost:8765`. The keyboard stands in for the remote:

| Key | Does |
|---|---|
| Arrow keys, Enter | Move and select |
| `A` / `S` / `C` / `I` | Ambient, StandBy, Control Center, Jarvis |
| `P` | Play or pause music |
| Page Up / Page Down | Change wallpaper |
| Esc | Back |

Run the tests with:

```powershell
node test.js
```

## Project layout

```
app/                 The TV app (index.html, main.js, images, music, wallpapers)
app/lib/             QR codes, the phone relay, and your private secret.js
supabase/functions/  tv-assistant (Jarvis) and tv-tonight (Tonight and news)
docs/                The project website, served by GitHub Pages
install.ps1          Build, sign, install and open on the TV
test.js              Tests for the app's logic
```

## Credits

- Turntable, background video, blob, app logos and hero artwork from [halo-tv](https://github.com/kartik-modi/halo-tv) by Kartik Modi and Gathin, under the MIT License (`app/halo/LICENSE`). Spotify logo from Simple Icons (CC0).
- Ambient backgrounds and most wallpapers by photographers on [Unsplash](https://unsplash.com), under the Unsplash License. See `app/ambient/CREDITS.txt`; wallpaper file names carry the photographer's name.
- Weather and air quality from [Open‑Meteo](https://open-meteo.com). Film and series data from [TMDB](https://www.themoviedb.org); this product uses the TMDB API but is not endorsed or certified by TMDB.
- App names and logos are trademarks of their owners. Marvel and DC characters belong to their owners.

TV Home is a personal project and isn't made by or affiliated with Samsung.
