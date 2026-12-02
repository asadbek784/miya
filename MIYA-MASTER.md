---
id: teynex-miya-master
type: master-memory
title: TEYNEX — MIYA (all knowledge, artifacts, templates, errors)
created: 2026-12-01
updated: 2026-12-01
tags: [teynex, miya, memory, artifacts, templates, errors, research]
status: verified-plus-unverified-marked
---

# TEYNEX — MIYA

Bu fayl keyinroq osongina olib ishlatish uchun **hamma bilim, barcha artefakt, video shablon, xato va qilingan ishlar**ning to'liq jamlanmasi. Hech narsa o'chirilmadi. Maxfiy kalit/parol/token yozilmadi.

---

## 1. Loyiha nima qiladi

TEYNEX Tech Product Motion Studio — startup, SaaS, veb-sayt, Telegram bot, AI va dasturiy mahsulotlar uchun Instagram Reels ga mos **premium harakatli promo video** yaratadigan desktop ilova + AI agent tizimi.

**Stack:** Electron · React + TypeScript · Remotion · GSAP · Three.js · FFmpeg · Playwright · SQLite · Zod · OpenCode · `cent/hy4-flash:free`.

**Blender yangi tizimda ishlatilmaydi.**

---

## 2. Hamma yaratilgan fayllar (artefaktlar)

### 2.1 Ish joyida — `C:\Users\AliCom\WorkBuddy AI\2026-12-01-20-45-06`

| Fayl / papka | Nima uchun |
|---|---|
| `TEYNEX_MotionStudio_Implementation_Plan.md` | 10+ bosqichli texnik amalga oshirish rejasi |
| `TEYNEX_Motion_Design_Knowledge.md` | Harakat dizayni bo'yicha o'rgangan bilimlar (Blender → Remotion) |
| `TEYNEX_MotionStudio_Brain.md` | Bitta umumiy "miya" fayli |
| `TEYNEX_MOTION_BRAIN/` | Yangi tadqiqot bilim bazasi (15 ta papka) |
| `TEYNEX_MOTION_BRAIN/01_RESEARCH_SOURCES/discovered_videos.md` | Brauzer orqali topilgan YouTube manbalari |
| `TEYNEX_MOTION_BRAIN/01_RESEARCH_SOURCES/discovered_videos.json` | Shu manbalarning JSON ko'rinishi |
| `teynex_browser_research.js` | Brauzer orqali YouTube qidiruv va metadata yig'uvchi skript |
| `yt_probe.png` | YouTube sahifasidan olingan sinov screenshot |
| `.workbuddy-ai/memory/2026-12-01.md` | Kunlik ish xronikasi |

### 2.2 Desktop da — `C:\Users\AliCom\Desktop\miya`

| Fayl | Nima uchun |
|---|---|
| `MIYA.md` | **Shu fayl** — hamma narsaning yakuniy jamlanmasi |

### 2.3 Mavjud, lekin o'zgartirilmagan

| Yo'l | Holat |
|---|---|
| `D:\TEYNEX\MotionStudio\FirstVideo` | Eski Blender loyihasi, 270+ render kadr, `.blend`, ovoz. O'zgarishsiz. |
| `C:\Users\AliCom\.config\opencode\opencode.json` | OpenCode konfiguratsiyasi. O'zgarishsiz, ichidagi maxfiy material ko'chirilmadi. |

---

## 3. Tasdiqlangan atrof-muhit faktlari

| Vosita | Holat |
|---|---|
| Node.js | v22.22.2 |
| npm | 10.9.7 |
| Python | WorkBuddy 3.13.14 + tizim 3.12.10 |
| Git | 2.55.0.windows.3 |
| OpenCode CLI | mavjud |
| FFmpeg | bor, lekin PATH da emas |
| FFprobe | bor, lekin PATH da emas |
| Playwright | Python CLI 1.62 + local `playwright-core` 1.65.1 |
| Chromium | v1228 ishlayapti (brauzer sinovi muvaffaqiyatli) |
| sqlite3 CLI | yo'q — Node `better-sqlite3` ishlatiladi |

### FFmpeg yo'llari
- `D:\TEYNEX\VideoStudio\node_modules\@ffmpeg-installer\win32-x64\ffmpeg.exe` — `libx264` + `aac` bor.
- `D:\TEYNEX\VideoStudio\node_modules\@ffprobe-installer\win32-x64\ffprobe.exe`.
- Playwright FFmpeg (`...\ms-playwright\ffmpeg-1011\ffmpeg-win64.exe`) — H.264/AAC **yo'q**, final encode ga yaroqsiz.

### Hali o'rnatilmagan
`react`, `react-dom`, `electron`, `remotion`, `@remotion/cli`, `gsap`, `three`, `@react-three/fiber`, `better-sqlite3`.

Mavjud: `zod`, `playwright-core`, FFmpeg/FFprobe installerlari.

---

## 4. Mashina resurslari

- CPU: i5-13420H, 8 yadro / 12 thread
- RAM: 16 GB
- GPU: RTX 3050 6 GB + Intel UHD
- C: ~10 GB bo'sh — render cache uchun kam
- D: ~130 GB bo'sh — `Render`, `Assets`, vault uchun

**Xulosa:** 1080×1920 @ 30fps real. 4K/60fps sekin, faqat D: cache bilan. Bir vaqtda bitta render.

---

## 5. Arxitektura qarorlari

- Electron main / preload / renderer alohida.
- AI kalitlari faqat backendda.
- AI chiqishlari Zod `safeParse` bilan tekshiriladi.
- Harakat faqat `useCurrentFrame()` funksiyasi.
- `Math.random()` yo'q, seedli random.
- GSAP timeline paused + `frame / durationFrames`.
- Three.js vaqtni Remotion kadridan oladi.
- Render `AbortController` bilan bekor qilinadi.
- Inkremental render: o'zgarmagan kadrlar qayta render qilinmaydi.
- Hech qanday mualliflik aktiv ko'chirilmaydi.

---

## 6. Harakat dizayni bilimlari

