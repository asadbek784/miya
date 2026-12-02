# SOURCES — barcha manbalar va research jurnali

Tekshiruv sanasi: **2026-12-02**
Usul: GitHub REST API (`api.github.com/repos/...`) + README to'liq o'qildi + `_sources` ga shallow clone.
Eslatma: `websearch` tool'i bu sessiyada ishlamadi (HTTP 402) — research GitHub API orqali to'g'ridan-to'g'ri olib borildi.

---

## 1. Berilgan 5 ta asosiy repository (audit)

| # | Repository | ★ | Fork | Litsenziya | Oxirgi push | Yaratilgan | Clone | Holat |
|---|---|---|---|---|---|---|---|---|
| 1 | GovinduSasanka/opus-motion-library | 47 | 8 | MIT | 2026-11-19 | 2026-10-21 | ✅ 86.6 MB | REVIEWED |
| 2 | degueba/onda | 33 | 3 | MIT | 2026-08-07 | 2026-05-22 | ✅ 6.5 MB | REVIEWED |
| 3 | reactvideoeditor/remotion-templates | 310 | 42 | MIT (faqat README) | 2026-04-21 | 2024-12-02 | ✅ 0.2 MB | REVIEWED |
| 4 | ssuuppeerrmmaann/remotion-graphic-templates (fork) | 4 | 0 | MIT | 2026-02-05 | 2026-07-08 | ⏭ clone o'rniga parent | REVIEWED |
| 4a | **lifeprompt-team/remotion-scenes** (parent, asosiy manba) | 73 | 6 | MIT | 2026-02-05 | 2026-02-04 | ✅ 1.5 MB | REVIEWED |
| 5 | jaydickinson/free-gsap-effects | 9 | 2 | MIT | 2026-11-29 | 2026-07-05 | ✅ 21.3 MB | REVIEWED |

**Takroriy yuklash oldini olish:** #4 fork'i #4a bilan bir xil (push sana bir xil) → faqat parent clone qilindi.

## 2. Qo'shimcha resurslar (A–E research, GitHub API orqali tekshirilgan)

### A. Professional Motion Components
| Repository | ★ | Litsenziya | Oxirgi push | Izoh |
|---|---|---|---|---|
| RenderComp/free-remotion-templates | 27 | MIT | 2026-09-07 | 50 template, clone qilindi ✅ |
| instavar/remotion-templates | 4 | MIT | 2026-11-10 | Agent/Codex/Claude uchun |
| motiondivision/motion (Framer Motion) | 35 979 | MIT | 2026-12-01 | Electron UI animatsiyasi |
| theatre-js/theatre | 13 212 | Apache-2.0 | 2024-08-14 | Motion editor (eski lekin barqaror) |
| motion-canvas/motion-canvas | 20 659 | MIT | 2026-07-02 | Remotion alternativasi — benchmark |
| ali-abassi/remotion-templates | 66 | **yo'q (null)** | 2026-08-23 | REJECTED — litsenziya e'lon qilmagan |

### B. 3D Product Animation
| Repository | ★ | Litsenziya | Oxirgi push | Izoh |
|---|---|---|---|---|
| pmndrs/drei | 10 219 | MIT | 2026-11-17 | Environment/Float/Transmissive material |
| pmndrs/postprocessing | 3 013 | Zlib | 2026-11-22 | Bloom/DOF/GodRays |
| KhronosGroup/glTF-Sample-Assets | 1 187 | **yo'q (null)** | 2026-11-29 | REJECTED (hozircha) — per-asset litsenziya kerak |

