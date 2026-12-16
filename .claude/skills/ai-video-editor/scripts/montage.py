#!/usr/bin/env python3
"""Avto-montaj: footage -> jimjitliklarni kesish -> birlashtirish -> rang -> so'zma-so'z subtitr -> musiqa.

Foydalanish:
  python3 montage.py --footage AI-Video-Editor/footage --out AI-Video-Editor/export/final.mp4 \
      [--music AI-Video-Editor/music/track.mp3] [--lang uz] [--size 1080x1920] \
      [--style AI-Video-Editor/references/stil.json] [--no-cut] [--no-subs]

stil.json (ixtiyoriy, stil.skill.md dan olinadi):
  {"font": "Montserrat", "font_size": 78, "text_color": "#FFFFFF", "accent_color": "#FF6B35",
   "outline": 4, "words_per_line": 3, "subtitle_y": 0.72,
   "contrast": 1.08, "saturation": 1.15, "brightness": 0.0, "lut": null,
   "silence_db": -35, "min_silence": 0.45, "music_volume": 0.18,
   "hint": "Claude, Instagram, reels", "glossary": {"Clot": "Claude", "Klod": "Claude"}}
"""
import argparse, json, os, re, subprocess, tempfile

DEF = {"font": "DejaVu Sans", "font_size": 78, "text_color": "#FFFFFF", "accent_color": "#FFD23F",
       "outline": 4, "words_per_line": 3, "subtitle_y": 0.72, "contrast": 1.05, "saturation": 1.1,
       "brightness": 0.0, "lut": None, "silence_db": -35, "min_silence": 0.45, "music_volume": 0.18,
       "hint": "Claude, Claude Code, Instagram, YouTube, reels", "glossary": {"Clot": "Claude", "Klod": "Claude"}}
VIDEO_EXT = (".mp4", ".mov", ".mkv", ".m4v", ".webm")


def run(cmd, **kw):
    return subprocess.run(cmd, check=True, capture_output=True, text=True, **kw)


def duration(f):
    return float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                      "-of", "csv=p=0", f]).stdout)


def speech_segments(f, db, min_sil):
    """silencedetect natijasidan gapirilgan bo'laklarni qaytaradi."""
    err = subprocess.run(["ffmpeg", "-i", f, "-af", f"silencedetect=n={db}dB:d={min_sil}",
                          "-f", "null", "-"], capture_output=True, text=True).stderr
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", err)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)]
    total, segs, cur = duration(f), [], 0.0
    for s, e in zip(starts, ends + [total] * (len(starts) - len(ends))):
        if s - cur > 0.25:
            segs.append((max(0, cur - 0.08), s + 0.08))
        cur = e
    if total - cur > 0.25:
        segs.append((max(0, cur - 0.08), total))
    return segs or [(0, total)]


def ass_color(hex_):
    h = hex_.lstrip("#")
    return f"&H00{h[4:6]}{h[2:4]}{h[0:2]}".upper()


def ts(t):
    return f"{int(t // 3600)}:{int(t % 3600 // 60):02d}:{t % 60:05.2f}"


def write_ass(words, path, st, W, H):
    y = int(H * (1 - st["subtitle_y"]))
    head = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: W,{st['font']},{st['font_size']},{ass_color(st['text_color'])},{ass_color(st['accent_color'])},&H00000000,&H64000000,1,0,0,0,100,100,0,0,1,{st['outline']},2,2,60,60,{y},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    lines, n = [], st["words_per_line"]
    for i in range(0, len(words), n):
        grp = words[i:i + n]
        for j, w in enumerate(grp):  # aktiv so'z accent rangda
            end = grp[j + 1]["start"] if j + 1 < len(grp) else w["end"]
            txt = " ".join(
                (f"{{\\c{ass_color(st['accent_color'])}}}{x['word']}{{\\c{ass_color(st['text_color'])}}}"
                 if k == j else x["word"]) for k, x in enumerate(grp))
            lines.append(f"Dialogue: 0,{ts(w['start'])},{ts(end)},W,,0,0,0,,{txt.upper()}")
    open(path, "w").write(head + "\n".join(lines) + "\n")


