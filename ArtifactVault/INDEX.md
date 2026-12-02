# INDEX — TEYNEX Artifact Vault katalogi

Yangilangan: 2026-12-02 | Manba: GitHub API + README + `_sources` clone
Holatlar: VERIFIED / REVIEWED / UNVERIFIED / REJECTED (README.md da izohlangan)

---

## BOSQICH 1 — Tekshirilgan 5 ta asosiy repository

### 1. opus-motion-library
- **GitHub:** https://github.com/GovinduSasanka/opus-motion-library
- **Vazifa:** 615+ qayta ishlatiladigan motion (title, chart, lower-third, transition, HUD, 3D, social) + 147 style + 97 transition + 33 retsept; MCP server bilan agentga tayyor.
- **Texnologiya:** Remotion ^4.0.532, React 19, TypeScript, Zod ^4.6.7, three.js, SVG, MCP (Node).
- **Litsenziya:** MIT (LICENSE fayli bor, package.json da `"license":"MIT"`).
- **TEYNEX mosligi:** YUQORI — App'dagi remotion@4.0.548, react@19, zod@4.6.7, three@0.180 bilan to'g'ridan-to'g'ri mos. Peer deps: `@remotion/three, @remotion/noise, @remotion/paths, @remotion/layout-utils, @remotion/media-utils, @remotion/google-fonts, @remotion/player, @remotion/transitions` — App'da yo'q (qo'shish kerak, tasdiq bilan). RTX 3050 uchun og'irlik yo'q (SVG/DOM render, GPU faqat 3D sahnalarda).
- **O'rnatish yo'li:** `ArtifactVault\_sources\opus-motion-library\` (clone bor, 86.6 MB). Integratsiyada: nusxa → `App\src\remotion\components\opus\` yoki MCP ulanadi.
- **Ishlatish namunasi:**
  ```bash
  node _sources/opus-motion-library/cli/mgl.mjs list
  node _sources/opus-motion-library/cli/mgl.mjs suggest "product reveal"
  # MCP: {"mcpServers":{"opus":{"command":"node","args":[".../mcp/server.mjs"]}}}
  ```
- **Holat:** REVIEWED (README, package.json, LICENSE, tuzilma o'qildi; clone qilindi; ishga tushirilmadi)
- **Faollik:** 47★, yaratilgan 2026-10-21, oxirgi push 2026-11-19.

### 2. onda
- **GitHub:** https://github.com/degueba/onda
- **Vazifa:** 70 premium komponent + 18 transition (entrance, interface, graphics, data, scenes, atmosphere, cinematic, media). "Source you own" — CLI faylni loyihaga nusxa oladi, qora quti kutubxona emas.
- **Texnologiya:** Remotion ^4.0.466, React 19, TypeScript, Zod schema har bir komponentda, `npx ondajs add`.
- **Litsenziya:** MIT (kod uchun). **Eslatma:** "Onda" nomi, wordmark va logo MIT kiritilmagan — fork'ni Onda brendi bilan tarqatib bo'lmaydi.
- **TEYNEX mosligi:** YUQORI — Apple/Linear uslubidagi "bir xil motion tili" (SPRING_SMOOTH, DURATION, STAGGER, HOUSE_EZE) premium videolar uchun ideal. Xavf: package.json `zod ^3.23` talab qiladi, App'da zod@4 — nusxa olinadigan komponentlar uchun schema v3→v4 moslashuvi kerak (odatda `z.object` API bir xil ishlaydi). Peer: `@remotion/motion-blur, @remotion/paths, @remotion/media-utils, @remotion/player` — App'da yo'q.
- **O'rnatish yo'li:** `ArtifactVault\_sources\onda\registry\components\<Name>\` (har bir: `<Name>.tsx`, `schema.ts`, `meta.json`, `README.md`) → `App\src\remotion\components\onda\`.
- **Ishlatish namunasi:**
  ```tsx
  import {FadeIn, fadeInSchema} from './components/onda/fade-in/FadeIn';
  <Composition id="MyFade" component={FadeIn} durationInFrames={60}
    fps={30} width={1080} height={1920} schema={fadeInSchema}
    defaultProps={{text: 'Salom'}} />
  ```
- **Holat:** REVIEWED (README, package.json, LICENSE, katalog o'qildi; clone qilindi).
- **Faollik:** 33★, yaratilgan 2026-05-22, oxirgi push 2026-08-07. Katalog: remotion.onda.video.

### 3. remotion-templates (reactvideoeditor)
- **GitHub:** https://github.com/reactvideoeditor/remotion-templates
- **Vazifa:** 81 ta tayyor Remotion template: charts (9), text (9), content (9), background (9), cinematic (9), transition (9), logo & branding (9), intro & outro (9), image & media (9).
- **Texnologiya:** Remotion hooks (`useCurrentFrame`, `interpolate`, `spring`, `useVideoConfig`) — tashqi animatsiya kutubxonasi YO'Q, faqat React + Remotion.
- **Litsenziya:** README'da **MIT** deb e'lon qilingan, lekin **LICENSE fayli yo'q** (GitHub API `license: null`). Ikki marta o'qildi: README bo'limi "License — All templates ... MIT License".
- **TEYNEX mosligi:** YUQORI — nusxa olib ishlatiladigan mustaqil .tsx fayllar, konflikt yo'q. Demo (SaaS Dashboard, Logo Reveal, Typography) uchun birinchi manba.
- **O'rnatish yo'li:** `ArtifactVault\_sources\remotion-templates\templates\*.tsx` → `App\src\remotion\components\rve\`.
- **Ishlatish namunasi:**
  ```tsx
  import LogoGlitchReveal from './components/rve/logo-glitch-reveal';
  <Composition id="Logo" component={LogoGlitchReveal} durationInFrames={90}
    fps={30} width={1080} height={1920} />
  ```
- **Holat:** **REJECTED (integratsiya uchun)** — LICENSE fayli yo'q, GitHub API `license: null`; faqat README'da "MIT" e'loni bor. Foydalanuvchi hali **hech qanday tasdiq bermadi** — yakuniy hisobot undan tasdiq kutilmoqda. Litsenziya xavfi sabab bu repodan kod **hech qayeriga, jumladan demo'larga ham ko'chirilmadi**. _sources da faqat tadqiqot uchun clone saqlanadi. (Agar foydalanuvchi keyinchalik aniq tasdiqlasa, holat REVIEWED ga o'zgartirilishi mumkin.)
- **Faollik:** 310★, 42 fork, yaratilgan 2024-12-02, oxirgi push 2026-04-21.

### 4. remotion-scenes (remotion-graphic-templates fork'i)
- **GitHub (auditi):** https://github.com/ssuuppeerrmmaann/remotion-graphic-templates (fork, 4★)
- **GitHub (asosiy manba):** https://github.com/lifeprompt-team/remotion-scenes (73★, 6 fork) — clone shu asosiy manbadan qilindi (takroriy yuklash yo'q, kontent bir xil, push sana bir xil 2026-02-05).
- **Vazifa:** 201 ta motion graphics sahnasi 16 kategoriya bo'yicha: Text (12), Shape (10), Transition (10), Data (8), Effect (10), UI (10), Logo (10), Background (10), Particle (10), Cinematic (10), Layout (12), Demo (12), List (12), Theme (33), Roller (22), Liquid (10).
- **Texnologiya:** Remotion 4+, React 18, TypeScript, `src/common` (colors, easing, fonts, utils), Showcase komponentlari.
- **Litsenziya:** MIT (LICENSE fayli bor, ikkala repoda ham).
- **TEYNEX mosligi:** O'RTA-YUQORI — keng katalog, lekin React 18 + `@react-three/fiber@8` + `drei@9` talab qiladi; App'da React 19 + fiber 9 → 3D sahnalarda moslashuv kerak. 2D sahnalar (text, liquid, particles) to'g'ridan-to'g'ri ishlaydi.
- **O'rnatish yo'li:** `ArtifactVault\_sources\remotion-scenes\src\scenes\<Category>\` → `App\src\remotion\components\scenes\`.
- **Ishlatish namunasi:**
  ```tsx
  import {TextKinetic} from './components/scenes/TextAnimations';
  <Sequence from={0} durationInFrames={90}><TextKinetic /></Sequence>
  ```
- **Holat:** REVIEWED (README, package.json, LICENSE, tuzilma o'qildi; clone qilindi).
- **Faollik:** parent 73★, oxirgi push 2026-02-05 (eski, lekin barqaror). Live preview: lifeprompt-team.github.io/remotion-scenes.

### 5. free-gsap-effects
- **GitHub:** https://github.com/jaydickinson/free-gsap-effects
- **Vazifa:** 10 ta GSAP effekti (parallax hero, image clip reveal, typewriter, 3D card flip, spotlight background, scroll text highlight...) + 11 ta UI komponent (hamburger, accordion, toggle, stepper, skeleton, tabs...) + 8 ta to'liq sayt template + **agent skill** (`skills/gsap-vault`).
- **Texnologiya:** Vanilla JS + GSAP 3.15 (CDN), ScrollTrigger, `gsap.context()` scoping, framework-agnostic (React/Electron'ga tushadi).
- **Litsenziya:** MIT (LICENSE fayli bor) — shaxsiy va tijorat loyihalar uchun, attribution shart emas.
- **TEYNEX mosligi:** YUQORI — Electron UI animatsiyalari va veb-sahifalar uchun. Remotion ichida emas (DOM/scroll asosida), shuning uchun **GSAP-Presets** bo'limida: App'dagi Electron renderer qismi uchun. Har bir papkada `START-HERE-AI.md` (AI integratsiya brifingi) bor.
- **O'rnatish yo'li:** `ArtifactVault\_sources\free-gsap-effects\<effect>\` (index.html, README.md, START-HERE-AI.md, assets/) → kerakli effekt nusxa olinadi.
- **Ishlatish namunasi:**
  ```html
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/ScrollTrigger.min.js"></script>
  ```
- **Holat:** REVIEWED (README to'liq o'qildi, 29 papka ro'yxati, skills/ ko'rildi, clone qilindi).
- **Faollik:** 9★, yaratilgan 2026-07-05, oxirgi push **2026-11-29** (juda faol).

---

## BOSQICH 2 — Qo'shimcha topilgan resurslar (A–E research)

### A. Professional Motion Components

### 6. RenderComp/free-remotion-templates
- **GitHub:** https://github.com/RenderComp/free-remotion-templates
- **Vazifa:** 50 ta bepul Remotion template (MIT), `src/` + `docs/` + `ASSETS.md`.
- **Texnologiya:** Remotion 4, TypeScript.
- **Litsenziya:** MIT (LICENSE fayli bor — tasdiqlandi).
- **TEYNEX mosligi:** YUQORI — nusxa olinadigan komponentlar.
- **O'rnatish yo'li:** `ArtifactVault\_sources\rendercomp-free-remotion-templates\src\`.
- **Ishlatish namunasi:** `import X from './src/<template>'` (kod o'qilmagan — integratsiyadan oldin o'qiladi).
- **Holat:** UNVERIFIED (clone + LICENSE/tuzilma tekshirildi, kod o'qilmadi)
- **Faollik:** 27★, push 2026-09-07.

### 7. instavar/remotion-templates
- **GitHub:** https://github.com/instavar/remotion-templates
- **Vazifa:** Agent-friendly Remotion template'lari (Codex/Claude Code uchun), MCP topic'lari bilan.
- **Texnologiya:** Remotion, TypeScript.
- **Litsenziya:** MIT (API tasdiqladi).
- **TEYNEX mosligi:** YUQORI — agent bilan ishlash uchun maxsus.
- **O'rnatish yo'li:** clone hali yo'q — kerak bo'lsa `git clone --depth 1`.
- **Ishlatish namunasi:** —
- **Holat:** UNVERIFIED (faqat API metadata)
- **Faollik:** 4★, push 2026-11-10.

### 8. motiondivision/motion (Framer Motion)
- **GitHub:** https://github.com/motiondivision/motion
- **Vazifa:** React/JS uchun zamonaviy animatsiya kutubxonasi (spring, layout animation, gesture) — Electron UI va interaktiv sahnalar uchun.
- **Texnologiya:** React, TypeScript.
- **Litsenziya:** MIT (API tasdiqladi).
- **TEYNEX mosligi:** YUQORI — Electron renderer UI uchun; Remotion ichida emas.
- **O'rnatish yo'li:** `npm i motion` (App'ga qo'shish TASDIQ bilan).
- **Ishlatish namunasi:** `import {motion} from 'motion/react'`
- **Holat:** UNVERIFIED (API metadata)
- **Faollik:** 35 979★, push 2026-12-01 (juda faol).

### 9. theatre-js/theatre
- **GitHub:** https://github.com/theatre-js/theatre
- **Vazifa:** Web uchun motion design editor — keyframe'lar va sahnalarni GUI'da sozlab, kodga yozib olish (R3F/Three bilan ishlaydi).
- **Texnologiya:** TypeScript, Three.js / React Three Fiber.
- **Litsenziya:** Apache-2.0 (API tasdiqladi).
- **TEYNEX mosligi:** O'RTA — uchqunli editor sifatida; Remotion render zanjiriga bevosita kirmaydi. Kelajakda 3D sahnalarni tez sozlash uchun.
- **O'rnatish yo'li:** `npm i @theatre/core @theatre/studio` (keyingi bosqich).
- **Ishlatish namunasi:** `import {getProject} from '@theatre/core'`
- **Holat:** UNVERIFIED (API metadata)
- **Faollik:** 13 212★, oxirgi push **2024-08-14** (2 yil eski — xavfli, lekin barqaror).

### 10. motion-canvas/motion-canvas
- **GitHub:** https://github.com/motion-canvas/motion-canvas
- **Vazifa:** Kod bilan vizual g'oya ifodalash — TypeScript asosidagi animatsiya dvijeniyasi (YouTube kabi kanallar uchun). Remotion alternativasi.
- **Texnologiya:** TypeScript, Canvas, own player/editor.
- **Litsenziya:** MIT (API tasdiqladi).
- **TEYNEX mosligi:** O'RTA — Remotion bilan parallel ishlaydi, ammo Remotion ichiga to'g'ridan-to'g'ri kirmaydi. **Benchmark** sifatida: sahna tuzilishi, timeline, easing yondashuvlarini o'rganish uchun.
- **O'rnatish yo'li:** `Benchmarks/` bo'limida reference sifatida (clone hali yo'q).
- **Ishlatish namunasi:** —
- **Holat:** UNVERIFIED (API metadata)
- **Faollik:** 20 659★, push 2026-07-02.

### B. 3D Product Animation

### 11. pmndrs/drei
- **GitHub:** https://github.com/pmndrs/drei
- **Vazifa:** React Three Fiber uchun yordamchi komponentlar: `Environment` (HDR yorug'lik), `ContactShadows`, `Float`, `MeshTransmissionMaterial` (shisha), `Html`, `Text`, kamera presetlari — 3D mahsulot showcase uchun tayyor yechim.
- **Texnologiya:** React Three Fiber 9, three.js.
- **Litsenziya:** MIT (API tasdiqladi).
- **TEYNEX mosligi:** YUQORI — App'da `@react-three/fiber@9` va `three@0.180` BOR; drei qo'shilsa 3D smartphone showcase, glass/metal material, environment lighting darhol ochiladi. GPU: RTX 3050 6GB uchun `Environment` + `ContactShadows` yengil; blur/transmission material og'ir — cheklash kerak.
- **O'rnatish yo'li:** `npm i @react-three/drei` (TASDIQ bilan) — katta fayl emas.
- **Ishlatish namunasi:**
  ```tsx
  import {Environment, ContactShadows, Float} from '@react-three/drei';
  <Float><mesh>{/* mahsulot */}</mesh></Float>
  <Environment preset="city" />
  <ContactShadows opacity={0.4} scale={10} />
  ```
- **Holat:** UNVERIFIED (API metadata; kod o'qilmadi)
- **Faollik:** 10 219★, push 2026-11-17 (juda faol).

### 12. pmndrs/postprocessing
- **GitHub:** https://github.com/pmndrs/postprocessing
- **Vazifa:** three.js post-processing: Bloom, God Rays, Noise, SMAA, DepthOfField, ChromaticAberration — "premium" ko'rinish uchun asosiy effektlar.
- **Texnologiya:** three.js, WebGL.
- **Litsenziya:** Zlib (API tasdiqladi — permissive, MIT ga yaqin).
- **TEYNEX mosligi:** YUQORI — 3D sahnalarga glow/depth qo'shadi. RTX 3050 6GB: Bloom + SMAA yengil, bir vaqtning o'zida 3–4 effekt cheklanadi (FPS uchun).
- **O'rnatish yo'li:** `npm i postprocessing` (TASDIQ bilan) yoki App'dagi `@react-three/fiber` bilan.
- **Ishlatish namunasi:** `<EffectComposer><Bloom intensity={0.6} /><Noise /></EffectComposer>`
- **Holat:** UNVERIFIED (API metadata)
- **Faollik:** 3 013★, push 2026-11-22.

### 13. KhronosGroup/glTF-Sample-Assets
- **GitHub:** https://github.com/KhronosGroup/glTF-Sample-Assets
- **Vazifa:** glTF formatini ko'rsatuvchi namuna 3D modellari (materiallar, teksturalar, animation).
- **Texnologiya:** glTF/GLB, three.js.
- **Litsenziya:** **Noma'lum/aralash** — repository darajasida LICENSE yo'q (API `license: null`); har bir asset alohida litsenziyaga ega bo'lishi mumkin.
- **TEYNEX mosligi:** O'RTA — namuna uchun yaxshi, ammo **avtomatik yuklab olinmaydi**.
- **O'rnatish yo'li:** `3D-Assets\GLB\` — faqat asset litsenziyasi tekshirilgandan keyin.
- **Ishlatish namunasi:** —
- **Holat:** REJECTED (hozircha) — litsenziyasi noma'lum qismi uchun; kelajakda per-asset tekshiruv bilan qayta ko'riladi.
- **Faollik:** 1 187★, push 2026-11-29.

### C. Shader va Visual Effects

### 14. PavelDoGreat/WebGL-Fluid-Simulation
- **GitHub:** https://github.com/PavelDoGreat/WebGL-Fluid-Simulation
- **Vazifa:** Brauzerda real vaqtli suyuqlik (fluid) simulyatsiyasi — liquid background, interactive fluid effektlari uchun GLSL shader'lari.
- **Texnologiya:** WebGL, GLSL, JavaScript.
- **Litsenziya:** MIT (API tasdiqladi).
- **TEYNEX mosligi:** YUQORI — Liquid Transition / premium background uchun; Remotion'ga canvas sifatida yoki Electron background sifatida. GPU: RTX 3050 uchun 1080×1920 da yengil (simulyatsiya kichik grid'da).
- **O'rnatish yo'li:** `Visual-Effects\Liquid\` (clone hali yo'q — kerak bo'lsa yuklanadi).
- **Ishlatish namunasi:** `WebGL-Fluid-Simulation/index.html` → brauzerda ochib ko'rish.
- **Holat:** UNVERIFIED (API metadata)
- **Faollik:** 16 982★, push 2024-11-12 (barqaror, eski).

### 15. GLSL / shader manbalari (umumiy)
- **Manba:** three.js examples (`mrdoob/three.js` — MIT), bookofshaders.com (kod nusxalanadi), shadertoy (individual litsenziya — har bir tekshiriladi).
- **Vazifa:** noise, distortion, glow, refraction, procedural texture shader'lari.
- **TEYNEX mosligi:** YUQORI (three.js allaqachon App'da).
- **Holat:** UNVERIFIED — batafsil katalog keyingi bosqichda; noma'lum litsenziyali shadertoy materiallari kiritilmaydi.

### D. Video Editing va Compositing

### 16. fluent-ffmpeg/node-fluent-ffmpeg
- **GitHub:** https://github.com/fluent-ffmpeg/node-fluent-ffmpeg
- **Vazifa:** FFmpeg uchun Node.js fluent API (trim, concat, overlay, audio sync, subtitle).
- **Texnologiya:** Node.js, FFmpeg binary.
- **Litsenziya:** MIT (API tasdiqladi).
- **TEYNEX mosligi:** O'RTA — **repo ARCHIVED** (oxirgi push 2025-05-22, 418 ochiq issue). Xavfsizlik uchun ishga tushirilmaydi; hozircha App'da to'g'ridan-to'g'ri `child_process` + ffmpeg ishlatilmoqda (mavjud render skriptlari).
- **O'rnatish yo'li:** o'rnatilmaydi (rad etilgan holda saqlanadi).
- **Ishlatish namunasi:** —
- **Holat:** UNVERIFIED + ogohlantirish (archived)
- **Faollik:** 8 226★, push 2025-05-22, archived: ha.

### 17. libass/libass
- **GitHub:** https://github.com/libass/libass
- **Vazifa:** ASS/SSA subtitle renderlovchi — kinematik subtitr animatsiyalari uchun.
- **Texnologiya:** C (native), FFmpeg bilan ishlaydi.
- **Litsenziya:** ISC (API tasdiqladi — permissive).
- **TEYNEX mosligi:** O'RTA — Windows uchun build talab qiladi; Remotion ichida subtitr animatsiyasini React bilan qilish osonroq. Hozircha reference.
- **O'rnatish yo'li:** o'rnatilmaydi (hozircha).
- **Ishlatish namunasi:** `ffmpeg -vf "ass=subs.ass"` (agar build bo'lsa)
- **Holat:** UNVERIFIED (API metadata)
- **Faollik:** 1 214★, push 2026-11-21.

### E. Tayyor dizayn resurslari

### 18. airbnb/lottie-web
- **GitHub:** https://github.com/airbnb/lottie-web
- **Vazifa:** After Effects animatsiyalarini (.json) web'da render qilish — Lottie fayllari uchun asosiy renderer.
- **Texnologiya:** JavaScript, SVG/Canvas.
- **Litsenziya:** MIT (API tasdiqladi).
- **TEYNEX mosligi:** YUQORI — Remotion'da `@remotion/lottie` bilan yoki Electron UI'da. Lottie fayllari alohida litsenziyaga ega (har biri tekshiriladi).
- **O'rnatish yo'li:** `Lottie-SVG\` (clone hali yo'q); npm: `lottie-web`.
- **Ishlatish namunasi:** `lottie.loadAnimation({container, path:'anim.json', renderer:'svg'})`
- **Holat:** UNVERIFIED (API metadata)
- **Faollik:** 32 757★, push 2025-09-01.

### 19. lucide-icons/lucide
- **GitHub:** https://github.com/lucide-icons/lucide
- **Vazifa:** 2000+ vektor ikon — SaaS dashboard demo, UI sahnalari uchun.
- **Texnologiya:** SVG, React/Vue paketlari.
- **Litsenziya:** ISC (repo LICENSE fayli bor; GitHub API `NOASSERTION` ko'rsatadi — LICENSE fayli o'qildi, permissive).
- **TEYNEX mosligi:** YUQORI — SVG sifatida Remotion'ga to'g'ridan-to'g'ri tushadi.
- **O'rnatish yo'li:** `npm i lucide-react` yoki SVG fayllarni `Motion-Components\UI-Motion\` ga nusxa olish.
- **Ishlatish namunasi:** `<Icon size={48} strokeWidth={1.5} />`
- **Holat:** UNVERIFIED (API metadata + LICENSE mavjudligi)
- **Faollik:** 26 197★, push 2026-12-01 (juda faol).

### 20. google/fonts
- **GitHub:** https://github.com/google/fonts
- **Vazifa:** Barcha Google Fonts shriftlari (OFL/Apache) — Space Grotesk, Inter, Manrope va boshqalar.
- **Texnologiya:** OTF/TTF/WOFF2.
- **Litsenziya:** **Har bir shrift alohida** (asosan OFL 1.1). Repository darajasida LICENSE yo'q (API `license: null`).
- **TEYNEX mosligi:** YUQORI — Remotion'da `@remotion/google-fonts` (opus-motion-library peer dep'i) orqali.
- **O'rnatish yo'li:** `Fonts\` — faqat kerakli shrift nusxa olinadi (katta repo, to'liq clone qilinmaydi).
- **Ishlatish namunasi:** `import {SpaceGrotesk} from '@remotion/google-fonts/SpaceGrotesk'`
- **Holat:** UNVERIFIED (API metadata) + per-font litsenziya tekshiruvi shart.
- **Faollik:** 20 831★, push 2026-12-02 (juda faol).

### 21. GSAP (rasmiy)
- **GitHub:** https://github.com/greensock/GSAP
- **Vazifa:** Yuqori samarali JS animatsiya kutubxonasi (barcha pluginlar bepul) — App'da allaqachon ishlatilmoqda.
- **Texnologiya:** JavaScript, ScrollTrigger, SVG.
- **Litsenziya:** GreenSock "no-charge" litsenziyasi (API `license: null`; GSAP 3.15 bepul, commercial ruxsat bor). MIT EMAS — alohida qayd etiladi.
- **TEYNEX mosligi:** YUQORI — App'da `gsap@3.15.1` o'rnatilgan va render'larda ishlatilgan.
- **O'rnatish yo'li:** App'da bor (`node_modules\gsap`).
- **Ishlatish namunasi:** `gsap.to(el, {x:100, duration:1, ease:'power3.out'})`
- **Holat:** VERIFIED (App render'larida ishlatildi: TEYNEX30, MOTIONLAB, PROREEL, AURA)
- **Faollik:** 31 647★, push 2026-11-04.

### Agent-Skills

### 22. skills/gsap-vault (free-gsap-effects ichida)
- **GitHub:** https://github.com/jaydickinson/free-gsap-effects/tree/main/skills/gsap-vault
- **Vazifa:** Agent uchun SKILL.md + catalog.md — 407 ta GSAP Vault mahsulotini biladi, bepul olanlarni to'g'ridan-to'g'ri o'rnatadi, integratsiya qoidalarini olib yuradi.
- **Texnologiya:** Markdown skill (Claude/Cursor/Codex formati).
- **Litsenziya:** MIT (repo doirasida).
- **TEYNEX mosligi:** YUQORI — `Agent-Skills\` bo'limiga nusxa olinadi, agent sessiyasiga yuklanadi.
- **O'rnatish yo'li:** `ArtifactVault\_sources\free-gsap-effects\skills\gsap-vault\` → `Agent-Skills\gsap-vault\`.
- **Ishlatish namunasi:** `npx skills add jaydickinson/free-gsap-effects` yoki SKILL.md ni qo'lda yuklash.
- **Holat:** REVIEWED (papka tuzilmasi ko'rildi: SKILL.md + catalog.md)
- **Faollik:** repo 2026-11-29 da yangilangan.

### 23. opus-motion-library MCP
- **GitHub:** https://github.com/GovinduSasanka/opus-motion-library/tree/main/mcp
- **Vazifa:** `node mcp/server.mjs` — agentga katalogni qidirish/tavsiya qilish (suggest, list, render).
- **Texnologiya:** Node.js, @modelcontextprotocol/sdk.
- **Litsenziya:** MIT.
- **TEYNEX mosligi:** YUQORI — TEYNEX MCP konfiguratsiyasiga qo'shish mumkin (faqat tasdiq bilan, konfig fayllarga tegilmaydi).
- **O'rnatish yo'li:** `_sources\opus-motion-library\mcp\server.mjs` (clone bor).
- **Ishlatish namunasi:** `node mcp/server.mjs` → MCP client'ga ulanadi.
- **Holat:** REVIEWED (tuzilma + package.json bin ko'rildi)
- **Faollik:** repo oxirgi push 2026-11-19.

---

## MAVJUD APP KUTUBXONALARI (integratsiya talab qilmaydi)

| Kutubxona | Versiya | Holat | Izoh |
|---|---|---|---|
| remotion | 4.0.548 | **VERIFIED** | TEYNEX30, MOTIONLAB, PROREEL, PROREELV2, AURA, AURAV2 renderlari chiqqan |
| react / react-dom | 19.x | **VERIFIED** | App build ishlayapti |
| three | 0.180.0 | **VERIFIED** | 3D sahnalarda ishlatilgan |
| @react-three/fiber | 9.x | **VERIFIED** | — |
| gsap | 3.15.1 | **VERIFIED** | — |
| zod | 4.6.7 | **VERIFIED** | opus-motion-library bilan mos (peer ^4.6.7) |
| electron | 38.x | **VERIFIED** | Desktop shell |
| vite | 6.x / typescript 5.7 | **VERIFIED** | Build tizimi |
| culori | 4.x | **VERIFIED** | Rang hisobi |
| remotion-bits | 0.2.1 | **VERIFIED** | — |
| @remotion/cli, @remotion/media, @remotion/transitions | 4.x | **VERIFIED** | — |

**App'da YO'Q (integratsiya uchun tasdiq kerak):** `@remotion/three`, `@remotion/noise`, `@remotion/paths`, `@remotion/layout-utils`, `@remotion/media-utils`, `@remotion/google-fonts`, `@remotion/player`, `@remotion/motion-blur`, `@react-three/drei`, `postprocessing`, `motion`, `lottie-web`, `lucide-react`.

---

## RAD ETILGANLAR (REJECTED)

| Resurs | Sabab |
|---|---|
| KhronosGroup/glTF-Sample-Assets | Litsenziyasi noma'lum/aralash (per-asset tekshiruv talab) |
| ali-abassi/remotion-templates | GitHub API `license: null` — litsenziya e'lon qilmagan |
| cschmertz/rawtherapee-film-looks | GitHub API `license: null` |
| MeisheSDK1/Video-Filter-SDK | GitHub API `license: null` + GPL uslubidagi aralash |
| arraypress/swift-video-grade | MIT, lekin Swift/macOS — TEYNEX stackiga mos kelmaydi |
| nctype/aviutl2_script_FilmPrintLUT | MIT, lekin AviUtl2'ga bog'langan — mos emas |
| fluent-ffmpeg/node-fluent-ffmpeg | Archived (integratsiya qilinmaydi, faqat reference) |
| Lottie/animatsiya noma'lum litsenziyali shadertoy materiallari | Litsenziya noma'lum — kiritilmaydi |

---

## ENG FOYDALI 10 TA ARTIFACT (TEYNEX uchun)

| # | Artifact | Litsenziya | Nima beradi | Holat |
|---|---|---|---|---|
| 1 | opus-motion-library | MIT | 615+ motion + MCP agent integratsiyasi | REVIEWED |
| 2 | onda | MIT | 70+ premium komponent, bir xil motion tili, Zod schema | REVIEWED |
| 3 | remotion-scenes | MIT | 201 sahna: text, liquid, particle, cinematic, theme | REVIEWED |
| 4 | remotion-templates (RVE) | MIT (faqat README, LICENSE fayli yo'q) | 81 tayyor template: logo, chart, transition, cinematic | **REJECTED** — tasdiq kutilmoqda |
| 5 | free-gsap-effects | MIT | 10 effekt + 11 UI + 8 template + agent skill | REVIEWED |
| 6 | RenderComp/free-remotion-templates | MIT | 50 qo'shimcha template | UNVERIFIED |
| 7 | pmndrs/drei | MIT | 3D environment, shisha/metal material, shadows | UNVERIFIED |
| 8 | pmndrs/postprocessing | Zlib | Bloom, glow, noise — premium ko'rinish | UNVERIFIED |
| 9 | motiondivision/motion | MIT | Electron UI uchun zamonaviy animatsiya | UNVERIFIED |
| 10 | lucide-icons/lucide | ISC | 2000+ ikon (SaaS demo uchun) | UNVERIFIED |

## ISTIQBOLLI, HALI INTEGRATSIYA QILINMAGAN

- **motion-canvas** (MIT, 20.7k★) — benchmark/editor yondashuvi.
- **theatre** (Apache-2.0, 13.2k★) — 3D sahna sozlash editori.
- **WebGL-Fluid-Simulation** (MIT, 17k★) — liquid background.
- **airbnb/lottie-web** (MIT, 32.8k★) — Lottie renderer.
- **google/fonts** (OFL) — shriftlar (per-font tekshiruv bilan).
- **libass** (ISC) — kinematik subtitr (native build kerak).
- **instavar/remotion-templates** (MIT) — agent-friendly template'lar.
