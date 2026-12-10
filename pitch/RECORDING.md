# Making the DRAWER$ pitch video

## Quick start (clips already recorded)
The app clips a, b, d, e, h and f+g are already in `pitch/clips/`, recorded automatically from the real app. To play the video with them:
```powershell
cd pitch; py -m http.server 8002
```
Then open http://localhost:8002 in Chrome. The clips and their start points load by themselves.

To re-record clips, run `py server.py` (port 8000) and a local-mode copy on port 8001, then `py pitch/record_clips.py` (or name slots, e.g. `py pitch/record_clips.py c`). Clip c needs your photo saved as `pitch/room.jpg`.

You still need to add your voiceover and music in ⚙ Clips & details.

## Doing it by hand

`pitch/index.html` is the whole 3:00 video: animated scenes, captions burned in, and a phone frame where each of your screen recordings plays at the right moment.

## 1. Get the app on your phone
1. On the laptop, run `py server.py`. It prints a phone link such as `http://192.168.x.x:8000`.
2. Open that link on your phone (same Wi-Fi).
3. Turn on your phone's screen recorder (iPhone: Control Centre → Screen Recording; Android: Quick Settings → Screen record).

Record each clip a little longer than its slot. You can skip into a clip with **Start at** later.

## 2. The clips (each slot's length is in brackets)

| Slot | Length | What to record |
|---|---|---|
| a | 15 s | Clear site data first. The 3 swipe cards → **Try an example home** → toast "Example home loaded: 9 things to explore". |
| c | 12 s | **Scan** → pick a room → take a REAL photo → items appear with prices. Then **Scan a label or sticker** filling in a brand and model. |
| b | 15 s | Home: "$1,004" / "$23.74 every month" → red power-bank safety card → **Do this first** → "best selling window closes in 5 days" → drag the **Keep it vs sell today** chart → Rooms chips. |
| d | 18 s | MacBook: **Edit** brand & model → "Our advice: Sell it now" → tap 🔊 → **Your choices** → **Write my ad** → bundle tip → **Where to take it**. |
| f+g | 13 s | Phone 1 posts → Phone 2 offers → Phone 1 accepts → **Mark as sold** → **Done! I sold it** → amount → **Add to my impact** → confetti → Impact screen with badges and leaderboard. Two phones need two accounts (Settings → Create account). Cut it tight. |
| h | 7 s | Settings → Language: English → 中文 → Bahasa Melayu → தமிழ். |
| e | 20 s | **Buy-Smart** check on something you're thinking of buying. |

Tip: the AI takes 10–40 s on the free tier. Record the wait, then set **Start at** to just before the results appear.

## 3. Voiceover and music
- Press **Play** and read the captions aloud while recording on your phone's voice recorder. Turn on **Guide voice** in ⚙ once to rehearse the timing.
- Use a royalty-free track (~110 BPM), for example from YouTube Audio Library or Pixabay Music. Keep its volume around 0.2 so it sits under your voice.

## 4. Put it together
1. Open `pitch/index.html` in Chrome or Edge (double-click it).
2. ⚙ **Clips & details**: add each clip, your voiceover and music, and fill in the testers line, quote, app link and team name.
3. Press **Play** to check it. Press Space to pause and ←/→ to jump.
4. Press **⏺ Record video**, choose **This tab**, and tick **Share tab audio**. It plays from 0:00 to 3:00 and then downloads `drawers-pitch.webm`.
   - For the sharpest result, make the window full screen first (F11).
   - If recording doesn't work, use Windows Game Bar (Win + Alt + R) while it plays in full screen.
5. Most editors and YouTube accept .webm. To get an .mp4, open it in Clipchamp (built into Windows) and export at 1080p.
