---
name: ai-video-editor
description: Claude Code bilan to'liq video montaj — footage/references/export papkalari, referens videolardan shaxsiy montaj uslubini (stil.skill.md) chiqarish, so'ng xom kadrlardan avtomatik kesish, rang, so'zma-so'z subtitr va musiqa bilan tayyor reels yasash. "Montaj qil", "videoni kes", "subtitr qo'y", "mening stilimda", "reels yig'", "AI Video Editor" so'rovlarida ishlat.
---

# AI Video Editor — 4 qadam

Barcha skriptlar: `.claude/skills/ai-video-editor/scripts/`. Video natijalarni tekshirish uchun
`watch` skillidan foydalan.

## Qadam 1 — Papka

```bash
bash .claude/skills/ai-video-editor/scripts/setup.sh AI-Video-Editor
```

```
AI-Video-Editor/
├── footage/      # 1/3 — xom kadrlar (telefon videolari, ekran yozuvlari)
├── references/   # 2/3 — yoqqan uslubdagi videolar, rasmlar, dizaynlar + stil.skill.md
├── export/       # 3/3 — tayyor renderlar
└── music/        # fon musiqasi (litsenziyasi toza treklar)
```

Katta video fayllarni git'ga qo'shma — `AI-Video-Editor/` ni `.gitignore` ga yoz (repo ichida bo'lsa).

## Qadam 2 — Vositalar

`setup.sh` o'zi tekshiradi va o'rnatadi: ffmpeg, ffprobe, faster-whisper, yt-dlp, Node.js, rembg
(ixtiyoriy). Hammasi ✓ bo'lmaguncha davom etma; yetishmaganini foydalanuvchiga ayt.
Murakkab grafika kerak bo'lsa — `animation-toolkit` (HyperFrames, Remotion…).

## Qadam 3 — Uslubni skillga aylantirish (`references/stil.skill.md`)

Foydalanuvchi `references/` ga yoqqan videolarini tashlaydi. Har birini tahlil qil:

```bash
python3 .claude/skills/watch/scripts/watch.py AI-Video-Editor/references/<video> --every 1 --out <scratchpad>/ref_<n>
```

Keyin kadrlarni ko'rib, **mayda detallargacha** yoz:

- **Kesish tempi**: o'rtacha kadr uzunligi (s), jump-cut bormi, birinchi 1.5 s da nima bo'ladi (hook).
- **Rang**: asosiy 3–5 rang (HEX), kontrast/to'yinganlik, iliq/sovuq, LUT kayfiyati.
- **Shrift va subtitr**: shrift turi, o'lchami, joylashuvi (ekran balandligining necha %), bir qatorda nechta
  so'z, aktiv so'z rangi, katta harfmi, kontur/soya.
- **Grafika**: progress-bar, raqamlar, ikonkalar, personaj, kamera harakati (zoom-in, shake).
- **Ovoz**: musiqa janri, ovoz balandligi, SFX (whoosh, pop), pauzalar kesilganmi.
- **Struktura**: hook → va'da → qadamlar → sovg'a/CTA (masalan "01/07 — HOOK" kabi bo'limlar).

Natijani ikki faylga yoz:
1. `references/stil.skill.md` — yuqoridagi tahlil, odam o'qiydigan qoidalar (+ har bir qoida qaysi
   referensdan olingani).
2. `references/stil.json` — `montage.py` uchun raqamlar (sxema `montage.py` boshida yozilgan:
   `font`, `font_size`, `text_color`, `accent_color`, `words_per_line`, `subtitle_y`, `contrast`,
   `saturation`, `lut`, `silence_db`, `min_silence`, `music_volume`, `hint`, `glossary`).

**Foydalanuvchiga ko'rsat va tasdiqlat** — "tekshirdim" demaguncha saqlangan deb hisoblama.

## Qadam 4 — Avto-montaj

```bash
python3 .claude/skills/ai-video-editor/scripts/montage.py \
  --footage AI-Video-Editor/footage --out AI-Video-Editor/export/final.mp4 \
  --style AI-Video-Editor/references/stil.json --music AI-Video-Editor/music/<trek>.mp3 --lang uz
```

Skript: jimjitliklarni kesadi → kliplarni 1080×1920 30fps ga keltiradi → birlashtiradi → rang beradi →
so'zma-so'z karaoke subtitr (aktiv so'z accent rangda) → musiqa (gapirilganda avtomatik pasayadi) →
-14 LUFS (Instagram/YouTube normasi).

**Subtitr aniqligi (o'zbekcha uchun muhim):**
1. `--dump-words` bilan faqat `final.words.json` ni chiqar.
2. JSONni o'qib, xatolarni tuzat (brendlar, ismlar, o'zbek imlosi: o', g', sh, ch). Ishonchsiz bo'lsang
   foydalanuvchidan so'ra yoki ssenariy matni bilan solishtir.
3. `--words final.words.json` bilan qayta ishga tushir (boshqa flaglar bir xil bo'lsin).
Doimiy xatolarni `stil.json` dagi `glossary` ga, nomlarni `hint` ga qo'sh.

Flaglar: `--no-cut` (kesmaslik), `--no-subs`, `--size 1920x1080` (gorizontal), `--lang ru|en|auto`.

**Tekshirish**: `export/final.mp4` ni `watch.py --no-audio --every 3` bilan ko'r — subtitr yuz/matnni
yopmayaptimi, kesishlar so'z o'rtasida emasmi. Keyin foydalanuvchiga natija va davomiylikni ayt.

## Montajdan keyin

- Grafika qo'shish (raqamlar, progress-bar, personaj) — `animation-toolkit` (HyperFrames/Remotion).
- Publikatsiya va tahlil — `content-system`.