### C. Shader va Visual Effects
| Repository | ★ | Litsenziya | Oxirgi push | Izoh |
|---|---|---|---|---|
| PavelDoGreat/WebGL-Fluid-Simulation | 16 982 | MIT | 2024-11-12 | GLSL fluid — liquid background |
| mrdoob/three.js (examples) | — | MIT | — | GLSL shader namunalari (App'da three bor) |

### D. Video Editing va Compositing
| Repository | ★ | Litsenziya | Oxirgi push | Izoh |
|---|---|---|---|---|
| fluent-ffmpeg/node-fluent-ffmpeg | 8 226 | MIT | 2025-05-22 | **ARCHIVED** — integratsiya qilinmaydi |
| libass/libass | 1 214 | ISC | 2026-11-21 | ASS/SSA subtitr renderer (C) |
| FFmpeg (mavjud tool) | — | GPL/LGPL | — | App'da `@ffmpeg-installer` bilan ishlatilmoqda |

### E. Tayyor dizayn resurslari
| Repository | ★ | Litsenziya | Oxirgi push | Izoh |
|---|---|---|---|---|
| airbnb/lottie-web | 32 757 | MIT | 2025-09-01 | Lottie renderer |
| lucide-icons/lucide | 26 197 | ISC | 2026-12-01 | 2000+ ikon |
| google/fonts | 20 831 | **repo darajasida yo'q** | 2026-12-02 | Har bir shrift OFL/Apache — per-font tekshiruv |
| greensock/GSAP | 31 647 | GreenSock no-charge | 2026-11-04 | App'da gsap@3.15.1 bor → VERIFIED |
| tailwindlabs/tailwindcss | 99 069 | MIT | 2026-11-27 | UI uchun (hozircha kerak emas) |

### LUT / Color presets bo'yicha qidiruv natijalari
| Repository | Litsenziya | Xulosa |
|---|---|---|
| arraypress/swift-video-grade | MIT | REJECTED — Swift/macOS, mos emas |
| cschmertz/rawtherapee-film-looks | **yo'q** | REJECTED — litsenziya noma'lum |
| flashpack-app/app | **yo'q** | REJECTED — litsenziya noma'lum |
| MeisheSDK1/Video-Filter-SDK | **yo'q** | REJECTED — litsenziya noma'lum |
| nctype/aviutl2_script_FilmPrintLUT | MIT | REJECTED — AviUtl2'ga bog'langan |

**Xulosa:** GitHub'da ishonchli, ochiq litsenziyali LUT to'plami kam topildi — `Color-Presets/` uchun keyingi bosqichda batafsil qidiruv kerak (masalan, CC0 film simulation paketlari).

## 3. Asosiy ilova auditi (mavjud holat)

**Loyiha:** `D:\TEYNEX\MotionStudio\App`

**Dependencies (package.json):**
`remotion ^4.0.0` (o'rnatilgan 4.0.548), `@react-three/fiber ^9`, `three ^0.180` (0.180.0), `gsap ^3.13` (3.15.1), `zod ^4.6.7` (4.6.7), `react ^19`, `electron ^38`, `culori ^4`, `remotion-bits ^0.2.1`, `@remotion/cli ^4`, `@remotion/media ^4`, `@remotion/transitions ^4`.
Dev: `vite ^6`, `typescript ^5.7`, `@types/react ^19`, `better-sqlite3 ^12`.

**Scripts:** `dev`, `build`, `studio`, `render` (TEYNEX30), `render:motionlab`, `render:proreel`, `render:proreelv2`, `render:aura`, `render:aurav2`.

**Src:** faqat `src/remotion/` — 9 fayl: `index.ts`, `Root.tsx`, `Video.tsx`, `Scenes.tsx`, `MotionLab.tsx`, `ProReel.tsx`, `ProReelV2.tsx`, `AuraReel.tsx`, `AuraReelV2.tsx`.
`components/` papkasi YO'Q — integratsiyada yangi papka ochiladi.

**Chiqarilgan renderlar (output/):** `teynex_30s_remotion.mp4`, `motionlab_reel.mp4`, `pro_reel.mp4`, `pro_reel_v2.mp4`, `aura_30s.mp4` + 70+ preview PNG (frame debug).

**Xulosa:** remotion@4.0.548, react@19, three@0.180, zod@4.6.7, gsap@3.15.1 — hammasi ishlayapti → **VERIFIED**.

## 4. Disk va muhit

| Parametr | Qiymat |
|---|---|
| C: bo'sh | 10.8 GB (ogohlantirish — katta o'rnatishlar uchun kam) |
| D: bo'sh | 142 GB ✅ (barcha katta fayllar shu yerda) |
| ffmpeg | `D:\TEYNEX\VideoStudio\node_modules\@ffmpeg-installer\win32-x64\ffmpeg.exe` (PATH'da emas) |
| GPU | NVIDIA RTX 3050 6GB Laptop — CUDA ishlaydi |
| RAM | 16 GB |
| Node | git 2.53.0 mavjud |

## 5. Tekshirilmagan / keyingi qadam uchun qoldirilganlar

- Remotion komponentlarini **ishga tushirib** sinash (REVIEWED → VERIFIED ga o'tish).
- `mrdoob/three.js` GLSL examples katalogi.
- CC0/LUT va SFX manbalari (Pixabay, Kenney — litsenziya sayt sharti bilan).
- `@remotion/lottie`, `@remotion/google-fonts` peer dependency'lari.
- ali-abassi / boshqa noma'lum litsenziyali repo'lardan foydalanish taqiqlangan.
