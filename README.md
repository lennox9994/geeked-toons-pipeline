# geeked-toons pipeline

3D toy-style "You're so f*cking geeked…" short videos (1080×1920, 30 fps) for @geeked.toons.

## How a video is made
1. **Script** → `scripts/*.txt` (English, 2nd person, ends with "Follow, or …").
2. **Voice** → `python3 tools/tts.py script.txt <prefix>`
   ElevenLabs voice "Will" (`bIHbv24MWmeRgasZH58o`), speed 1.15, pauses trimmed to 0.3 s.
   Writes `<prefix>_vo.wav`, `<prefix>_words.json` (word timings), `<prefix>_env.json` (mouth envelope).
3. **Scenes** → a story file in `scenes/` with `shot(start,end,fn)` calls timed to the word timings,
   plus `RESET()`, `KEYSET` (yellow caption words), `FOLLOW_A/FOLLOW_C` (follow overlay timing).
   Shared building blocks: `part_assets.html` (renderer, kitchen, fridge with eyes),
   `part_rest.js` (makeGuy characters, street, overlays), `part_prev_lib.js` (many sets/props).
4. **Build** → `python3 tools/build.py out.html scenes/part_living.js scenes/part_prev_lib.js scenes/<story>.js`
5. **Render** → serve the folder (`python3 -m http.server 8765`), then
   `WF=<p>_words.json EF=<p>_env.json PG=out.html node tools/render2.js <from> <to> <framesdir>`
   (run 4 in parallel; ~2 frames/s each in headless Chromium/SwiftShader).
6. **Mix** → copy `tools/mix.py`, set frames dir, VO file, duration and the sound-effect events list.
7. **Post copy** → H.264 High, CRF 22, AAC 160k, `+faststart`.
8. **Cover** → `node tools/thumbN.js out.html <p>_env.json <frame> cover.jpg "LINE 1" "LINE 2" "small line"`.

## Rules learned
- Hook = everyday moment everyone knows, visible in second 1; most absurd image first (cold open).
- Crazy location jumps every few seconds; a talking object / sidekick; parent callback at the end.
- Competitor hits (@geeked.nimations): a device physically pulls you in, 60–75 s, a new beat every ~1 s, loop ending.
- Always check stills from every shot before publishing (camera inside heads, HUD over faces, hidden characters).
