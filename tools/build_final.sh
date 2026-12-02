#!/usr/bin/env bash
# Builds the release cut: the film's picture played 5% faster, with the updated voice-over mix.
#   audio/updated-vo-mix.flac  the mix with the updated (human) voice-over, at the film's original 1.0x timing
#   SPEED                      playback speed, default 1.05 (5% faster); picture and sound move together
# Output: deliver/Wake-Film-Final.mp4
set -euo pipefail
cd "$(dirname "$0")/.."
SPEED="${SPEED:-1.05}"
TOTAL=$(python3 -c "import json;print(json.load(open('out/vo/timing.json'))['total']/$SPEED)")
HALF=$(python3 -c "print(round($TOTAL/2/20)*20)")
# picture, two halves in parallel
SPEED=$SPEED python3 render.py --range 0 "$HALF" sa.mp4 & PA=$!
SPEED=$SPEED python3 render.py --range "$HALF" "$TOTAL" sb.mp4 & PB=$!
# sound: time-stretch with pitch kept, then loudness to -16 LUFS / -1.5 dBTP
if [ "$SPEED" = "1" ] || [ "$SPEED" = "1.0" ]; then FILT="anull"; else FILT="rubberband=tempo=$SPEED:pitch=1:channels=together:pitchq=quality"; fi
ffmpeg -v error -y -i audio/updated-vo-mix.flac -af "$FILT" -c:a pcm_f32le out/_stretched.wav
python3 - <<'PY'
import json, subprocess
m = subprocess.run(["ffmpeg","-hide_banner","-i","out/_stretched.wav","-af","loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json","-f","null","-"],capture_output=True,text=True).stderr
j = json.loads(m[m.rfind("{"):m.rfind("}")+1])
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","out/_stretched.wav","-af",
  f"loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true",
  "-ar","48000","-c:a","pcm_s16le","out/final-mix.wav"],check=True)
PY
wait $PA; wait $PB
printf "file 'sa.mp4'\nfile 'sb.mp4'\n" > out/final-parts.txt
ffmpeg -v error -y -f concat -safe 0 -i out/final-parts.txt -c copy out/final-silent.mp4
ffmpeg -v error -y -i out/final-silent.mp4 -i out/final-mix.wav -map 0:v -map 1:a -c:v copy -af apad -c:a aac -b:a 192k \
  -shortest -movflags +faststart deliver/Wake-Film-Final.mp4
echo "done: deliver/Wake-Film-Final.mp4"
