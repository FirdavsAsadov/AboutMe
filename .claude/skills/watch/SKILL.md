---
name: watch
description: Videoni "ko'rish" va "eshitish" — lokal fayl yoki YouTube/Instagram/TikTok havolasidan kadrlar to'ri (contact sheet) va vaqt belgili transkript chiqaradi, keyin mazmunini tahlil qiladi. Foydalanuvchi video yuborsa, "videoni ko'r", "nima deyapti", "transkript qil", "shu darsdan skill qil", "watch this video", "посмотри ролик" desa — shu skilldan foydalan.
---

# watch — Claude'ga ko'z va quloq

Claude video fayllarni to'g'ridan-to'g'ri ko'ra olmaydi. Bu skill videoni ikki qismga ajratadi:
**kadrlar** (rasm sifatida o'qiladi) va **nutq** (faster-whisper bilan matnga aylanadi).

## 1. O'rnatish (bir marta)

```bash
pip install -q faster-whisper yt-dlp numpy   # ffmpeg tizimda bo'lishi kerak
```

## 2. Ishga tushirish

```bash
python3 .claude/skills/watch/scripts/watch.py "<fayl yoki URL>" --out <scratchpad>/watch_<nom> --lang uz
```

| Flag | Ma'nosi |
|---|---|
| `--lang` | `uz`, `ru`, `en` yoki `auto`. **O'zbekcha uchun `uz` ni aniq bering** — `auto` uni ko'pincha `az` (ozarbayjon) deb aniqlaydi va matn buziladi. |
| `--every 4` | Har necha soniyada kadr olinadi. Qisqa reels uchun 2–4, uzun dars uchun 15–30. |
| `--model small` | `base` — tez, `small` — muvozanat, `medium`/`large-v3` — aniqroq, lekin sekin. |
| `--no-audio` | Faqat kadrlar. |

Natija: `sheet_01.jpg…` (vertikal video uchun 4×2, gorizontal uchun 3×3 kadr), `transcript.txt`, `meta.json`.

## 3. Ko'rish tartibi

1. `meta.json` ni o'qi (davomiylik, til).
2. Har bir `sheet_*.jpg` ni **Read** bilan och — kadrlar chapdan o'ngga, yuqoridan pastga vaqt bo'yicha.
3. `transcript.txt` ni o'qi. Whisper xatolarini (ayniqsa o'zbek/rus atamalari, brend nomlari) ekrandagi
   subtitrlar bilan solishtirib tuzat — ekran matni odatda to'g'riroq.
4. Bir nechta video bo'lsa — parallel ishga tushir (`&` va `wait`).

## 4. Natijani nima qilish

Foydalanuvchi so'raganiga qarab:
- **Xulosa** — 5–10 band, asosiy fikrlar, vaqt belgilari bilan.
- **Skillga aylantirish** — videodagi usul/sxemani `.claude/skills/<nom>/SKILL.md` qilib yoz
  (masalan "2 soatlik sotuv treningi" → sotuv xatlari skill). Videodagi so'zlarni emas, **usulni** ko'chir.
- **Kontent tahlili** — `content-system` skilldagi "Razbor" formatida (hook, struktura, kadrlar).
- **Montaj uslubi** — `ai-video-editor` skilldagi stil tahliliga uzat.

## Cheklovlar

- Yopiq (login talab qiladigan) Instagram/YouTube videolarni yt-dlp yuklay olmasligi mumkin — unda
  foydalanuvchidan faylni o'zini yuklashni so'ra.
- Faqat foydalanuvchi ko'rish huquqiga ega bo'lgan kontentni yukla; mualliflik huquqini hurmat qil —
  tahlil va o'rganish uchun, qayta joylash uchun emas.
