#!/usr/bin/env python3
"""Videoni "ko'rish": kadrlar (kontakt-varaq) + nutq transkripti.

Foydalanish:
  python3 watch.py <video.mp4 | URL> [--out DIR] [--every 4] [--lang auto|uz|ru|en] [--model small]

Natija (DIR ichida):
  sheet_01.jpg ...   — 4x2 kadrlar to'ri (har --every soniyada bitta kadr)
  transcript.txt     — vaqt belgilari bilan matn
  meta.json          — davomiylik, o'lcham, til
"""
import argparse, json, os, subprocess, sys, tempfile


def sh(cmd):
    return subprocess.run(cmd, check=True, capture_output=True, text=True).stdout


def fetch(src, out):
    if os.path.exists(src):
        return os.path.abspath(src)
    import yt_dlp  # pip install yt-dlp
    opts = {"outtmpl": os.path.join(out, "source.%(ext)s"),
            "format": "mp4/bestvideo[height<=720]+bestaudio/best", "quiet": True}
    with yt_dlp.YoutubeDL(opts) as y:
        info = y.extract_info(src, download=True)
        return y.prepare_filename(info)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("src")
    p.add_argument("--out", default=None)
    p.add_argument("--every", type=float, default=4.0, help="kadrlar orasidagi soniya")
    p.add_argument("--lang", default="auto")
    p.add_argument("--model", default="small", help="tiny|base|small|medium|large-v3")
    p.add_argument("--no-audio", action="store_true")
    a = p.parse_args()

    out = a.out or tempfile.mkdtemp(prefix="watch_")
    os.makedirs(out, exist_ok=True)
    video = fetch(a.src, out)

    probe = json.loads(sh(["ffprobe", "-v", "error", "-show_entries",
                           "format=duration:stream=codec_type,width,height",
                           "-of", "json", video]))
    dur = float(probe["format"]["duration"])
    vs = next(s for s in probe["streams"] if s["codec_type"] == "video")
    portrait = vs["height"] > vs["width"]
    tile, scale = ("4x2", "360:-1") if portrait else ("3x3", "480:-1")

    sh(["ffmpeg", "-v", "error", "-y", "-i", video, "-vf",
        f"fps=1/{a.every},scale={scale},tile={tile}", os.path.join(out, "sheet_%02d.jpg")])

    meta = {"video": video, "duration_s": round(dur, 1), "width": vs["width"],
            "height": vs["height"], "frame_every_s": a.every, "tile": tile}

    if not a.no_audio and any(s["codec_type"] == "audio" for s in probe["streams"]):
        import numpy as np
        # ffmpeg -> 16 kHz mono float32 (PyAV versiyasiga bog'liq emas)
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", video, "-ac", "1", "-ar", "16000",
                              "-f", "f32le", "-"], check=True, capture_output=True).stdout
        audio = np.frombuffer(raw, dtype=np.float32)
        from faster_whisper import WhisperModel  # pip install faster-whisper
        m = WhisperModel(a.model, device="cpu", compute_type="int8")
        segs, info = m.transcribe(audio, language=None if a.lang == "auto" else a.lang,
                                  vad_filter=True)
        with open(os.path.join(out, "transcript.txt"), "w") as f:
            for s in segs:
                f.write(f"[{int(s.start)//60:02d}:{s.start%60:05.2f}] {s.text.strip()}\n")
        meta["language"] = info.language

    json.dump(meta, open(os.path.join(out, "meta.json"), "w"), indent=2, ensure_ascii=False)
    print(json.dumps({**meta, "out": out,
                      "sheets": sorted(x for x in os.listdir(out) if x.startswith("sheet_"))},
                     indent=2, ensure_ascii=False))


if __name__ == "__main__":
    sys.exit(main())