### 6.1 FirstVideo dan olingan tuzilma
- 30s, 900 kadr, 30fps, 1920×1080.
- 6 sahnadan 5s: `Emergence`, `Geometry`, `Typography`, `Neural`, `Convergence`, `Logo`.
- `random.seed(20261201)` determinizm.
- 7 kamera kalit kadri.
- Rang: qora-ko'k fon, ko'k/binafsha/sian emissiv, oq zarrachalar.
- Fade: 12 kadr (element), 20–25 kadr (nur).
- So'z: 0.45s ichida 320px dan markazga, alpha 0.3s.
- Ovoz: 7 qatlam — sub-bass 55Hz, pad, arpeggio, riser, impact, shimmer, tanh soft-clip.

### 6.2 Blender → Remotion jadvali

| Blender | Remotion |
|---|---|
| `frame_current` | `useCurrentFrame()` |
| `fade_obj()` | `interpolate()` + `spring()` |
| `drift()` | `Math.sin(frame/30 * 2π * cycles)` |
| `cam_keys` | `Sequence` + interpolate / `CameraRig` |
| `random.seed()` | seedli pseudo-random |
| `drawtext` | `KineticText` komponenti |
| PNG kadrlar | to'g'ridan-to'g'ri render |

---

## 7. Video shablonlar (keyin qayta ishlatish uchun)

### 7.1 Asosiy 6 ta shablon
1. **Emergence** — qorong'ulik, markaziy yorug'lik, 46 zarracha, nur konuslari.
2. **GridGeometry** — panjara pol, 14 aylanuvchi jism, 26 zarracha.
3. **KineticWords** — 3 so'z, 0.45s x harakati, 0.3s alpha.
4. **NeuralNodes** — 22 tugun + ulanish, 8 yorug'lik izi.
5. **ConvergeShards** — 9 halqa, 24 parcha markazga.
6. **LogoHalo** — metall/logo + halo + shimmer + tagline.

Har birining parametrlari: `durationFrames`, `colors`, `intensity`, `easing`, `seed`.

### 7.2 Qo'shimcha 10 ta kinetic typography preset
`typewriter`, `scramble`, `word stagger`, `3D rotate`, `liquid mask`, `explode`, `glitch`, `elastic pop`, `wave`, `morph`.

**Asosiy texnika:** matnni harf/so'zga bo'lib, har biriga `Sequence` bilan kechiktirish (stagger) va `spring` berish; `display: inline-block` shart.

### 7.3 Ovoz shabloni
`sub-bass → pad → arpeggio → riser (kesish oldi) → impact (5s chegaralar) → shimmer → tanh soft-clip + fade out`.

---

## 8. Agentlar

Creative Director · Project Analyst · Vision Analyst · Storyboard Artist · Motion Designer · Typography Designer · Sound Designer · Render Engineer · Quality Controller.

Har biri o'z xotira faylini o'qiydi, Zod bilan chiqishni tekshiradi, boshqasining xotirasiga yozmaydi.

---

## 9. Ish rejimlari

- **A — Website-to-Video:** URL → Playwright screenshot → dalilli faktlar → storyboard → haqiqiy UI animatsiyasi.
- **B — Project-to-Video:** foydalanuvchi matni/screenshot/logo/audio → provenance → original kompozitsiya.
- **C — Reference-to-Video:** video → FFmpeg kadrlar → vision tahlil → `VisualAnalysis` → original animatsiya.

---

## 10. Brauzer orqali topilgan YouTube manbalari (16 ta)

| # | Sarlavha | Muallif | Davomiylik | URL |
|---|---|---|---|---|
| 1 | YouTube | unknown | 2:17 | https://www.youtube.com/watch?v=klcpQA-BWY0 |
| 2 | How to Create a Kinetic Typography Video - The Easy Way | Andrej Maver | 0:41 | https://www.youtube.com/watch?v=cK8MCmahXdM |
| 3 | Create motion graphics with AI – Simple tutorial for beginners | Remotion | 5:22 | https://www.youtube.com/watch?v=5NRAOnKc3c8 |
| 4 | After Effects Kineticskaya tipografika №4 | Motion Nations | 12:21 | https://www.youtube.com/watch?v=4vLwhXY0ZRw |
| 5 | Plavnaya animatsiya tipografiki v CapCut | Avtodublyazh | 19:30 | https://www.youtube.com/watch?v=CBE1PkDRONc |
| 6 | Kineticheskaya tipografika v CapCut | Avtodublyazh | 12:46 | https://www.youtube.com/watch?v=Shgr6TkJTDI |
| 7 | How i make motion graphics just by typing to Claude | The Tech Girl | 10:34 | https://www.youtube.com/watch?v=QZQqxNepbzs |
| 8 | Export 3D models from Blender to Three.js | Avtodublyazh | 10:33 | https://www.youtube.com/watch?v=GByT8ActvDk |
| 9 | Three.js + Claude | Avtodublyazh | 5:59 | https://www.youtube.com/watch?v=NH2pyPoNbG8 |
| 10 | 3D Scroll Animation (GSAP & Three.js) | Codegrid | 18:40 | https://www.youtube.com/watch?v=gIPk9j4byQs |
| 11 | 3D Ecommerce Landing Page (Next.js, GSAP, Three.js) | Prismic | 6:13 | https://www.youtube.com/watch?v=RKQqrNyAC6k |
| 12 | My Top 5 Techniques for Web Animation | Olivier Larose | 9:57 | https://www.youtube.com/watch?v=9eHEOAn2FOA |
| 13 | GSAP SVG path drawing on scroll | Codegrid | 11:00 | https://www.youtube.com/watch?v=PAf8gN7p2eg |
| 14 | Professional animation is now EASY | Smeaf | 11:42 | https://www.youtube.com/watch?v=H6tblQaWx0I |
| 15 | AI Product Animations FREE Workflow | ImanGlobal | 5:24 | https://www.youtube.com/watch?v=2HakbBcWHEU |
| 16 | How to Make Perfect Product Animations in Blender | Aryan | 26:16 | https://www.youtube.com/watch?v=29hmUGb0384 |

**Bu manbalar topildi va metadatasi o'qildi, lekin hamma kadrlari hali tahlil qilinmadi.** `inspected: false`.

---

## 11. Xatolar va to'siqlar (hammasi yozildi)

