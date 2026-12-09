# Daily automation – 2 new @geeked.toons Reels, ready by 9:00 New York time

You are a fresh cloud session started by a scheduled task. Work fully autonomously (nobody answers questions).
Goal: 2 finished, checked videos (+ cover + caption) on the download page, then a short summary.
Never post to Instagram yourself; the user schedules the Reels.

## 0. Setup (≈5 min)
- The repo is at `/home/user/geeked-toons-pipeline` (attach it with add_repo `lennox9994/geeked-toons-pipeline`, access push, and clone if missing).
- Work dir: `W=/home/user/work`; copy `scenes/ tools/ sfx/ package.json` there, `cd $W && npm install` (three, @fontsource/montserrat).
- `pip install faster-whisper yt-dlp`; start `python3 -m http.server 8765` in `$W` (background, restart if a render reports ERR_CONNECTION_REFUSED).
- ElevenLabs works through the proxy (api.elevenlabs.io, dummy key header). Voice "Will" via `tools/tts.py`.

## 1. Competitor scan (≈15 min)
- For each handle in `data/competitors.txt`: `curl -A "Mozilla/5.0" https://www.tiktok.com/embed/@HANDLE` → video ids + playCount.
- New ids (not in `data/seen.json`): `yt-dlp` them, transcribe with faster-whisper (small, CPU), note views/likes/shares.
- Write `data/competitors/YYYY-MM-DD.md`: per video the hook line, premise, length, views; which hooks beat that account's median.
- Use `/ig-viral` thinking: rank by outlier multiple, name the hook formula.

## 2. Pick 2 ideas (≈10 min)
- MANDATORY (from real IG numbers in `data/ig_stats.md`: the fridge video got 32.6K, everything else 1.7–3.5K):
  1. Hook = an everyday moment the viewer has ACTUALLY lived (losing the remote, eating all the advent chocolate, staring into the fridge).
  2. A TALKING OBJECT SIDEKICK appears within ~10 s and stays for the whole story (like the cheese: has lines, reacts, comes along).
  3. One escalation thread that builds with the sidekick, plus several wild location jumps.
  4. 45–60 s long. In December prefer Christmas topics (Santa was the 2nd best reel).
  5. VARY THE STORY ARC (user feedback 2026-12-09, ~240 followers): the videos kept repeating "crying → running away → flying/travel
     montage". Before writing, read the arcs of the last 4 videos in `data/used_topics.md` and pick a structurally DIFFERENT one, e.g.
     time loop/reset, countdown, POV conversation with the sidekick, escalating misunderstanding, reverse reveal, one-location chaos,
     game show/ranking/rating, fake tutorial, "rules" list told by the sidekick. No sob/crying beat, no run-away chase and no flying
     montage as default beats. Also test new niches and hook types (not only "object comes alive"). Write the arc type into used_topics.md.
  6. THE GUY'S GEEKED FACE IS THE STAR: include several face close-ups (red eyes, reactions) per video; captions, pop texts and HUD
     cards must never cover a face (tools/build.py moves them automatically; still check in QA).
- Adapt the PATTERN of what is working (e.g. "a device pulls you in", relatable social cringe), never copy a competitor's story or hook line 1:1.
- Read `README.md` rules and `data/feedback.md`. Avoid everything listed in `data/used_topics.md`.
- Hook = everyday moment everyone knows; cold open = the most absurd image in second 1; surprising turns every few seconds
  (location jumps are ONE option, not the default);
  a talking object/sidekick; parent callback; loop ending that echoes the hook; 45–65 s; final line "Follow, or …".
- Score hook lines with `python3 .claude/skills/ig-reel/hookscore.py` (it under-rates the "You're so geeked" opener; use it to compare
  variants and put the punch on screen in second 1).

## 3. Build each video (≈60–80 min each)
1. Script → `scripts/vNN_name.txt`; `python3 tools/tts.py script.txt pNN` (timings in `pNN_words.json`).
2. Scene file `scenes/vNN_name.js`: reuse sets/props from `part_rest.js` + `part_prev_lib.js` (living room, kitchen + fridge with eyes,
   street, carnival, antarctica, future city, pirate ship, stone age, desert, wedding, Paris, Tokyo, characters guy/mom/dad/cop/santa…);
   add only the new props you need. Define `RESET()`, `KEYSET`, `FOLLOW_A/FOLLOW_C`. See `part_santa.js` as the template.
3. `python3 tools/build.py vNN.html scenes/part_living.js scenes/part_prev_lib.js scenes/vNN_name.js`
4. QA BEFORE the full render: one frame per shot (`render2.js f f+1`), contact sheet, LOOK at it. Fix: camera inside a head/object,
   caption/pop/HUD covering ANY face, characters out of frame/hidden, text overflowing the screen, empty frames. Repeat until clean.
5. Full render: 4 parallel `render2.js` ranges. Mix with a copy of `tools/mix.py` (sound events at the right moments; music `sfx/music.mp3`,
   or `sfx/xmusic.mp3` in December). Post copy: H.264 High CRF 22, AAC 160k, `+faststart`.
6. Cover: `node tools/thumbN.js` with a frame that is a CLOSE-UP OF THE GUY'S FACE (red geeked eyes clearly visible; the sidekick may be
   next to him) + 2 short lines (≤14 chars per line or it overflows) + small line. The text sits at the bottom (y≥1300): pick a frame where
   the face is in the upper/middle part so no text touches it. A cover without his face is NOT allowed (user feedback 2026-12-09).
7. Caption: lowercase hook-y line + emoji + `#geeked #3danimation #animation #storytime #funny #relatable #fyp`
   (follow `/ig-caption` rules: the first 125 chars matter).
8. Final QA: contact sheet of the finished mp4 (every ~1.5 s). If a shot is broken, fix and re-render that range.

## 4. Deliver
- ALWAYS: send both finished posting copies (`videoN.mp4`) and both covers to the user with the SendUserFile tool
  (status "proactive"), and put each caption in your final message. This works even if the artifact tools below are missing.
- IF the claude-artifacts tools (list_files, publish_files) are available: also add them to the download page.
- Download page = artifact `57acf63a-4015-42e5-9ad7-ce08b8d3682d` (https://claude.ai/artifact/BpwYwQfNKQbkthNvqfHdLp).
  Call list_files, read index.html (read_file), add a section per video at the TOP (same markup as existing "Video N" sections:
  video, download button `dlN`, cover button, caption + copy button, and add the `dlN` click handler), then publish_files with
  `videoN.mp4`, `coverN.jpg`, `index.html` (patch mode). Number N = next free number.
- Commit scripts/, scenes/, data/ (no media) and push to `main`.
- Append both topics to `data/used_topics.md`.

## 5. Final message (this becomes the push notification)
2–4 lines in German: the 2 video titles + one-line story each, the link to the download page, suggested posting times 11:30 and 18:30
New York time, and anything that failed.
