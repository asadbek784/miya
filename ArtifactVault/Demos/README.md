# Demos — 9 ta namoyish videosi

## Holat: TUGALLANDI (2026-12-02) — 9/9 render + finalize + FFprobe tasdiq

Barcha 9 video `Demos\output\` ga qayta kodlangan (libx264 CRF16, yuv420p, faststart), 9 ta preview `Demos\preview\` da, `manifest.json` yaratilgan. FFprobe: **1080×1920, 30 fps, 90 frame** — barcha 9 tasdiqlandi.

Loyiha: `Benchmarks\demo-project\` (alohida Remotion loyihasi).
- remotion@4.0.548 (App bilan bir xil), react@19, 1080×1920, 30 FPS, 90 frame (3s har biri)
- Render: `Benchmarks\demo-project\render_all.log`
- Kod: `Benchmarks\demo-project\src\demos\Demos.tsx` (9 komponent)

## Ro'yxat
| # | Demo | ID | Manba ilhami | Holat |
|---|---|---|---|---|
| 1 | Premium Product Reveal | demo01-productreveal | opus reveal uslubi (CSS 3D turntable) | ✅ render (419 KB) |
| 2 | Cinematic Logo Reveal | demo02-logoreveal | RVE logo uslubi (light sweep) | ✅ render (158 KB) |
| 3 | Animated Typography | demo03-kinetictype | onda Entrance + RVE text | ✅ render (168 KB) |
| 4 | Liquid Transition | demo04-liquidtransition | remotion-scenes Liquid + onda morph (SVG blob) | ✅ render (231 KB) — BEFORE/AFTER ustma-ustligi tuzatildi, qayta render |
| 5 | 3D Smartphone Showcase | demo05-smartphoneshowcase | B/C (CSS 3D perspectiva) | ✅ render (397 KB) |
| 6 | SaaS Dashboard Promo | demo06-saaspromo | onda Interface + RVE charts | ✅ render (102 KB) |
| 7 | Particle Logo Animation | demo07-particlelogo | RVE particle + remotion-scenes Particle | ✅ render (206 KB) |
| 8 | Premium Tech Advertisement | demo08-premiumtechad | aralash (opus + onda + scenes) | ✅ render (212 KB) |
| 9 | App Promo (UI walkthrough) | demo09-apppromo | onda Interface: phone UI, rows stagger, cursor tap + ripple, notification drop, live equalizer | ✅ render (477 KB, preview 257 KB) |

**Muhim:** demo kodlari mustaqil tarzda yozilgan (`Benchmarks/demo-project/src/demos/Demos.tsx`), RVE/onda/scenes kutubxonalarining **haqiqiy kodi ishlatilmadi** — faqat uslub ilhomi. Shuning uchun kutubxonalar hali **REVIEWED** holatida qoladi; faqat demo kodining o'zi render bo'yicha VERIFIED. RVE'dan kod ko'chirilmadi (LICENSE fayli yo'q).

## Finalizatsiya — BAJARILDI
```powershell
powershell -ExecutionPolicy Bypass -File D:\TEYNEX\MotionStudio\ArtifactVault\Demos\finalize.ps1
```
- Har bir MP4 → FFmpeg qayta kodlash (libx264 CRF16, yuv420p, faststart) → `Demos\output\`
- Har bir demo → 1.5s preview PNG → `Demos\preview\`
- `Demos\manifest.json` — o'lcham/fps/hajm jadvali
- stderr → `Demos\ffmpeg_err.log` (deadlock oldini olish)

## Chiqish
`Demos\output\<demo-name>.mp4` + `Demos\preview\<demo-name>.png` (9/9)

## Sifat nazorati (2026-12-02)
Barcha 9 preview ko'z bilan tekshirildi. Bitta nuqson aniqlandi va tuzatildi:
**demo04** — 1.5s preview'da "BEFORE"/"AFTER" matnlari markazda ustma-ust tushgan
(ikkalasi ham AbsoluteFill center'da edi). Tuzatish: BEFORE `opacity*(1-p)` +
`translateY(-160p)`, AFTER `translateY(160(1-p))` → endi matnlar chiqish vaq'tida
alohida joylashadi. Qayta render + finalize → 231 KB, preview 80 KB.

## Keyingi qadam — BAJARILDI: App integratsiyasi (2026-12-02, foydalanuvchi tasdiqladi)

Demo kodlari asosiy App'ga ko'chirildi:
- `App\src\remotion\components\Demos.tsx` — 9 komponent (nusxa)
- `App\src\remotion\Root.tsx` — demo01–demo09 Composition'lari qo'shildi (mavjudlari o'zgarmadi)
- Tekshiruv: `tsc --noEmit` = 0 xato; still render (demo01 frame 45, demo09 frame 70) = muvaffaqiyatli
- **package.json o'zgarmadi** (yangi dependency kiritilmadi)
- Render: `npm run studio` → demo01-productreveal ... demo09-apppromo
