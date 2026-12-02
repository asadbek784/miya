# TEYNEX Artifact Vault

> 📂 **Birinchi ochganlar uchun: [`START-HERE.md`](START-HERE.md) ga qarang** — qaysi papkada nima bor, videolarni qanday ochish, kodni qanday ishga tushirish.

TEYNEX Motion Studio uchun tekshirilgan ochiq manbali motion/3D/shader/video resurslar bazasi.
Maqsad: har safar animatsiyani noldan yozish shart bo'lmasin — agent tayyor, tekshirilgan
komponentlar, sahnalar, transitionlar, 3D resurslar va motion presetlardan foydalansin.

- **Yaratilgan sana:** 2026-12-02
- **Asosiy loyiha:** `D:\TEYNEX\MotionStudio\App` (ushbu vault'dan MUSTAQIL — integratsiya faqat tasdiqdan keyin)
- **Manbalar:** `D:\TEYNEX\MotionStudio\ArtifactVault\_sources\` (shallow clone, D: diskda)

## Tuzilma

```text
ArtifactVault/
├── README.md            ← ushbu fayl (qoidalar + ish tartibi)
├── INDEX.md             ← to'liq katalog (har bir resurs uchun 9 maydon)
├── SOURCES.md           ← barcha manbalar + A–E yo'nalishlari bo'yicha research
├── LICENSE_REPORT.md    ← litsenziya tahlili (permissive / copyleft / noma'lum)
├── Motion-Components/   ← Typography, Transitions, Product-Reveal, Logo-Animation, UI-Motion
├── 3D-Assets/           ← GLB, Materials, Lighting, Camera-Presets
├── Visual-Effects/      ← Shaders, Particles, Distortion, Liquid
├── Remotion-Templates/  ← tayyor Remotion sahnalari
├── GSAP-Presets/        ← GSAP effektlari va UI motion
├── Lottie-SVG/          ← Lottie va SVG animatsiyalar
├── Audio-Resources/     ← ovoz effektlari / musiqa manbalari
├── Fonts/               ← ochiq shriftlar (OFL)
├── Color-Presets/       ← LUT va rang presetlari
├── Agent-Skills/        ← agent uchun MCP / SKILL fayllar
├── Benchmarks/          ← namunaviy loyihalar, benchmark materiallari
├── Demos/               ← 8 ta demo (keyingi bosqich, alohida Remotion loyihasi)
└── _sources/            ← yuklab olingan repository nusxalari (clone)
```

## Holat belgilari (status)

| Holat | Ma'nosi |
|---|---|
| **VERIFIED** | Muhitda amalda ishga tushirilgan / sinovdan o'tgan (masalan, App'da render muvaffaqiyatli chiqqan kutubxonalar) |
| **REVIEWED** | README, package.json va litsenziya to'liq o'qildi + `_sources` ga clone qilindi, lekin ishga tushirilmadi |
| **UNVERIFIED** | Faqat GitHub API metadata tekshirildi (litsenziya, yulduz, faollik, obyekt soni) — kod o'qilmagan |
| **REJECTED** | Litsenziya, xavfsizlik yoki moslik sababli rad etildi — integratsiya qilinmaydi |

## Ish tartibi

1. **Audit** → 5 ta asosiy repository o'qildi va clone qilindi.
2. **Research** → A–E yo'nalishlarida qo'shimcha resurslar GitHub API orqali tekshirildi.
3. **Vault** → ushbu katalog yaratildi (`INDEX.md` barcha maydonlar bilan).
4. **Demo** → eng yaxshi resurslardan 8 ta demo (1080×1920, 30 FPS, FFmpeg export).
5. **Tasdiq** → natijalar ko'rsatiladi, foydalanuvchi tasdiqlaydi.
6. **Integratsiya** → faqat tasdiqdan keyin `App\` ga, backup va o'zgarishlar ro'yxati bilan.

## Xavfsizlik va litsenziya qoidalari (qat'iy)

- MIT / Apache-2.0 / BSD / Zlib / ISC / OFL — alohida qayd etiladi, integratsiya mumkin.
- GPL va boshqa copyleft — RO'YXATGA olinadi, avtomatik integratsiya qilinmaydi.
- Litsenziyasi **noma'lum** resurs katalogga kirmaydi / integratsiya qilinmaydi.
- API kalitlari, token, maxfiy ma'lumot repository'ga yozilmaydi.
- Noma'lum install script ishga tushirilmaydi (faqat `git clone` + o'qish).
- Mavjud fayllar o'chirilmaydi va ustidan yozilmaydi.
- Bir xil kutubxona takroran yuklanmaydi.
- Katta fayllar D: diskda saqlanadi.

## Integratsiya qoidasi (asosiy ilova himoyasi)

`D:\TEYNEX\MotionStudio\App` ga o'zgartirish **faqat foydalanuvchi tasdiqidan keyin**:

- `package.json` va dependency'lar sababsiz o'zgartirilmaydi.
- Yangi kutubxonalar birdaniga ulanmaydi — avval vault'da sinov.
- Integratsiyadan oldin backup + o'zgarishlar ro'yxati tayyorlanadi.
- MCP / provider / model / skill / konfiguratsiya fayllarga tegilmaydi.

## Tez boshlash (agent uchun)

```text
1. INDEX.md o'qiladi → kerakli komponent topiladi (status = REVIEWED/VERIFIED)
2. _sources/<repo> ichidan kerakli .tsx fayl nusxa olinadi
3. App\src\remotion\components\ ga ko'chiriladi (TASDIQDAN KEYIN)
4. Zod schema va props App'dagi zod@4.6.7 ga moslanadi
5. Avval bitta frame render → keyin to'liq render (Angeluz qoidasi)
```
