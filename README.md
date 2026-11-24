# Wake product film

The Wake sales film (3:00). It is built entirely in code: every frame is an HTML/CSS/canvas page that is
seeked to a time and screenshotted, and the score and sound design are synthesised in Python. Nothing is
edited in a video timeline, so any change is a text edit plus a re-render.

The script, captions and a review copy of the film (`Wake-Film-Review.mp4`, compressed to fit GitHub) are in `deliver/`.
The full-quality master (`deliver/Wake-Film-Final.mp4`) is kept out of git because of its size.

## The release cut

The release cut uses the **updated human voice-over** and plays **10% faster** than the film's own timeline
(3:18 → 3:00). Picture and sound are sped up together, so everything stays in sync and the pacing is even throughout.

- `audio/updated-vo-mix.flac` is the release soundtrack (updated voice-over, score and effects) at the film's
  original 1.0x timing. Each voice line starts where the timeline expects it, so scenes still land on the words.
- `audio/final-mix.flac` is that soundtrack already sped up and loudness-matched: the exact audio in the master.
- `tools/build_final.sh` rebuilds the master: it renders the picture with `SPEED=1.1`, time-stretches the
  soundtrack with pitch kept, and muxes. Try another pace with `SPEED=1.05 tools/build_final.sh`.

The scenes are still timed from the stand-in narration in `out/vo/timing.json`. If a line is re-recorded and its
length changes a lot, update that line in the timing (or re-voice with `./build.sh --human`) so the picture follows.

## How it fits together

```
script.py ──narrate.py──▶ out/vo/*.wav + out/vo/timing.json + timing.js
                                      │
            film.html + scene .js ◀───┘  (every animation is timed from the narration)
                 │                         soundtrack.py ◀── timing.json
            render.py (Playwright + ffmpeg)        │
                 ▼                                 ▼
          out/film-silent.mp4            out/film-mix.wav (-16 LUFS)
                 └────────── ffmpeg mux ───────────┘
                                ▼
                    deliver/Wake-Film-Final.mp4
```

The picture follows the voice. Change a line in `script.py`, re-voice it, and every scene re-times itself.

## Setup

```bash
pip install -r requirements.txt
python3 -m playwright install chromium     # skip if Chromium for Playwright is already installed
# ffmpeg must be on PATH
```

The AI stand-in voice uses the open Kokoro model. Only needed if you re-voice with `--voice`:
download `kokoro-v1.0.onnx` and `voices-v1.0.bin` from
https://github.com/thewh1teagle/kokoro-onnx/releases into a `models/` folder (it is git-ignored).

## Common jobs

| Job | Command |
| --- | --- |
| Rebuild the release cut (updated voice-over, 10% faster) | `tools/build_final.sh` |
| Rebuild the film with the stand-in narration | `./build.sh` |
| Change narration and rebuild | edit `script.py`, then `./build.sh --voice` |
| Swap in a real voice-over | put one file per line in `vo_in/` named by line id (`o1.wav`, `o2.m4a` ... `c2.wav`), then `./build.sh --human` |
| Look at a few frames without rendering | `python3 render.py --stills 12.5 40 95` → `out/stills/` |
| Contact strip of a span | `python3 strip.py out/strip.jpg 40:60` (8 frames) |
| Re-render only part of the film | `python3 render.py --range 80 96 part.mp4` (see "Partial re-renders") |
| Scrub interactively | open `film.html` in Chrome and run `seek(95)` in the console |
| Refresh captions + script timestamps | `python3 tools/captions.py` (build.sh does this) |

A full render takes roughly 25 minutes on 2 CPU cores (two halves render in parallel).

## Files

