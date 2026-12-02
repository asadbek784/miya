# MIYA — TEYNEX Motion Studio bilim bazasi

> Yangilangan: 2026-12-02
> **To'liq arxiv (2026-12-01 master-memory, 666 qator):** [`MIYA-MASTER.md`](MIYA-MASTER.md) — barcha bilim, artefakt, shablon, xatolar
> Batafsil katalog: `D:\TEYNEX\MotionStudio\ArtifactVault\INDEX.md`
> Litsenziyalar: `ArtifactVault\LICENSE_REPORT.md` | Manbalar: `ArtifactVault\SOURCES.md`
> **Muhim:** `App` ga o'zgartirish FAQAT foydalanuvchi tasdiqidan keyin.

---

## 1. Artifact Vault yaratildi (2026-12-02)

**Yo'l:** `D:\TEYNEX\MotionStudio\ArtifactVault\`
**Hajm:** ~477 MB (shundan `_sources` clone: ~121 MB), 23+ papka.

### Audit qilingan 5 ta asosiy repository (barchasi clone qilindi)

| # | Repository | Litsenziya | ★ | Holat | Xulosa |
|---|---|---|---|---|---|
| 1 | GovinduSasanka/opus-motion-library | MIT ✅ | 47 | REVIEWED | 615+ motion, 97 transition, MCP server. zod@4.6.7 = App bilan mos. Eng yuqori moslik. |
| 2 | degueba/onda | MIT ✅ | 33 | REVIEWED | 70 komponent + 18 transition, Zod schema, "source you own". Onda brendi himoyalangan. zod v3→v4 moslashuv kerak. |
| 3 | reactvideoeditor/remotion-templates | ⚠️ LICENSE fayli YO'Q (faqat README "MIT") | 310 | REVIEWED (shartli) | 81 mustaqil .tsx, dependency'siz. Integratsiya OLDIN foydalanuvchi tasdig'i kerak. |
| 4 | lifeprompt-team/remotion-scenes (parent) | MIT ✅ | 73 | REVIEWED | 201 sahna / 16 kategoriya. Fork o'rniga parent clone qilindi (takroriy yuklash yo'q). React 18 → 19 moslashuv. |
| 5 | jaydickinson/free-gsap-effects | MIT ✅ | 9 | REVIEWED | 10 effekt + 11 UI + 8 template + `skills/gsap-vault` agent skill. Eng faol (push 2026-11-29). |