| # | Xato / to'siq | Nima qilindi |
|---|---|---|
| 1 | FFmpeg "yo'q" deb noto'g'ri xulosa chiqarilgandi | Chuqur tekshirib, `VideoStudio\node_modules` ichidan topildi; reja tuzatildi |
| 2 | `Glob` bilan butun C:/D: disklarda qidirish timeout berdi | Tor yo'llar va PowerShell/Node tekshiruviga o'tildi |
| 3 | Playwright versiyalari mos kelmaydi (1.62 → v1234 kerak, 1228 bor) | `executablePath` bilan 1228 ni ishlatish sinovdan o'tdi |
| 4 | `agent-browser` o'rnatilmagan | Yangi dastur o'rnatmay, mavjud playwright-core ishlatildi |
| 5 | OpenCode config ichida maxfiy kalit bor | Hech qayerga ko'chirilmadi, qiymatlar loglanmadi |
| 6 | Birinchi YouTube qidiruvida 0 natija | Qidiruv so'zlarini o'zgartirib, jami 28 ta topildi |
| 7 | YouTube headless da meta teglar bo'sh | Sahifa ko'rinadigan matni (`body.innerText`) orqali metadata olindi |
| 8 | NotebookLM/Google login talab qilishi mumkin | Hali urinilmadi; transcript o'rniga brauzer metadata ishlatildi |
| 9 | Video kadrlari hali ko'rib chiqilmadi | Keyingi bosqich: timestamp bo'yicha screenshot olish |

---

## 12. Qilingan ishlar xronologiyasi

1. Atrof-muhit va fayl tizimi tekshirildi.
2. OpenCode config topildi, o'zgartirilmadi.
3. Texnik reja yaratildi.
4. FFmpeg/FFprobe qayta tekshirildi, encoderlar tasdiqlandi.
5. Rejadagi xato tuzatildi.
6. Eski Blender skriptlari o'qildi, kadrlar ko'rib chiqildi.
7. Remotion hujjatlari o'rganildi.
8. Harakat dizayni bilimlar fayli yaratildi.
9. Bitta "miya" fayli yaratildi.
10. Video va YouTube tahlil cheklovlari qo'shildi.
11. Brauzer sinovi muvaffaqiyatli (Chromium 1228).
12. YouTube bo'yicha 7 ta qidiruv, 16 ta video metadata yig'ildi.
13. `TEYNEX_MOTION_BRAIN/` papka tuzilmasi yaratildi.
14. **Hamma narsa shu `Desktop\miya\MIYA.md` ga jamlandi.**

---

## 13. Tasdiqlanmagan narsalar (hozirgi holat)

- Dastlab topilgan 16 videoning hammasi ham to'liq ko'rilmadi. To'liq/chuqur tekshiruv shularga qilindi:
  - GSAP & Three.js (Codegrid) — Chrome orqali 7 ta kadr, kod va 3D kompozitsiya tasdiqlangan.
  - Remotion AI tutorial — Chrome orqali 4 ta kadr, workflow tasdiqlangan.
  - Bohdan Martovskyi Showreel 2025 — **mahalliy 2 MB video, 140 ta toza kadr, boshidan oxirigacha**.
- NotebookLM ga **7 ta URL qo'shildi, 6 tasi import bo'ldi**, 1 tasi (`9RBORy2fMuI`) xato berdi.
- NotebookLM transkript tahlili saqlandi, lekin transkript = vizual tahlil emas.
- Remotion kodi endi **typecheck va render dan o'tdi** — "test qilinmadi" degan eski ma'lumot noto'g'ri.
- After Effects / Blender darsliklari sekin kadr va transkript orqali **faqat printsiplar uchun** o'rganildi; yangi pipeline da ishlatilmaydi.
- Ba'zi Chrome screenshotlarida buffer/end-screen ko'rindi — ular `UNVERIFIED` deb belgilangan.

---

## 14. Keyingi qadamlar (miya bilan mos)

1. 46 soniyalik `SHOWREEL - motion design 2024` videosini ham shu toza lokal usulda (2 MB, 4 fps, contact sheet) boshidan oxirigacha ko'rib chiqish.
2. O'rganilgan texnikalarni (match-cut, icon orbit, VAPI waveform, neon type, logo grid) Remotion komponentlariga ko'chirish.
3. NotebookLM ning 30s ovoz cue sheetini `TEYNEX30` kompozitsiyasiga qo'shish.
4. Obsidian vault (`D:\TEYNEX\MotionStudio\ObsidianBrain`) ni tasdiqlangach yaratish.
5. Har bir seansdan keyin shu `MIYA.md` ni yangilash — bu asosiy xotira manbai.

---

## 15. Foydalanish qoidasi

Bu fayl **o'chirilmaydi**, faqat yangilanadi. Yangi fakt paydo bo'lsa, tegishli bo'limga qo'shiladi va `updated` sanasi o'zgartiriladi. Parol/token/kalit hech qachon yozilmaydi.

---

*Oxirgi yangilanish: 2026-12-01 · Miya: Desktop\miya\MIYA.md*

---

## 16. Brauzer tadqiqoti — keyingi yangilanish

### 16.1 Topilgan va yozilgan
- Brauzer orqali 7 ta qidiruv, 28 natija, **16 ta noyob YouTube video** metadatasi yig'ildi.
- Fayllar: `TEYNEX_MOTION_BRAIN/01_RESEARCH_SOURCES/discovered_videos.md` va `.json`.
- Skriptlar: `teynex_browser_research.js`, `teynex_frame_inspect.js`.

### 16.2 Vizual tekshiruv — halol natija
- **Remotion darsligi (`5NRAOnKc3c8`):** ko'k yoritilgan xonada gaplayotgan odam, subtitr *"You describe what you want in plain English"*. 4 xil timestamp da bir xil kadr + spinner → dastur interfeysi **tasdiqlanmadi**.
- **AI Product Animations (`2HakbBcWHEU`):** qora fonda telefon motherboard'i va kichik texnik belgilar (poster image). 120s va 240s da bir xil rasm → animatsiya **tasdiqlanmadi**.
- **GSAP & Three.js (`gIPk9j4byQs`):** YouTube bot tekshiruvi chiqdi (*"Войдите в аккаунт..."*). Hech qanday cheklov buzilmadi, kadr yo'q → **BLOCKED**.
- `video.play()` testi `SIGTERM` bilan tugadi → headless playback beqaror.