def transcribe_words(f, lang, hint=None, glossary=None):
    import numpy as np
    from faster_whisper import WhisperModel
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                         check=True, capture_output=True).stdout
    m = WhisperModel("small", device="cpu", compute_type="int8")
    segs, _ = m.transcribe(np.frombuffer(raw, np.float32), language=lang, word_timestamps=True, vad_filter=True,
                           initial_prompt=hint)
    glossary = {k.lower(): v for k, v in (glossary or {}).items()}

    def fix(t):  # brend/ism xatolarini tuzatish, tinish belgilarini saqlab
        m = re.match(r"^(\W*)(.*?)(\W*)$", t)
        return m.group(1) + glossary.get(m.group(2).lower(), m.group(2)) + m.group(3)
    return [{"word": fix(w.word.strip()), "start": w.start, "end": w.end}
            for s in segs for w in s.words if w.word.strip()]


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--footage", required=True)
    p.add_argument("--out", required=True)
    p.add_argument("--music")
    p.add_argument("--style")
    p.add_argument("--lang", default="uz")
    p.add_argument("--size", default="1080x1920")
    p.add_argument("--no-cut", action="store_true")
    p.add_argument("--no-subs", action="store_true")
    p.add_argument("--words", help="tahrirlangan words.json (so'zlarni qo'lda tuzatish uchun)")
    p.add_argument("--dump-words", action="store_true", help="faqat words.json yozib to'xtash")
    a = p.parse_args()

    st = {**DEF, **(json.load(open(a.style)) if a.style else {})}
    W, H = map(int, a.size.split("x"))
    clips = sorted(os.path.join(a.footage, x) for x in os.listdir(a.footage) if x.lower().endswith(VIDEO_EXT))
    if not clips:
        raise SystemExit(f"{a.footage} ichida video yo'q")
    tmp = tempfile.mkdtemp(prefix="montage_")
    norm = f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps=30,setsar=1"

    # 1) kesish + bir xil formatga keltirish
    parts = []
    for ci, c in enumerate(clips):
        segs = [(0, duration(c))] if a.no_cut else speech_segments(c, st["silence_db"], st["min_silence"])
        for si, (s, e) in enumerate(segs):
            o = os.path.join(tmp, f"p{ci:03d}_{si:03d}.mp4")
            run(["ffmpeg", "-v", "error", "-y", "-ss", f"{s:.3f}", "-to", f"{e:.3f}", "-i", c, "-vf", norm,
                 "-af", "aresample=48000", "-ac", "2", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
                 "-c:a", "aac", "-b:a", "192k", o])
            parts.append(o)
        print(f"[kesish] {os.path.basename(c)}: {len(segs)} bo'lak")

    # 2) birlashtirish
    lst = os.path.join(tmp, "list.txt")
    open(lst, "w").write("".join(f"file '{x}'\n" for x in parts))
    joined = os.path.join(tmp, "joined.mp4")
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", joined])

    # 3) rang + subtitr
    vf = [f"eq=contrast={st['contrast']}:saturation={st['saturation']}:brightness={st['brightness']}"]
    if st.get("lut"):
        vf.append(f"lut3d='{st['lut']}'")
    if not a.no_subs:
        if a.words:
            words = json.load(open(a.words))
        else:
            words = transcribe_words(joined, None if a.lang == "auto" else a.lang, st["hint"], st["glossary"])
        if a.dump_words:
            wp = os.path.splitext(a.out)[0] + ".words.json"
            json.dump(words, open(wp, "w"), ensure_ascii=False, indent=1)
            print(f"[words] {wp} — tahrirlab, --words bilan qayta ishga tushiring "
                  f"(--words ishlatilsa kesish natijasi bir xil bo'lishi uchun boshqa flaglarni o'zgartirmang)")
            return
        ass = os.path.join(tmp, "subs.ass")
        write_ass(words, ass, st, W, H)
        vf.append(f"ass='{ass}'")
        print(f"[subtitr] {len(words)} so'z")

    # 4) musiqa (ovoz chiqqanda avtomatik pasayadi — sidechain ducking)
    cmd = ["ffmpeg", "-v", "error", "-y", "-i", joined]
    if a.music:
        cmd += ["-stream_loop", "-1", "-i", a.music, "-filter_complex",
                f"[0:v]{','.join(vf)}[v];[1:a]volume={st['music_volume']}[m];"
                f"[m][0:a]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400[md];"
                f"[0:a][md]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1[a]",
                "-map", "[v]", "-map", "[a]"]
    else:
        cmd += ["-vf", ",".join(vf), "-af", "loudnorm=I=-14:TP=-1"]
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    run(cmd + ["-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p",
               "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", a.out])
    print(f"[tayyor] {a.out} ({duration(a.out):.1f}s)")


if __name__ == "__main__":
    main()
