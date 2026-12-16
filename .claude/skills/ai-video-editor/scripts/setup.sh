#!/usr/bin/env bash
# AI Video Editor: papkalar tuzilmasi + vositalarni tekshirish/o'rnatish.
# Foydalanish: bash setup.sh [loyiha_papkasi]   (standart: ./AI-Video-Editor)
set -euo pipefail
ROOT="${1:-AI-Video-Editor}"
mkdir -p "$ROOT"/{footage,references,export,music}
echo "Papkalar: $ROOT/{footage,references,export,music}"

ok=0; total=6
check() { if eval "$2" >/dev/null 2>&1; then echo "  [✓] $1"; ok=$((ok+1)); else echo "  [ ] $1 — $3"; fi; }

pip install -q faster-whisper yt-dlp numpy 2>/dev/null || true
check "ffmpeg"          "command -v ffmpeg"                          "apt-get install -y ffmpeg / brew install ffmpeg"
check "ffprobe"         "command -v ffprobe"                         "ffmpeg bilan birga keladi"
check "faster-whisper"  "python3 -c 'import faster_whisper'"         "pip install faster-whisper"
check "yt-dlp"          "python3 -c 'import yt_dlp'"                 "pip install yt-dlp"
check "Node.js (Remotion/HyperFrames uchun)" "command -v node"       "https://nodejs.org"
check "rembg (ixtiyoriy)" "python3 -c 'import rembg'"                "pip install 'rembg[cpu]'"
echo "Tayyor: $ok/$total"
