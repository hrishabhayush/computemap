#!/bin/sh
# contact sheet: one frame every 3 s, 6 columns, 640 px cells, time burned in by position (row-major from t=1.5 s)
cd "$(dirname "$0")/.." && ffmpeg -v error -y -ss 1.5 -i checker/checker.mp4 -vf "fps=1/3,scale=640:360,tile=6x4:padding=6:color=0x222222" -frames:v 1 -q:v 3 checker/sheet.jpg