### 16.3 Yangi bilim fayllari
| Fayl | Mazmun |
|---|---|
| `01_RESEARCH_SOURCES/visual_inspection_notes.md` | Qaysi kadr haqiqatan ko'rildi, qaysi yo'q |
| `14_LEARNED_KNOWLEDGE/verified_vs_unverified.md` | Verified / instructor / interpretation / unverified ajratimi |
| `10_PROMPT_LIBRARY/reconstructed_prompts.md` | 5 ta mustaqil qayta yozilgan prompt (RP-01…RP-05) |
| `11_CODE_RECIPES/kinetic-text-recipe.md` | Remotion kinetic text retsepti, `CODE_NOT_TESTED` |
| `13_EXPERIMENTS/original_concept_teynex.md` | "Signal to Product" original 8s kontseptsiyasi |
| `00_INDEX/INDEX.md` | Bilim bazasi indeksi |

### 16.4 Yangi xatolar
| Xato | Holat |
|---|---|
| Headless YouTube da turli timestamp da bir xil kadr + spinner | Vizual tahlil ishonchsiz deb belgilandi |
| YouTube bot tekshiruvi | Cheklov buzilmadi, video BLOCKED deb yozildi |
| `video.play()` testi SIGTERM | Playback unstable |

### 16.5 Qoida (yana bir bor)
`inspected: false` yoki `UNVERIFIED` narsani hech qachon `ko'rdim` deb yozma. Muallif original prompti ko'rinmagan bo'lsa, yangi promptni **"independent reconstruction"** deb belgila.

---

*Yangilandi: 2026-12-01 · Brauzer tadqiqoti qo'shildi*

---

## 17. Real Chrome orqali tasdiqlangan tadqiqot (keyingi yangilanish)

### 17.1 Ulanish
- `C:\Users\AliCom\.local\bin\browse.exe` mavjud, relay ishga tushirildi, Chrome kengaytmasi ulandi (`connected: true`).
- Yangi dastur o'rnatilmadi, cheklov buzilmadi.

### 17.2 VERIFIED — GSAP & Three.js darsligi
Video: https://www.youtube.com/watch?v=gIPk9j4byQs · Codegrid · 18:40.
- **60s:** qora GRND shaker 3D modeli, "Built to last" sarlavha, premium rim light.
- **180s/450s:** VS Code + HTML: `<div class="model-container"></div>`, lucide CDN, `script.js`; o'ngda白 page copy.
- **300s:** CSS `.header-1 h1, .header-2 h1 { display:flex; padding:0 20vw }`.
- **600s:** `ScrollTrigger.create({ trigger:'.product-overview', start:'76% bottom', onEnter: () => gsap.to('.header-1 h1, .char > span', { y:'0%', duration:1.6, ease:'power3' }) })`.
- **800s:** `model.rotation.z = isMobile ? 0 : degToRad(-25)`, kamera masofasi model o'lchamiga qarab.
- **1000s:** `clipPath: circular(maskSize% at 50% 50%)` + progress xaritasi.
- Fayl: `01_RESEARCH_SOURCES/verified_gsap_threejs_tutorial.md`.

### 17.3 VERIFIED — Remotion darsligi
Video: https://www.youtube.com/watch?v=5NRAOnKc3c8 · Remotion · 5:22.
- **30s:** ko'k studiyada gaplayotgan odam, Gemini CLI posti: "created entirely within Gemini CLI... under 10 prompts... Remotion Agent Skill".
- **90s:** nodejs.org yuklab olish sahifasi.
- **180s:** `npx create-video@latest --blank`, `remotion-dev/skills` klonlanadi, `remotion-best-practices` skill, 6 agent aniqlangan.
- **280s:** Remotion docs "Audio Visualization": `useAudioData()`, `visualizeAudio()`, `<Audio>`.
- Fayl: `01_RESEARCH_SOURCES/verified_remotion_tutorial.md`.

### 17.4 Gemini orqali topilgan 11 ta darslik
Fayl: `01_RESEARCH_SOURCES/gemini_recommended_tutorials.md`. Asosiy URLlar:
`gIPk9j4byQs`, `rbIbvw6c53k`, `aAGypqJd818`, `NflgzgwG4ro`, `F6UQ0AxB8r4`, `saJGwHSP_Mw`, `f393grXJn9E`, `9RBORy2fMuI`, `OWD0hfhq2gg`, `B3OeCk7k_1U`, `5G2lV-pVPD0`.
Gemini ba'zi muallif/davomiyliklarni ko'rsatmadi — ular `not specified` deb yozildi, o'yildan to'ldirilmadi.

### 17.5 NotebookLM
- `https://notebook.google.com/` sizning akkauntingizda ochildi.
- "TEYNEX — Motion Design Knowledge Base" nomli blocknot yaratildi: `914e696d-8258-4ff3-8003-24dc2afede7f`.
- Hali YouTube URL manbalar qo'shilmadi; sarlavha UI da "Блокнот без названия" bo'lib qoldi — keyin tuzatish kerak.

### 17.6 Yangi kod retseptlari
- `11_CODE_RECIPES/gsap-three-product-reveal.md`
- `11_CODE_RECIPES/audio-visualization-recipe.md`
Ikkalasi ham `CODE_NOT_TESTED` — Remotion o'rnatilmagan.

### 17.7 Endi VERIFIED holat
- GSAP & Three.js darsligi: ko'rilgan kadrlar va kod aniq.
- Remotion darsligi: ko'rilgan kadrlar va workflow aniq.
- Qolgan 14+ video: hali `UNVERIFIED`.

---

*Yangilandi: 2026-12-01 · Real Chrome verification + Gemini recommendations qo'shildi*

---

## 18. 30 soniyalik video TAYYOR

