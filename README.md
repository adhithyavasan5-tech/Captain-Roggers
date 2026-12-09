# Steve Rogers — The Legacy

A cinematic Captain America fan tribute built with React, Vite, GSAP ScrollTrigger and Lenis.

## Run in Chrome

Do not open `index.html` directly. Open a terminal in this project folder and run:

```bash
npm install
npm run dev
```

Vite serves the site at `http://localhost:5173` and opens your default browser. If Chrome is not your default browser, copy that address into Chrome. The production build is `npm run build`.

## Media and audio

The original supplied clips are `public/media/serum-video.mp4` (9.47 seconds) and `public/media/endgame-video.mp4` (9.33 seconds). Both are 848×478 (16:9). Each fills a pinned viewport scene with one video element. `object-fit: contain` preserves the full frame; a blurred canvas made from that same video's current frame fills any side space on 16:10 screens. The foreground video stays centered and undistorted.

The opening uses `public/media/caploading.mp4` as a full-screen intro. It plays muted by default; **Enable Audio** turns on its original audio, **Skip Intro** proceeds directly to the story, and the intro also advances when the clip ends.

ScrollTrigger maps scroll progress to the video timeline in both directions. Metadata is requested immediately; a pin is installed with a fallback range, then refreshed with the clip's duration as soon as metadata arrives. Frame seeks are coalesced while a prior seek completes. One persistent audio element uses the active MP4's own audio track. While scrolling forward its playback rate follows timeline movement; a reverse scroll fades and pauses audio while the video rewinds, then forward scrolling resynchronizes audio to the current scene time. A user gesture is required to enable sound. Reverse audio is not played.

No background score or sound effect files were supplied, so the site does not invent or loop substitute music. The original video sound is kept clear of any background score. Add a licensed continuous score at `public/media/tribute-score.mp3` if you want a background music layer.

Available user media:

- `caploading.mp4` — opening intro video
- `young-steve.webp` — opening scene
- `serum-video.mp4` and `serum-after.webp` — serum transformation
- `avengers-team.webp` — Avengers chapter
- `civil-war.webp` — Civil War chapter
- `endgame-video.mp4` — Mjolnir scene
- `endcap.jpeg` — Endgame still after the clip
- `Doomcap.jpeg` — Doomsday Captain America scene

Place the remaining personal tribute background at `public/media/tribute-background.webp`. Until then, that scene uses a cinematic gradient placeholder.

The Doomsday and Endgame still scenes use the supplied `Doomcap.jpeg` and `endcap.jpeg` images.

## Personal links

Replace the empty Instagram, LinkedIn and portfolio values in the `LINKS` object near the top of `src/main.jsx`. They are intentionally not set to example profile URLs.

The page respects reduced-motion preferences. Scroll-driven background motion and smooth scrolling are disabled for users who request reduced motion.
