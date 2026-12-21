#!/usr/bin/env bash
# Regenerate hero frame sequence from the source video.
# Usage: bash scripts/frames.sh "/e/deom/final shot.mp4"
set -e
SRC="${1:-/e/deom/final shot.mp4}"
rm -f public/frames/*.webp public/frames/m/*.webp
ffmpeg -v error -y -i "$SRC" -vf "scale=1344:-2" -c:v libwebp -quality 72 -compression_level 6 public/frames/frame_%04d.webp
ffmpeg -v error -y -i "$SRC" -vf "scale=720:-2" -c:v libwebp -quality 68 -compression_level 6 public/frames/m/frame_%04d.webp
ls public/frames/*.webp | wc -l
