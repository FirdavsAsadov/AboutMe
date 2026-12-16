---
name: animation-toolkit
description: Kod orqali chiroyli animatsiya, motion-dizayn, 3D sahna va video yaratish uchun 15 ta GitHub vositasi bo'yicha yo'riqnoma (anidoodle, papercraft, mg-styles-15, Blender MCP, HyperFrames, rembg, Real-ESRGAN, Remotion, GSAP, Manim, Motion Canvas, Three.js, anime.js, Lottie, Excalidraw). "Animatsiya qil", "motion design", "qo'lda chizilgandek", "qog'oz uslubi", "3D sahna", "fonni olib tashla", "videoni tiniq qil", "reels uchun intro" kabi so'rovlarda ishlat.
---

# animation-toolkit — "hech kim AI demaydigan" animatsiyalar

Maqsad: AI'ga xos "plastik" ko'rinish o'rniga **qo'lda yasalgandek** natija. Avval uslubni tanla,
keyin vositani, keyin kod yoz va **render qilib, kadrlarini `watch` skill bilan tekshir**.

## Qaysi vositani qachon tanlash

| # | Vosita | Repo | Nima uchun | Qachon |
|---|---|---|---|---|
| 01 | **anidoodle** | `alexgreensh/anidoodle` | O'zi chiziladigan rasm, loop animatsiyalar, o'nlab uslub (marker, komiks…) | "Qo'lda chizilgandek" illyustratsiya/intro |
| 02 | **papercraft** | `xikhar/papercraft` | Kitobdagidek ochiladigan pop-up qog'oz sahnalar (o'yin, sahifa, animatsiya) | Iliq, "hand-made" sahna, sarlavha kadrlari |
| 03 | **mg-styles-15** | `Vincentwei1021/mg-styles-15` | 15 xil motion-grafika uslubi, har biri bitta promptdan + manba kodi | Uslub tanlashda katalog va prompt namunasi sifatida |
| 04 | **Blender MCP** | `ahujasid/mcp-for-blender` | Claude Blender'ni boshqaradi — haqiqiy 3D sahna | 3D obyekt/sahna, mahsulot render |
| 05 | **HyperFrames** | `heygen-com/hyperframes` | HTML yozib MP4 render qilish; footage montaji, "shu videoni qayta qil" | Reels/shorts montaj, kinetik tipografiya |
| 06 | **rembg** | `danielgatis/rembg` | Bir buyruqda fonni olib tashlash | Personaj/mahsulotni ajratish |
| 07 | **Real-ESRGAN** | `xinntao/Real-ESRGAN` | Xira rasm/videoni tiniqlashtirish (upscale) | Eski/past sifatli footage |
| 08 | **Remotion** | `remotion-dev/remotion` | React bilan video | Shablonli, ma'lumotga asoslangan videolar |
| 09 | **GSAP** | `greensock/GSAP` | Veb-animatsiya timeline | Sayt animatsiyalari (masalan shu portfolio) |
| 10 | **Manim** | `ManimCommunity/manim` | Matematik/tushuntiruvchi animatsiya | Ta'limiy, diagramma, formula |
| 11 | **Motion Canvas** | `motion-canvas/motion-canvas` | TypeScript bilan izohli vektor animatsiya | Texnik tushuntirish videolari |
| 12 | **Three.js** | `mrdoob/three.js` | Brauzerda 3D | Interaktiv 3D fon, sahna |
| 13 | **anime.js** | `juliangarnier/anime` | Yengil JS animatsiya | Kichik UI animatsiyalar |
| 14 | **Lottie** | `airbnb/lottie-web` | JSON vektor animatsiya | Ikonka/stiker animatsiyalari, app/sayt |
| 15 | **Excalidraw** | `excalidraw/excalidraw` | Qo'lda chizilgan uslubdagi diagramma | Sxema, "whiteboard" kadrlar |

> Repolarni ishlatishdan oldin README'sini o'qi (`gh api repos/<owner>/<repo>/readme` yoki klon) —
> o'rnatish buyruqlari versiyaga qarab o'zgaradi. Litsenziyasini tekshir.

## Ish tartibi

1. **Brif**: format (9:16 reels / 16:9 / kvadrat), davomiylik, uslub, matn, ovoz bor-yo'qligi.
   Agar `references/stil.skill.md` (ai-video-editor) mavjud bo'lsa — rang, shrift, tempni o'shandan ol.
2. **Uslub tanlash**: jadvaldan 1 ta asosiy + kerak bo'lsa 1 ta yordamchi (masalan papercraft sahna +
   rembg bilan ajratilgan personaj).
3. **Kod**: o'rnatish → minimal sahna → render (avval past sifatda, qisqa).
4. **Tekshirish**: render qilingan MP4'ni `watch` skill bilan (`--no-audio --every 1`) ko'r. Matn
   chegaradan chiqmaganini, tempni, rang kontrastini tekshir.
5. **Yakuniy render** 1080×1920 (reels) yoki so'ralgan o'lchamda, `export/` papkaga.

## "AI'ga o'xshamasin" qoidalari

- Ideal geometriya o'rniga kichik notekisliklar (jitter, qog'oz teksturasi, chiziq qalinligi o'zgarishi).
- 2–3 rangli cheklangan palitra; gradient va neon "glow"ni suiiste'mol qilma.
- Harakat — ease-in-out, 8–12 fps "stop-motion" effekti qo'lda yasalgan tuyg'u beradi.
- Har bir sahna bitta fikr; matn ≤ 6 so'z ekranda.