### A–E research (GitHub API orqali, qo'shimcha)
- **A:** RenderComp/free-remotion-templates (MIT, 50 template, clone ✅), instavar/remotion-templates (MIT), motiondivision/motion (MIT, 36k★), theatre (Apache-2.0, 13.2k★), motion-canvas (MIT, 20.7k★ — benchmark).
- **B:** pmndrs/drei (MIT, 10.2k★), pmndrs/postprocessing (Zlib, 3k★) — App'da `three@0.180` + `fiber@9` BOR, ikkisi ham qo'shish mumkin (tasdiq bilan). glTF-Sample-Assets → REJECTED (litsenziya noma'lum).
- **C:** WebGL-Fluid-Simulation (MIT, 17k★), three.js GLSL examples.
- **D:** fluent-ffmpeg → **ARCHIVED** (integratsiya QILINMAYDI); libass (ISC) reference. FFmpeg: `@ffmpeg-installer` (mavjud, GPL — faqat CLI).
- **E:** lottie-web (MIT, 32.8k★), lucide (ISC, 26.2k★), google/fonts (per-font OFL), GSAP (App'da bor → VERIFIED).
- **LUT:** ishonchli manba topilmadi — 5 ta resurs REJECTED (litsenziya noma'lum yoki noto'g'ri platforma). `Color-Presets/` keyingi bosqich.

### Rad etilgANLAR (REJECTED): ali-abassi/remotion-templates, cschmertz/rawtherapee-film-looks, flashpack-app/app, MeisheSDK1/Video-Filter-SDK, arraypress/swift-video-grade, nctype/aviutl2_script_FilmPrintLUT, fluent-ffmpeg (archived), glTF-Sample-Assets.

---

## 2. Asosiy ilova auditi (`D:\TEYNEX\MotionStudio\App`)

- **Dependencies (o'zgartirilmadi):** remotion 4.0.548 ✅, react 19 ✅, three 0.180 ✅, fiber 9 ✅, gsap 3.15.1 ✅, zod 4.6.7 ✅, electron 38 ✅, culori, remotion-bits, @remotion/{cli,media,transitions}.
- **src faqat `src/remotion/`** — 9 fayl (Root, Video, Scenes, MotionLab, ProReel, ProReelV2, AuraReel, AuraReelV2, index). `components/` papkasi YO'Q.
- **Chiqarilgan:** teynex_30s_remotion.mp4, motionlab_reel.mp4, pro_reel.mp4, pro_reel_v2.mp4, aura_30s.mp4 + 70+ preview PNG → **VERIFIED**.
- **App'da YO'Q (tasdiq kerak):** @remotion/three, noise, paths, layout-utils, media-utils, google-fonts, player, motion-blur, @react-three/drei, postprocessing, motion, lottie-web, lucide-react.
- **MIYA.md** oldin yo'q edi — shu fayl yangi yaratildi.

## 3. Muhit

- ffmpeg: `D:\TEYNEX\VideoStudio\node_modules\@ffmpeg-installer\win32-x64\ffmpeg.exe` (PATH'da emas; stderr → faylga, deadlock oldini olish; 30s uchun `apad,atrim=0:30`).
- D: bo'sh 142 GB ✅ | C: bo'sh ~10.8 GB ⚠️ | RTX 3050 6GB ✅ | 16 GB RAM.
- `websearch` ishlamaydi (HTTP 402) → research GitHub REST API (`api.github.com/repos/...`) orqali (60 soatiga limit).

## 4. Keyingi qadamlar

1. ✅ **Natijalar ko'rsatildi** — foydalanuvchi tasdiqladi: "8 ta demo yaratish" + "RVE shartli ishlatish" (2026-12-02).
2. ✅ **8 ta demo tayyor** (2026-12-02): `ArtifactVault\Demos\output\*.mp4` (8/8, 1080×1920@30fps, FFmpeg CRF16) + `Demos\preview\*.png`. Loyiha: `Benchmarks\demo-project\` (App'siz). demo04 da BEFORE/AFTER ustma-ustligi aniqlanib tuzatildi.
3. ✅ **App integratsiyasi BAJARILDI** (2026-12-02, foydalanuvchi tasdiqladi: "Demo kodlarini ko'chirish"):
   - `App\src\remotion\components\Demos.tsx` yaratildi (9 komponent, 24.7 KB)
   - `App\src\remotion\Root.tsx` ga 9 ta Composition qo'shildi (demo01–demo09, 90 frame, 1080×1920@30) — mavjud 6 ta kompozitsiya (TEYNEX30/MOTIONLAB/PROREEL/PROREELV2/AURA/AURAV2) O'ZGARMADI
   - `tsc --noEmit` → 0 xato; App'dan still render (demo01 frame 45, demo09 frame 70) → muvaffaqiyatli
   - **package.json O'ZGARMADI** — demo kodlari faqat remotion/react dan foydalanadi (yangi dependency yo'q)
4. ✅ **demo09 — App Promo (UI walkthrough)** (2026-12-02, foydalanuvchi tanladi): onda Interface uslubi — telefon UI, rows stagger, cursor tap + ripple, notification drop, live equalizer. Vault + App'ga qo'shildi (477 KB MP4, 257 KB preview). `finalize.ps1` va `render-all.mjs` ro'yxatlari 9 taga yangilandi.
5. REVIEWED → VERIFIED: demoda ishlatilgan naqshlar sinovdan o'tdi (App'da render tasdiqlandi). `_sources` kutubxonalarining o'zi hali REVIEWED (haqiqiy import qilinmagan).
6. ✅ **crypto30-kripto** (2026-12-02, foydalanuvchi tanladi: "Kripto / Trading" + Remotion): 30s · 60fps · 1920×1080, 5 akt (hook→context→3 feature card→highlight→brand/CTA). Kod: `Benchmarks\demo-project\src\demos\Crypto30.tsx` (CONFIG obyektida matn/rang/vaqt), ro'yxat: `Root.tsx`, qo'llanma: `Crypto30-README.md`. typecheck 0 xato, 5 akt frame ko'z bilan tekshirildi. **Render TUGADI** (1800/1800, 8.56 MB, `output\crypto30-kripto.mp4`). QC: 12s da kandl `+12.84%` yozuviga chiqib ketgan → balandlik koeffitsienti 1.6→1.15 tuzatildi, qayta render, ffmpeg kadri bilan tasdiqlandi (toza). Preview: `output\crypto30-preview-12s.png` + `crypto30-preview-24s.png`. Eslatma: Remotion `still --frame` diagnostikasi noto'g'ri frame ko'rsatdi (kesh?) — QC MP4 dan ffmpeg kadrlari bilan olib borildi.
7. (To'xtatilgan) VoiceStudio: `runtime-location.json` (Downloads) va haqiqiy AppData\Roaming yo'li mos kelmaydi → tuzatish yoki D:'ga qayta o'rnatish; OmniVoice modeli yuklanmagan.
8. (Bloklangan) AI video (generate_video, 3 prompt saqlangan): OpenCode Models balans yetarli emas → `ArtifactVault\AI-Videos\PROMPTS.md`

---

## Arxiv (eski yozuvlar)

_(bu yerga eski MIYA ma'lumotlari qo'shiladi — topilmagan edi, yangi fayl sifatida yaratildi)_
