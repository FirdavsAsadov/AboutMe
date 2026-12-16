---
name: content-system
description: Instagram/YouTube/TikTok uchun "kontent-tizim" — nishadagi videolarni yig'ish, muallifning odatiy ko'rishlaridan ×3 ko'p yig'ganlarini (outlier) tanlash, ularni hook/struktura/kadr bo'yicha tahlil qilish, foydalanuvchi so'zlari bilan yangi ssenariy yozish, ovoz/animatsiya/subtitr bilan videoga aylantirish, kontent-reja va natijalardan qoidalar chiqarish. "Kontent g'oya", "ssenariy yoz", "reels rejasi", "nisha tahlili", "nega bu video ketdi", "setup" kabi so'rovlarda ishlat.
---

# Kontent-tizim ("tungi smena")

Holat fayllari loyiha ichida: `content/` (yo'q bo'lsa yarat, katta medialarni git'ga qo'shma).

```
content/
├── profile.md        # muallif: nisha, auditoriya, til, ohang, taqiqlar, CTA so'zlari
├── sources.csv       # author,url,views,date  — yig'ilgan videolar
├── hits/<id>/        # tanlangan videolar tahlili (razbor.md + watch natijalari)
├── hits_db.md        # barcha razborlardan chiqqan hook/struktura namunalar bazasi
├── scripts/<sana>-<mavzu>.md
├── calendar.md       # hafta rejasi: g'oya → ssenariy → montaj → chiqdi
└── rules.md          # "qoidalar": nima ishladi, nima ishlamadi (o'z-o'zini o'qitish)
```

## 0. Profil (birinchi marta)

`content/profile.md` yo'q bo'lsa foydalanuvchidan so'rab to'ldir: nisha, platforma, til (standart —
**o'zbekcha**, kerak bo'lsa rus/ingliz versiya), auditoriya, ohang (do'stona/ekspert), 3–5 ta yozish
namunasi (uning o'z postlari) — ssenariylar **uning so'zlari** bilan chiqishi uchun.

## 1. Yig'ish

Avtomatik skreyping qilma (platforma qoidalari). Manbalar:
- foydalanuvchi bergan havolalar / eksport (Instagram Insights, YouTube Studio CSV);
- ommaviy YouTube kanallar uchun `yt-dlp --flat-playlist -J <kanal_url>` (ko'rishlar soni bilan);
- foydalanuvchi qo'lda to'ldirgan jadval.
Hammasini `content/sources.csv` ga `author,url,views,date` ko'rinishida yoz.

## 2. Saralash — outlierlar

```bash
python3 .claude/skills/content-system/scripts/outliers.py content/sources.csv --threshold 3
```
Har bir muallifning **mediana** ko'rishiga nisbatan ≥×3 bo'lgan videolar qoladi (kanal kattaligi emas,
**g'oya** ishlagani muhim). Natija: nisbat bo'yicha saralangan ro'yxat.

## 3. Razbor (tahlil)

Har bir tanlangan video uchun `watch` skill (`--every 1`, tilini ko'rsat), so'ng `hits/<id>/razbor.md`:

```markdown
# <muallif> — ×<nisbat> (<ko'rishlar>)
- **Hook (0–3 s)**: so'zma-so'z + ekranda nima bor + nega to'xtatadi
- **Va'da**: tomoshabin nima oladi
- **Struktura**: bloklar va vaqtlari (masalan 01/07 hook → 02 va'da → 03–06 qadamlar → 07 sovg'a/CTA)
- **Vizual**: kadr uzunligi, matn, grafika, personaj
- **CTA**: "kommentga X yozing" va h.k.
- **Qayta ishlatsa bo'ladigan formula**: 1 jumlada
```
Formulani `hits_db.md` ga qo'sh. Boshqa muallif matnini **ko'chirma** — faqat formulani ol.

## 4. Ssenariy — foydalanuvchi so'zlari bilan

`scripts/<sana>-<mavzu>.md`: mavzu foydalanuvchidan (yoki 3 ta taklif ber, u tanlaydi).
`profile.md` dagi ohang + `hits_db.md` dagi mos formula + `rules.md` qoidalari asosida:

```markdown
**HOOK** (≤ 2 jumla, 0–3 s)
**STRUKTURA**: bloklar ro'yxati, har biriga ekran matni (≤ 6 so'z) va vizual g'oya
**MATN**: o'qiladigan to'liq matn (30–60 s ≈ 80–150 so'z)
**PRIZIV/CTA**
**Qaysi hitga tayandi**: hits/<id>
```

## 5. Ishlab chiqarish

- **Ovoz**: foydalanuvchi o'zi yozadi (eng yaxshisi) yoki ElevenLabs MCP (`creative_generate_speech`)
  — faqat **uning o'z ovoz klonidan** (`creative_list_voices` dan voice_id), kreditlar sarflanadi,
  oldin ayt.
- **Animatsiya**: `animation-toolkit` (HyperFrames/Remotion/papercraft…).
- **Montaj + so'zma-so'z subtitr**: `ai-video-editor` (`montage.py`).

## 6. Publikatsiya

Avtomatik joylash uchun platforma API'si va foydalanuvchi ruxsati kerak — **joylashdan oldin har safar
tasdiq so'ra**. Standart holatda: `export/` dagi fayl + caption + heshteglar + `calendar.md` dagi
sana/vaqt tayyorlanadi, foydalanuvchi "joyla" deydi.

## 7. Zamer va qoidalar (o'z-o'zini o'qitish)

Chiqqandan 24–72 soat o'tib foydalanuvchidan statistikani ol (ko'rish, saqlash, ulashish, ushlab
qolish). Odatiy natijadan ×2 yuqori yoki past bo'lsa — videoni `watch` bilan qayta ko'rib, **nega**
ekanini `rules.md` ga sana bilan bitta qoida qilib yoz ("Hook'da raqam bo'lsa ushlab qolish +30%").
Keyingi ssenariylar shu qoidalarni hisobga oladi.

## Bir buyruqli rejim

Foydalanuvchi "tungi smena" / "bugungi video" desa: 1→7 qadamlarni ketma-ket bajar, har qadamdan keyin
qisqa holat ber (✓ ko'rib chiqildi N ta, ✓ tanlandi, ✓ razbor, ✓ ssenariy, ◻ ovoz…), mavzu va
publikatsiya uchun foydalanuvchi tasdig'ini kut.