| File | What it is |
| --- | --- |
| `script.py` | The narration: `(id, text, pause after)` per line, grouped by section. `INTRO` is the music-only title length. |
| `narrate.py` | Voices `script.py` (Kokoro, or your recordings with `--human`), writes `out/vo/`, `out/narration.wav`, `timing.js`. Pronunciation fixes live in `FIX`. |
| `timing.js` | Generated. Start/end time of every line, loaded by the page. |
| `film.html` | The stage: 1920×1080, loads the engine and scenes in order. |
| `core.js` | The engine: timing helpers, keyframes, easing, camera, motion blur, flashes, grain. |
| `opening.js` | Title (dots → Wake mark), the signal cloud, the 1-in-10 drop, the dive. Also the closing wave (`drawSea`). |
| `problem.js` | Departments and systems page, the example (Halvorsen Supply), the field of other problems, the monthly report. |
| `job.js` | "The job nobody can do": 18 live systems, connections counter, 24-hour clock. |
| `wake.js` | Starfield and comet → Wake mark, the five connected panels. |
| `think.js` | How it thinks: learns normal / spots the drift chart, cause, value, rank, hand-off. |
| `product.js` | The Wake app (Mesa overtime example), weekly briefs, Ask Wake. |
| `scale.js` | One company → the portfolio landscape and Wake Pro hubs. |
| `finale.js` | Days not quarters, shared view, no-extra-dashboard, the three next-step cards, the close. |
| `bg.js` | The quiet animated backdrop under the second half. |
| `soundtrack.py` | Voice processing, score, sound effects and the final mix, all cued from `timing.json`. |
| `render.py` | Renders frames with Playwright and encodes with ffmpeg. `SPEED=1.1` plays the timeline 10% faster (range times are then output times). |
| `audio/` | The release soundtrack, at 1.0x (`updated-vo-mix.flac`) and as used in the master (`final-mix.flac`). |
| `tools/build_final.sh` | Builds the release cut. |
| `tools/captions.py` | Writes `deliver/Wake-Film-Captions.srt` and updates `deliver/Wake-Film-Script.txt` (pass a timing file to use other timings; the committed captions follow the release cut). |
| `out/vo/`, `out/*.wav` | The AI stand-in narration and its mix. The film's timing comes from here. |

## Editing guide

**Timing.** Scenes never use raw seconds. They use the narration:

- `S('p2')` / `E('p2')` start and end of line `p2`
- `P('p6b', 'connect all')` the moment a phrase is spoken inside a line (estimated by its position in the text)

If you reword a line, any `P()` phrase that no longer appears in it stops the page with
`phrase <id> <text>` in the console. Search the scene files and `soundtrack.py` for that phrase and update it.

**Animation.** `K(t, [[t0, v0], [t1, v1, 'io3'], ...])` interpolates keyframes with an easing
(`lin`, `o2`–`o5` ease-out, `io2`–`io5` ease-in-out, `i2`/`i3` ease-in, `back`). `KZ` does the same in
log space for zoom. `A(el, {x, y, s, r, o, blur, ...})` places an element by its centre. `pr(t, a, b)` gives
progress 0..1 between two times. `shot(id, t0, t1, fn)` registers a scene and only runs it inside its window.

**Camera.** Each scene builds a world div and moves a camera over it with `CAM(world, {x, y, s, ...}, t)`.
`x`/`y` is the world point at the centre of the frame and `s` is the zoom. `MB()` adds motion blur from
camera speed.

**Look.** Primary violet `#7c5cff`, light violet `#a58bff`, accent blue `#4ea4ff` (light `#b9dcff`).
Report negatives use red `#d2401c`. Fonts are Funnel Display (headlines), Funnel Sans (UI text),
Martian Mono (labels) and Mona Sans. They live in `fonts/` (SIL Open Font License).

**Sound.** Every cue in `soundtrack.py` is placed with the same `S()`/`E()`/`P()` helpers, so it moves with
the narration. Music sits under the voice and ducks automatically. The mix is normalised to -16 LUFS / -1.5 dBTP.

## Partial re-renders

The two halves (`out/ga.mp4` for 0–96 s, `out/gb.mp4` for 96 s–end) are encoded in 20-second chunks that
each start on a keyframe. If a change only touches part of the film, render just that span on chunk
boundaries (0, 20, 40, 60, 80 in the first half, 96, 116, 136 ... in the second) and splice with
`ffmpeg -f concat -c copy`. Cut the untouched files with `-frames:v` (not `-t`), so the frame count stays exact
and the sound stays in sync. Any change to narration timing needs a full render.

## Notes

- Company names, people and figures in the film are illustrative.
- The narration in `out/vo/` is the AI stand-in voice; the release cut uses `audio/updated-vo-mix.flac` instead.
- `deliver/Wake-Film-Final.mp4` (the master) is git-ignored: it is over GitHub's 100 MB file limit. Share it outside the repo or rebuild it.