- **Fayl:** `C:\Users\AliCom\WorkBuddy AI\2026-12-01-20-45-06\output\teynex_30s.mp4`
- **Script:** `make_30s_video.py`
- **Spec (FFprobe tasdiqladi):** H.264, 1080×1920, 30fps, 900 kadr, 30.000s; audio AAC 48kHz stereo; hajmi ~1.45 MB.
- **6 sahna:** Emergence · Geometry · KineticWords · Neural · Convergence · LogoHalo.
- **Ovoz:** sub-bass 55Hz, pad, arpeggio, riser, 5s impact, shimmer, tanh soft-clip — hammasi procedurally yaratildi, mualliflik musiqa yo'q.
- **Qo'llanilgan bilim:** 12f fade, 5s scene boundary + impact, sovuq palette, GSAP-inspired easing, NotebookLM sound-design cue sheet.
- **Tekshirilgan kadrlar:** `output/preview_12s.png` (DESIGN), `output/preview_27s.png` (TEYNEX logotip).
- **Eslatma:** bu standalone render; Electron/Remotion/GSAP/Three.js app pipeline hali o'rnatilmagan.
- Batafsil: `TEYNEX_MOTION_BRAIN/13_EXPERIMENTS/teynex_30s_render_notes.md`.

---

*Yangilandi: 2026-12-01 · 30s video render qilindi va tasdiqlandi*

---

## 19. Yanada chuqur o'rganish va app asosi

### 19.1 Sekinlashtirib ko'rish
Foydalanuvchi talabi bilan videolar `playbackRate = 0.25` ga tushirildi va kadrlar ketma-ket olindi.
- **Remotion transitions (0:28):** pink `WORK` → orange `WANNA` → blue `WORK` → `remotion.dev/transitions`. Faqat promo, kod yo'q.
- **Codegrid 3D scroll (15:48):** VS Code da CSS ko'rindi: flex column, center, gap 1em, z-index 2, `.hero p { width: 50% }`. Tavsifda Three.js + GSAP + ScrollTrigger.
- **Matthew Motion — TONE logo (30:19):** sekin kadrlarda After Effects interfeysi, `T/O/N/E` qatlamlari, globe icon, **Wave Warp** effekti, Position 960×540, subtitr "O liquid fill effect" aniq ko'rindi.
- Fayl: `01_RESEARCH_SOURCES/more_videos_slow_motion.md`.

### 19.2 Yuklab olingan resurslar (`workspace\resources`)
- `remotion-skills/` — rasmiy `remotion-dev/skills` repo (remotion-best-practices).
- `lucide.min.js` — ikon kutubxonasi (~517 KB).
- `Inter.ttf` — Google OFL shrift (~877 KB).

### 19.3 App asosi
`D:\TEYNEX\MotionStudio\App` yaratildi:
- `package.json`, `tsconfig.json`, `remotion.config.ts`
- `src/remotion/{index,Root,Video,Scenes}.tsx`
- `public/Inter.ttf`, `public/audio.wav`
- Kompozitsiya: `TEYNEX30`, 1080×1920, 30fps, 900 kadr, 6 sahna.
- npm install D: cache bilan fonda davom etayotganda yozildi; keyingi qadam typecheck + render.

---

*Yangilandi: 2026-12-01 · Slow-motion tahlil, resurslar va Remotion scaffold qo'shildi*

---

## 20. Remotion app va haqiqiy render TAYYOR

- **`D:\TEYNEX\MotionStudio\App`** — npm stack o'rnatildi (React, Remotion, GSAP, Three.js, Electron, Zod 4.6.7, better-sqlite3). npm/Electron cache D: da.
- `npm run typecheck` — xatosiz o'tdi.
- **Render qilindi:** `D:\TEYNEX\MotionStudio\App\output\teynex_30s_remotion.mp4` (2.9 MB).
- **FFprobe tasdiq:** H.264, 1080×1920, 30fps, 900 kadr, 30.016s; AAC 48kHz stereo.
- Preview: `output/remotion_preview_27s.png` — TEYNEX logotipi, tagline, halo, zarrachalar.
- Tuzatilgan muammolar: entry point `Root.tsx` → `index.ts`; zod 3.25 → 4.6.7; Remotion o'z Chrome Headless Shell ni yuklab oldi.
- NotebookLM ga qayta murojaat qilib, 30s ovoz cue sheet olindi: `09_SOUND_DESIGN/notebooklm_sound_cue_sheet.md`.

---

*Yangilandi: 2026-12-01 · Remotion render va NotebookLM cue sheet qo'shildi*

---

## 21. To'liq, toza kadr-kadr tekshiruv (talab bo'yicha)

- Gemini orqali sifatliroq videolar topildi: `gemini_better_videos.md` (36s, 46s, 1:33 va 2 ta breakdown).
- **Bohdan Martovskiy — Motion Design Showreel 2025 (35s)** videosi 360p, **2.0 MB** qilib yuklab olindi.
- Mahalliy fayldan FFmpeg bilan **4 fps da 140 ta toza kadr** olinib, 8 ta contact sheet yaratildi. Brauzer UI yo'q — faqat video.
- Kadrlar boshidan oxirigacha ko'rib chiqildi: 0–2s kinetic "SHOWREEL/2025", SaaS UI tilt, 3D bog', BIKELIFE collage, phone rotation, "Smooth" icon orbit, smiley grid, "Never/looked", VAPI waveform, design-system tags, B/W collage, 3D vehicle, world map, ad-monitoring UI, "S" ticket cards, DTC/ZONE light streaks, green chart OPEN ACCOUNT, UK map, FAMILY TECH SUPPORT neon, handwritten logos, "sunsuma", client logo grid.
- **Natija:** `01_RESEARCH_SOURCES/full_local_review_showreel2025.md`.
- Yuklab olingan video, olingan kadrlar va tartibsiz browser screenshotlari **o'chirildi**. Faqat `local2025_contact_1..8.png` va hisobot saqlandi.

---

*Yangilandi: 2026-12-01 · To'liq lokal kadr tahlili tugadi, video o'chirildi*

---

## 22. Miya bilan moslik tekshiruvi

**Sana:** 2026-12-01  
**Savol:** "miyaga salqa borayapsanmi?"  
**Javob:** Yo'q. Hamma yaratilgan fayl, olingan qaror, xato, shablon, video va kadr tahlili shu faylga qo'shib borildi.

