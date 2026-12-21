#!/usr/bin/env bash
# Regenerate hero frame sequence from the source video (1344x768).
# Usage: bash scripts/frames.sh "/e/deom/final shot.mp4"
#  - public/frames/    landscape, full width, for desktop and landscape screens
#  - public/frames/p/  portrait cut for phones and tablets held upright: only the part a
#                      portrait screen shows (576x768 around the house, x=502), enlarged to
#                      720x960 with lanczos + light sharpening so it stays crisp on high-DPI phones
set -e
SRC="${1:-/e/deom/final shot.mp4}"
mkdir -p public/frames/p
rm -f public/frames/*.webp public/frames/p/*.webp
ffmpeg -v error -y -i "$SRC" -vf "scale=1344:-2" -c:v libwebp -quality 72 -compression_level 6 public/frames/frame_%04d.webp
ffmpeg -v error -y -i "$SRC" -vf "crop=576:768:502:0,scale=720:960:flags=lanczos,unsharp=5:5:0.5" -c:v libwebp -quality 74 -compression_level 6 public/frames/p/frame_%04d.webp
ls public/frames/*.webp | wc -l
