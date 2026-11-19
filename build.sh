#!/usr/bin/env bash
# Full rebuild of the film:  ./build.sh           (reuses the narration already in out/vo)
#                            ./build.sh --voice   (re-voices script.py with the AI stand-in first; needs models/)
#                            ./build.sh --human   (uses your recorded takes in vo_in/<line id>.* instead)
set -euo pipefail
cd "$(dirname "$0")"
case "${1:-}" in --voice) python3 narrate.py ;; --human) python3 narrate.py --human ;; esac
python3 tools/captions.py
T=$(python3 -c "import json;print(json.load(open('out/vo/timing.json'))['total'])")
python3 render.py --range 0 96 ga.mp4 &                # two halves in parallel
python3 render.py --range 96 "$T" gb.mp4 &
python3 soundtrack.py > /dev/null
wait
printf "file 'ga.mp4'\nfile 'gb.mp4'\n" > out/fin-parts.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i out/fin-parts.txt -c copy out/film-silent.mp4
ffmpeg -y -loglevel error -i out/film-silent.mp4 -i out/film-mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k \
  -shortest -movflags +faststart deliver/Wake-Film-Final.mp4
echo "done: deliver/Wake-Film-Final.mp4"