- 13-bo'lim va 14-bo'lim eski ma'lumot bo'lib qolgani aniqlanib, hozirgi holatga moslashtirildi.
- 1–22 bo'limlar ketma-ket, hech narsa o'chirilmay to'ldirildi.
- Yakuniy holat: **MIYA asosiy xotira manbai sifatida saqlanmoqda; keyingi ish shu fayl bo'yicha davom etadi.**

---

*Yangilandi: 2026-12-01 · Miya mosligi tekshirildi*

---

## 23. Brendsiz motion videolar (yangi talab)

Foydalanuvchi: "bu safar hech qanday TEYNEX ishlatma, faqat o'rgangan bilimlardan kelib chiqib motion videolar yarat".

- **3 ta video yaratildi**, hech birida TEYNEX nomi/logotipi/tagline'i yo'q:
  1. `output/motion_kinetic.mp4` — "MOTION" → "FORM", katta harflar, oq→qora kesish (showreel f001–f008 texnikasi).
  2. `output/motion_orbit.mp4` — "CREATE" tugmasi, cursor, halqalar, orbit qiluvchi ikonlar (showreel 2–8s).
  3. `output/motion_wave.mp4` — "FREQUENCY", simmetrik rangli waveform, neon halqa (VAPI f044–f046 + neon typography).
- Hammasi: **1080×1920, 30fps, 300 kadr, 10.0s, H.264 + AAC 48kHz stereo**.
- Hajm: 426 KB / 611 KB / 577 KB.
- Ovoz: Python sintеzi, mualliflik musiqa yo'q.
- Preview kadrlar tekshirildi: ** TEYNEX brendi yo'q**.
- Batafsil: `TEYNEX_MOTION_BRAIN/13_EXPERIMENTS/motion_batch_notes.md`.

---

*Yangilandi: 2026-12-01 · 3 ta brendsiz motion video qo'shildi*

---

## 24. Motion Lab — haqiqiy Remotion reel (sifatni ko'tarish)

Foydalanuvchi eski PIL videolarni "umuman to'g'ri kelmadi" dedi. Sabab: ular oddiy geometrik shakllar edi, Remotion/Three.js ishlatilmagan.

**Yangi yechim:** `MOTIONLAB` kompozitsiyasi — React + Remotion + Three.js.
- 1080×1920, 30fps, **540 kadr, 18.0s**, H.264 + AAC 48kHz stereo, ~10 MB.
- 6 sahna × 3s:
  1. `MOTION → LAB` kinetik tipografiya, harflar spring bilan.
  2. SaaS dashboard: 3D tilt, animated bars, count-up.
  3. Three.js torus knot: metal material, pink/cyan point lights, wireframe overlay.
  4. `SIGNAL` waveform: 44 ta glow bar.
  5. `FUTURE` neon typography, clip-path reveal.
  6. `MOTION LAB` logo-grid end card.
- Tuzatishlar: 1.5s dagi bo'sh kadr yo'q qilindi; 3D obyekt to'liq kadrga sig'dirildi (camera z=7, fov=38, scale 0.85).
- **Fayl:** `D:\TEYNEX\MotionStudio\App\output\motionlab_reel.mp4`
- Preview: `motionlab_fix_1.5s.png`, `motionlab_fix_7.5s.png` va boshqa 6 ta kadr.
- Bu hali ham "oxirgi mukammal" emas, lekin PIL versiyadan ancha yuqori va haqiqiy motion pipeline da qilingan.

---

*Yangilandi: 2026-12-01 · Motion Lab Remotion reel qo'shildi*

---

## 25. GitHub manbalari + PRO REEL (24s)

- GitHub API orqali topildi: `iart-ai/motion-skills` (2.5k★, MIT), `Remocn/remocn` (2k★), `av/remotion-bits` (524★, MIT), `adrianhajdin/gsap_macbook_landing` (218★).
- Clone qilindi: `resources/github/motion-skills`, `remotion-bits`, `gsap_macbook_landing`. `remocn` clone xato berdi.
- `remotion-bits` o'rnatildi (+ `culori`), undan `AnimatedText`, `StaggeredMotion`, `Particles`, `Spawner`, `Behavior`, `MatrixRain`, `AnimatedCounter` ishlatildi.
- **Yangi `PROREEL` kompozitsiyasi** — 8 sahna × 3s = 24s:
  1. Glitch "SYSTEM ONLINE" + MatrixRain
  2. 5×5 fracture grid 3D scatter/reassemble
  3. 8-card 3D stack
  4. 3D carousel
  5. Firefly particle field "ENERGY"
  6. Animated $ counter
  7. MatrixRain + neon "FUTURE"
  8. "MOTION LAB" end card
- **Spec:** 1080×1920, 30fps, 720 kadr, 24.0s, H.264 + AAC 48kHz stereo, ~5.16 MB.
- **Fayl:** `D:\TEYNEX\MotionStudio\App\output\pro_reel.mp4`
- **TEYNEX brendi yo'q.**
- Batafsil: `01_RESEARCH_SOURCES/github_animation_sources.md`, `13_EXPERIMENTS/pro_reel_notes.md`.

---

*Yangilandi: 2026-12-01 · GitHub manbalari va 24s PRO REEL qo'shildi*

---

## 26. PRO REEL V2 — har sahnaga alohida ovoz + transition

Foydalanuvchi: "ovoz effektlar bir xil bo'lib qolgan, davom et".

- **Yangi audio:** `make_proreel_audio.py` → `public/proreel_v2_audio.wav` (24.33s, 48kHz stereo).
- 8 sahna uchun 8 xil qatlam: glitch blips, fracture thuds, card whooshes, carousel whirr, shimmer, counter ticks, matrix chirps, final chord.
- RMS o'lchovi har sahnada farq qilishini tasdiqladi: 0.0675–0.1398.
- **Transition:** `@remotion/transitions` — fade, slide (right/bottom/left/top), 10 kadr.
- **Yangi fayl:** `output/pro_reel_v2.mp4` — 1080×1920, 30fps, 730 kadr, 24.341s, H.264 + AAC, ~5.51 MB.
- TEYNEX brendi yo'q.
- Batafsil: `13_EXPERIMENTS/pro_reel_v2_notes.md`.

