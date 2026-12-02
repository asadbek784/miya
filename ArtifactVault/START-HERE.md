# 📂 START HERE — TEYNEX Artifact Vault

> Bu papka nima va qanday ochiladi — qisqa qo'llanma.
> Barcha yo'llar shu papkadan boshlanadi: `D:\TEYNEX\MotionStudio\ArtifactVault\`

## ⚡ Tez ochish (kim uchun)

| Nima kerak | Qayerga o'ting |
|---|---|
| Umumiy tuzilma va nima bor | `README.md` |
| Barcha artefaktlar ro'yxati (23+) | `INDEX.md` |
| Qaysi repo qayerdan olingan | `SOURCES.md` |
| Litsenziya hisoboti | `LICENSE_REPORT.md` |
| **Tayyor videolar (9 ta demo)** | `Demos\output\` — MP4 larni bosing va o'ynating |
| **30s kripto video (60fps)** | `Benchmarks\demo-project\output\crypto30-kripto.mp4` |
| **AI uchun tayyor pakka** | `Benchmarks\demo-project\crypto30-ai-package.zip` |
| Kod namunalari (demo'lar kodi) | `Benchmarks\demo-project\src\demos\` |
| O'rganilgan kutubxonalar (clone) | `_sources\` |
| Videolar ro'yxati (AI prompt) | `AI-Videos\PROMPTS.md` |

## 🗂 Papkalar

```
ArtifactVault\
├── README.md            ← umumiy ma'lumot
├── START-HERE.md        ← shu fayl
├── INDEX.md             ← barcha artefaktlar katalogi (23+, 9 maydon)
├── SOURCES.md           ← GitHub manbalari
├── LICENSE_REPORT.md    ← litsenziya tahlili (MIT/Apache/BSD/GPL/...)
│
├── Demos\               ← ✅ 9 ta tayyor demo video
│   ├── output\          ← MP4 (1080×1920, 30fps) + manifest.json
│   ├── preview\         ← PNG kadrlar
│   ├── gallery.html     ← brauzerda ko'rish galereyasi
│   ├── serve.mjs        ← lokal server (node serve.mjs → :8931)
│   └── finalize.ps1     ← FFmpeg export skripti
│
├── Benchmarks\          ← Remotion namuna loyihasi
│   └── demo-project\
│       ├── src\demos\   ← barcha demo kodlari (Demos.tsx, Crypto30.tsx)
│       ├── output\      ← crypto30-kripto.mp4 + kadrlar
│       ├── crypto30-ai-package\      ← AI uchun yig'ilgan pakka
│       ├── crypto30-ai-package.zip   ← shu pakka arxivlangan (9 MB)
│       └── Crypto30-README.md        ← 30s video qo'llanmasi
│
├── AI-Videos\           ← AI video promptlari (PROMPTS.md)
├── _sources\            ← o'rganilgan 6 ta GitHub repo (clone, ~122 MB)
│
└── [11 ta bo'lim]       ← Motion-Components, Remotion-Templates, GSAP-Presets,
    (har birida README)    Visual-Effects, Lottie-SVG, Fonts, Color-Presets,
                           Audio-Resources, 3D-Assets, Agent-Skills
```

## 🎬 Videolarni ochish usullari

1. **Eng oson:** `Demos\output\` papkasini oching → MP4 faylni bosing
2. **Galeriya (brauzerda):** terminalda `node Demos\serve.mjs` → `http://127.0.0.1:8931/`
3. **30s kripto video:** `Benchmarks\demo-project\output\crypto30-kripto.mp4`

## 🔧 Kodni ishga tushirish (Remotion)

```powershell
cd D:\TEYNEX\MotionStudio\ArtifactVault\Benchmarks\demo-project
npm run studio        # Remotion Studio (canli preview)
```
Kerakli paketlar allaqachon o'rnatilgan — `npm install` shart emas.

## ⚠️ Muhim qoidalar

- **Litsenziyalar:** MIT/Apache/BSD — erkin; GPL/unknown — faqat o'rganish uchun, kodga kiritilmaydi (`LICENSE_REPORT.md` ga qarang)
- **`_sources\`** — bu clone'lar: ularni o'chirmang/yangilamang, faqat o'qish uchun
- **Videolar (MP4)** — git ga push qilinmaydi (hajm uchun); kod va hujjatlar push qilinadi
- Asosiy ilova `..\App\` — bu vault dan mustaqil, `package.json` ini o'zgartirish mumkin emas

## 📅 Oxirgi yangilanish
2026-12-02 — 9 ta demo + 30s crypto30 video + AI pakka tayyor.