---

*Yangilandi: 2026-12-01 · PRO REEL V2 audio + transitions qo'shildi*



## 27. AURA — professional daraja, 30s kinematik mahsulot rejeli

Foydalanuvchi: "yangi darajaga ko't, professional darajasiga chiqish payti kelgandir".

- **Konsep:** xayoliy premium spatial-audio speaker **AURA** — bitta mahsulot, bitta palitra, 8 sahna × ~3.75s.
- **Kod:** `src/remotion/AuraReel.tsx`, kompozitsiya `AURA` (895 kadr).
- **Audio:** `make_aura_audio.py` → `public/aura_audio.wav` — 30s original score: sub drone, Am/F/C/G/Am padlar, arpeggio, sahn chegaralarida impact, whoosh, UI tick, shimmer, final chord.
- **3D:** procedural silindr speaker + metall halqalar + emissive lime ring; `RoomEnvironment` + PMREM refleksiya; key/fill/rim + rangli point light.
- **Framing muammosi hal qilindi:** CSS `scale(2)` kamera framingini buzgan → Canvas native 1080×1920 `dpr={0.75}` ga o'tkazildi; `ProductStage` ga `offsetY` parametri qo'shilib, 4 ta 3D sahnada mahsulot to'liq kadrda.
- **Final fayl:** `output/aura_30s.mp4` — 1080×1920, 30fps, 895 kadr, **29.845s**, H.264 + AAC 48kHz stereo, 8,976,735 bayt (~8.6 MB).
- Render vaqti ~3m25s (concurrency 6x).
- TEYNEX brendi yo'q.
- **Halol cheklov:** audio hali to'liq sintetik (recorded foley emas), app UI statik mockup, mahsulot fotoreal render emas.
- Batafsil: `13_EXPERIMENTS/aura_concept.md` va `13_EXPERIMENTS/aura_render_notes.md`.

---

*Yangilandi: 2026-12-02 · AURA 30s professional kinematik reel render qilindi va tasdiqlandi*



## 28. AURA V2 — kinematik audio engine + photoreal 3D

Foydalanuvchi: "professional darajasiga chiqish payti kelgandir" → keyin "shualarni html da qiliberchi".

### 28.1 Audio: kinematik mix engine
**Fayl:** `make_aura_audio_v2.py` → `public/aura_audio.wav` (29.83s, 48kHz stereo)

Avvalgi audio "bir xil" degan tanqidga javob: endi bu oddiy sintetik emas, **haqiqiy mix zanjiri**:

| Bosqich | Nima qilindi |
|---|---|
| Foley modelling | `foley_impact` (sub body + click transient + air tail), `foley_whoosh` (harakatlanuvchi bandpass + doppler pan), `foley_metal_tick` (inharmonik partial cluster), `foley_whoom_shimmer` |
| Reverb | **Sintetik impulse response**: early reflections + diffuse tail + spectral tilt (havo absorbsiyasi), dekorrelatsiyalangan L/R IR, FFT convolution |
| Bus | 4 ta alohida stem: `bass`, `music`, `foley`, `ui` — har biriga o'z EQ'si (bass uchun 1.35x low, ui uchun 1.22x high) |
| Dynamics | Block-envelope glue compressor → `tanh` soft saturation → DC block → 2 bosqichli peak limiter |
| Space | Haos effekt (11ms) wet signalga |

**O'lchovlar (qayta o'lchovdan keyin):**
- Peak **0.891** (-1.0 dBFS ceiling)
- RMS **0.233**
- **Crest factor 11.6 dB** (avvalgi 15.8 dB — professional aralıkka tushdi)
- **≈ -13.3 LUFS** (kinematik standart)
- Clip: **0 namuna**
- Sahna RMS: 0.209 – 0.277 (bir xil emas, dinamika bor)

### 28.2 3D: photoreal mahsulot
**Fayl:** `src/remotion/AuraReelV2.tsx`, kompozitsiya `AURAV2` (887 kadr)

Avvalgi simple cylinder endi **real mahsulot**:
- **Lathe** geometriya (profil nuqtalari bilan) — yumshoq shoulder/taper, extruded cylinder'da bo'lmaydi
- **Procedural grille normal map** (512px canvas, 32px pitch, radial gradient + highlight lip) — minglab haqiqiy teshik o'rniga bitta texture; mahsulot viz vizual standart usuli
- **Brushed aluminium roughness map** (1024×256, 5200 ta gorizontal streak)
- **Physical material**: clearcoat, reflectivity, envMapIntensity 2.4, emissive light ring (pulse bilan)
- **Studiya yorug'ligi**: ambient + 2 directional + 1 spot + 3 point light, `RoomEnvironment` + PMREM
- **Contact shadow** (radial gradient canvas texture), glass top plate, capacitive halo, weighted base, rubber foot, status LED
- **Interior cavity** mesh (BackSide) — siluet hech qachon "tesh" ko'rinmaydi

### 28.3 HTML motion graphic (foydalanuvchi so'rovi)
**Fayllar:** `html-motion/aura.html` (47KB), `html-motion/Inter.ttf`, `html-motion/aura.wav`

Bitta fayl, build step yo'q, tarmoq yo'q — **ikki marta bosib ochiladi** va darhol o'ynaydi.

**Texnologiya:** CSS 3D transform + SVG data-URI panjara + Canvas 2D radial maydon + Web Audio fayl + bitta rAF clock.

| Sahna | Vaqt | Nima |
|---|---|---|
| 1 SILENCE | 0–3.73s | 3 ta pulsatsiya halqasi, radial glow, "SILENCE" |
| 2 REVEAL | 3.73–7.46s | Mahsulot kirish animatsiyasi (rotateY + blur), AURA harflari ketma-ket |
| 3 MACRO | 7.46–11.19s | Yalang'och metall halqa, raking light sweep, "SPATIAL SOUND" |
| 4 APP | 11.19–14.92s | Telefon mockup: room map, 6 listener, 10 bar EQ, 2 tugma |
| 5 FEATURES | 14.92–18.67s | 3 ta feature karta (lime / cyan / warm) |
| 6 MATERIAL | 18.67–22.42s | Mahsulot aylanadi, rang lime→cyan→warm o'tadi |
| 7 FIELD | 22.42–25.85s | Canvas: 56 radial bar, bloom + core + tip, aylanuvchi sweep halqa |
| 8 AURA | 25.85–29.84s | Logo, tagline, PRE-ORDER CTA |

**UI:** play/pause, restart, timeline seek (8 chapter mark), 8 ta chapter tugmasi, avtomatik yashirinadigan control bar, klaviatura (Space/R/←/→/F fullscreen).

**Tuzatilgan 3 ta xato:**
1. **Stage masshtabi** — `transform: scale()` `transform-origin: top left` bilan emas, margin bilan markazlanadi. Aks holda sahnaning yarimi kadrdan chiqadi.
2. **Audio CORS** — `file://` da `crossOrigin='anonymous'` brauzerni bloklaydi; olib tashlandi.
3. **Animatsiya restart** — `animation: none` + reflow usuli `animation-delay` + `both` fill-mode'ni buzadi. **Clone-and-replace** ishlaydi (`cloneNode(true)` + `replaceChild`). Sahna `on` klassi faqat `showScene` ichida qo'yiladi — aks holda CTA/tagline ko'rinmay qoladi.

### 28.4 Barcha artefaktlar ro'yxati
**Fayl:** `TEYNEX_MOTION_BRAIN/13_EXPERIMENTS/aura_artifacts_registry.md`

9 ta video render, 4 ta audio fayl, 4 ta Remotion komponent, HTML motion graphic to'plami, 7 ta GitHub manba, MIYA bo'limlari, toolchain yo'llari, 5 ta ochiq cheklov va 6 ta darslik — hammasi bitta ro'yxatda.

---

---

## 29. GitHub Artifact Vault — audit, research va yaratish (2026-12-02)

Foydalanuvchi so'rovi: professional video yaratishda animatsiyani har safar noladan yozmaslik uchun GitHub artifact kutubxonasi yig'ish. Tartib: **audit → research → ArtifactVault → tasdiq → integratsiya**.

### 29.1 Beshta asosiy repository natijasi

| Repo | Litsenziya | Holat | Xulosa |
|---|---|---|---|
| `GovinduSasanka/opus-motion-library` | MIT | **VERIFY qilindi** | 616 motion + 97 transition + 148 style + 33 retsept. React 19 / Remotion 4 / R3F 9 / zod 4.6.7 — TEYNEX stack'ga deyarli bir xil. **Eng yaxshi manba.** Klonlandi. |
| `degueba/onda` | MIT | REVIEWED | 70 komponent + 18 transition, "source you own". **zod 3 ↔ TEYNEX zod 4 farqi** — moslash kerak. Klonlandi. |
| `reactvideoeditor/remotion-templates` | **yo'q** | **REJECTED** | README'da "MIT" yozilgan, lekin LICENSE fayli 404, API `license: null`. Repo 70 KB — 81 ta template kodi yo'q. Olinmadi. |
| `ssuuppeerrmmaann/remotion-graphic-templates` | MIT | REVIEWED | 201+ scene, 16 kategoriya. React 18 / R3F 8 / three 0.160 — versiya farqi. Klonlandi. |
| `jaydickinson/free-gsap-effects` | MIT | **VERIFY qilindi** | 10 effect + 11 UI + 8 template = 29 demo, `START-HERE-AI.md` brieflari bor. Klonlandi. |

### 29.2 Qo'shimcha topilgan kuchli manbalar

`pmndrs/drei` (MIT, 10.2k⭐), `pmndrs/postprocessing` (**Zlib**, 3k⭐), `pmndrs/gltfjsx` (MIT), `airbnb/lottie-web` (MIT), `lucide-icons/lucide` (ISC), `google/fonts` (OFL), `three.js` (MIT, allaqachon o'rnatilgan). Qidiruvda chiqqan **AGPL-3.0** repo'lar (movie-narrator, ffmate) olinmadi.

### 29.3 Yaratilgan ArtifactVault

**Yo'l:** `D:\TEYNEX\MotionStudio\ArtifactVault\`

To'liq papka tuzilmasi + 4 ta boshqaruv hujjati: `README.md`, `INDEX.md` (15 resurs uchun nom/manba/vazifa/texnologiya/litsenziya/moslik/o'rnatish/namuna/holat), `SOURCES.md`, `LICENSE_REPORT.md`.

Klonlangan 4 repo: `Remotion-Templates/{opus-motion-library, onda, remotion-graphic-templates}`, `GSAP-Presets/free-gsap-effects`. Barchasi `--depth 1`, D diskda, lifecycle install scriptlari **yo'q** (tekshirildi, hech qanday script ishga tushirilmadi).

**8 ta demo — TUGALLANDI**: alohida Remotion loyihasi `ArtifactVault/Benchmarks/demo-project/` (App'ga tegilmadi). 1080×1920 / 30fps / 90 frame / H.264. Product Reveal, Logo Reveal, Kinetic Type, Liquid Wipe, Smartphone Showcase, SaaS Promo, Particle Logo, Premium Tech Ad. Yakuniy videolar `ArtifactVault/Demos/output/`, preview'lar `Demos/preview/`, `manifest.json` — **8/8 FFprobe bilan tasdiqlandi**. Eslatma: demo kodlari mustaqil yozilgan (klonlangan kutubxona kodi ishlatilmagan), shuning uchun kutubxonalar REVIEWED holatida qoladi. Tuzatilgan xato: Remotion composition ID underscore qabul qilmaydi (`demo01-productreveal` shakli ishlaydi).

### 29.4 Muhim qoida

**Asosiy ilova (`App/`) o'zgartirilmadi.** `package.json`, dependency'lar, MCP/skill konfiguratsiyalari — hammasi oldingidek. Integratsiya taklifi `INDEX.md` oxirida; **foydalanuvchi tasdiqigacha kiritilmaydi**. Hech bir artifact "render testi o'tdi" degan ma'noda VERIFIED emas — faqat manba/kod/litsenziya tekshirildi.

---

*Yangilandi: 2026-12-02 · AURA V2 audio engine + photoreal 3D + HTML motion graphic + GitHub Artifact Vault audit/research*

