# DEEP AI CODE — MIYA (xotira fayli)

> Yaratilgan: 2026-12-02
> Bu — DeepAI Code agentining o'z xotira fayli. Har bir qilingan ish, xato va qoida shu yerga yoziladi.
> Qoida: **o'chirilmaydi, faqat yangilanadi.** Maxfiy kalit/token yozilmaydi.
> Asosiy repo xotirasi: [`MIYA.md`](MIYA.md) va [`MIYA-MASTER.md`](MIYA-MASTER.md)

---

## 1. Qilingan ishlar

### 1.1 Repo to'liq o'qildi (2026-12-02)
- `MIYA.md`, `MIYA-MASTER.md` (29 bo'lim), `ArtifactVault/` — README, INDEX, SOURCES, LICENSE_REPORT, START-HERE, Demos, Benchmarks, AI-Videos, 11 kategoriya README'lari, demo kodlari (`Demos.tsx` 718 q, `Crypto30.tsx` 808 q, `AiTech30.tsx` 735 q, `Root.tsx`).
- Video yasash metodologiya o'rganildi: Remotion/HTML+GSAP komponent, `CONFIG` obyekt, deterministik `rnd()`, `Easing.bezier`/`spring` (linear taqiqlangan), `ActLayer` faqat ko'rinadigan akt render, CRF16 finalize + FFprobe + preview kadrlar bilan ko'z QC.

### 1.2 `nova-pay-promo.html` yaratildi (2026-12-02) — [`nova-pay-promo.html`](nova-pay-promo.html)
NOVA PAY fintech promo — **bitta self-contained HTML fayl**, 1920×1080 virtual stage (viewport'ga transform-scale), 60fps, aynan 30.0s master GSAP timeline.

- **Stack:** GSAP 3.12.5 (CDN) + Google Fonts (Plus Jakarta Sans / Inter / JetBrains Mono) + Web Audio API. Build step yo'q.
- **5 akt:** 1) Kinetic hook "MONEY, REIMAGINED." (masked line reveal, wave halqalar, 6 ambient orb) 2) 3D karta (rotateY −78°→−13°, 2 diagonal specular sweep) + balance counter $0→$24,850.00 + SVG sparkline stroke-dash draw 3) 3 glass feature pill (stagger 0.3s + idle float) 4) 2 notification toast (back.out(1.4) spring + emerald/indigo glow pulse) 5) Logo finale (ring draw, converge implode, CTA) + fade out 29.25–30.0s.
- **`CONFIG` obyekt** — barcha matn, rang, raqamlar, akt vaqtlari, easing'lar bitta joyda.
- **Control bar:** Play/Pause, Replay, mute, `00:00 / 00:30` timer, scrubber (drag → `tl.time()`), "Hide Controls (Record Mode)" (yashiringanda pastki 46px hotspot bilan qaytadi). Klaviatura: Space, R.
- **Ovoz engine (Web Audio, tashqi fayl YO'Q):** sahifa ochilganda `OfflineAudioContext(2, 30s, 48kHz)` bilan butun 30s mix bir marta render qilinadi → `AudioBuffer`. Play bo'lganda `BufferSource.start(0, tl.time())` — frame-aniq sinxron. Zanjir: bus → glue compressor → tanh soft-clip (WaveShaper) → 29.0–29.95 master fade. Psevdo-space: 115ms feedback delay.
- **Lean score (v3, foydalanuvchi talabi bilan tozalangan):** faqat voqea-sinxron tovushlar — 2 hook reveal tick (0.55/0.71s), hook exit whoosh (4.35), impact (5.0), karta whoosh (5.15), shimmer (5.95), sparkline pop (8.85), act2 exit whoosh (12.4), impact (13.0), 3 feature tap (13.15/13.45/13.75), riser (20.6), impact (22.0), 2 chime (22.1, 23.8), toast exit (26.2), impact + logo boom + 4 resolve bell + shimmer (27.0–27.6). Pad progressiyasi: Cm → Abmaj7 → Bb → Eb → Ab → Cm(add9). Sub drone 55Hz (gain 0.085).
- **Sinxron himoyalari:** drift watchdog (har 1s: audio vs `tl.time()` farqi >80ms bo'lsa qayta seek), `visibilitychange` (tab yashirinsa rAF muzlaydi → video+ovoz birga pauza, qaytganda birga davom), scrubber/pauza = ovoz ham to'xtaydi.
- **Detallar:** `Math.random()` YO'Q (seedli `rndFactory`), linear easing yo'q (power4/expo/back/sine/power2.inOut faqat yordamchi), fade aynan 30.0s da tugaydi.

### 1.3 Fon (background) tizimi qo'shildi (2026-12-02, "orqa fonlar bilan ishlashni o'rgan")
- **`CONFIG.background`** — 4 aurora blob (indigo/emerald/chmoviy radial-gradient, size/x/y), 4 ta akt-mood (indigo `a` / emerald `b` qanday kuchsizlikda bo'lishi).
- **Qatlamlar (z):** `#bg` (bloklar + mood + dot-grid) → aktlar → `#grain` (SVG feTurbulence, opacity .05) → `#vignette` → `#fade`.
- Blob drift: har biri 7.5s × yoyo × repeat 3 = **aynan 30s** — timeline uzunligi o'zgarmaydi.
- Mood o'tishlari akt boshlanishida (5/13/22/27s) `sine.inOut` 1.2s bilan: act2 → indigo, act3 → emerald, act4 → indigo, act5 → balans.
- Dot-grid: `radial-gradient` 1px nuqtalar + `mask-image` radial fade (GPU'ga yengil).
- QC: t=9.2s da mood indigo 0.52 / emerald 0.2 ✓, blob 4 ta ✓, `tl.duration()` hali ham 30.0 ✓, skrinshot tasdiqlandi.

### 1.4 QC natijalari (hamkor brauzerda tekshirildi)
- `tl.duration()` = **30.0** aynan; boot holat: paused, t=0.
- Ovoz buffer: 30.0s, 2 kanal; peak'lar: impact5s 0.93, finale27s 0.84, ding22s 0.40, taps13s 0.45, pad 0.43, fadeEnd 0.015 (fade ishlaydi).
- Akt 3 vizual tasdiqlandi (glass pill'lar, gradient ikon tile'lar, timer/scrubber sinxron). Console xatosiz. GSAP + shriftlar CDN 200.

---

## 2. Xatolar va yechimlar (takrorlanmasligi uchun)

| # | Xato | Sabab | Yechim / qoida |
|---|---|---|---|
| 1 | `html_preview` "page did not finish loading within 20 seconds" (2 marta) | Headless browser CDN (Google Fonts + gsap) yuklashni 20s ichida tugatmadi | CDN-heavy sahifalarni `html_preview` bilan emas, **lokal HTTP server + `preview_open`/`preview_navigate` bilan** tekshirish |
| 2 | `python -m http.server` → curl 000 (connection refused) | Git Bash `python` WindowsApps shim'ga tushyapti | To'liq yo'l ishlatish: `C:\Users\AliCom\AppData\Local\Programs\Python\Python312\python.exe` |
| 3 | Stage `scale(0)` | Tab ko'rinmas holatda `innerWidth = 0` | `fitStage()` resize'da qayta hisoblaydi; QC'da tabni visible ochish yoki manual scale qo'yish |
| 4 | `preview_evaluate` 15s timeout (awaitPromise bilan) | Tab yashirin — CDP/rAF throttle | `awaitPromise:false` bilan qayta urinish yoki tabni oldin visible qilish |
| 5 | Ovoz "bir xil/jam bo'lib qoldi" — birinchi versiyada 16 ta arpeggio + 8 tick + 2 shimmer | Ortiqcha qatlamlar | **Foydalanuvchi talabi:** ovoz lean bo'lsin — faqat ekrandagi voqeadagina tovush chiqsin ("ovozi joy-joyida ishlasin") |
| 6 | Audio/video desinxron xavfi tab yashirinsa | rAF to'xtaydi, AudioContext davom etyapti | `visibilitychange` pauza/resume + drift watchdog (har 1s, >80ms → re-seek) |
| 7 | GSAP timeline tabiiy tugagach `paused:false, time:30` qoladi | Normal xulq (xato emas) | Play bosilsa `progress()===1` → `restart()` |

---

## 3. Qoidalar (shu loyihada qat'iy)

1. **Determinizm:** `Math.random()` ishlatilmaydi — audio noise va har qanday tasodif seedli funksiya bilan.
2. **Easing:** asosiy animatsiyalarda linear YO'Q — `power4.out`, `expo.out`, `back.out(1.4)`, `power3.in` (exit), `sine.inOut` (idle/ambient), `power2.inOut` (sweep/draw).
3. **Sinxron:** ovoz ekrandagi voqea vaqtida exactly schedule qilinadi; playback har doim `tl.time()` offset'dan boshlanadi.
4. **Lean audio:** har bir tovush ekrandagi aniq voqea bilan bog'langan bo'lsin; fon qatlamlari (drone/pad) past gain'da; "chiqib ketgan" ovoz toifasidagi narsalarni qayta ishga tushirishdan oldin olib tashlash.
5. **Sahifa oxiri:** fade aynan timeline oxiri (30.0s) da tugashi shart — `tl.duration()` tekshiriladi.
6. **Tashqi resurslar:** faqat CDN (gsap) + Google Fonts; audio/video fayl yo'q — hammasi kod ichida.
7. **Har bir yangi ish shu faylga yoziladi** — xato bo'lsa 2-bo'lim jadvalga.
8. **Fon qatlamlari:** drift tween'lari `duration × (repeat+1) = 30s` qilib hisoblanadi — aks holda master timeline 30.0 dan uzayib ketadi.
9. **Fon uchun `filter: blur()` ishlatilmasin** — katta radiusli `radial-gradient(... transparent 62%)` yetarli va GPU uchun arzon.

---

## 4. Artefaktlar

| Fayl | Nima | Holat |
|---|---|---|
| [`nova-pay-promo.html`](nova-pay-promo.html) | NOVA PAY 30s promo (video+ovoz+fon tizimi, self-contained) | ✅ TUGADI, QC o'tdi (2026-12-02) |
| Lokal server | `python -m http.server 8791` → `http://127.0.0.1:8791/nova-pay-promo.html` | Sessiya uchun vaqtinchalik |

## 5. Keyingi qadamlar (taklif)

1. Voiceover (TTS yoki real ovoz) — hozirgi mix instrumental; xohlasak 2.7–5.0s oralig'iga voice tag qo'shiladi.
2. MP4 eksport: brauzerda Record Mode (controls yashirin) + 1080p 60fps screen recording, yoki Playwright/ffmpeg kadrlar orqali render (repo `finalize.ps1` andozasi bo'yicha CRF16 + faststart).
3. Yana bir lean audit: pad gain'ini mutlaqo minimallashtirish varianti.

---

*Oxirgi yangilanish: 2026-12-02 · nova-pay-promo.html (video+ovoz) tugadi, QC o'tdi*

---

## 6. MP4 render (2026-12-02, sessiya 2)

- **Haqiqiy video yaratildi:** `renders/nova-pay-promo-1920x1080-60fps.mp4` (gitignored, lokal) — 1920×1080, 60 fps, 30.02 s, H.264 (CRF16, yuv420p, faststart) + AAC 48 kHz stereo, 13.9 MB.
- **Render skripti:** [`tools/render-nova-pay.mjs`](tools/render-nova-pay.mjs) — headless Chromium, har kadrda `tl.time(i/60)` + JPEG q100 → ffmpeg pipe; audio sahifadagi `OfflineAudioContext` buferidan (s16le) olinadi.
- **QC:** duration 30.0 ✓, 1800 kadr ✓, audio mean −14.7 dB / max −0.7 dB (sokin emas) ✓, t=9s karta+balans ✓, t=24s toast'lar ✓.

### 6.1 Xatolar va yechimlar (sessiya 2)
| # | Xato | Sabab | Yechim |
|---|---|---|---|
| 8 | `waitForFunction` 180s timeout | Qaytarilgan GSAP timeline obyekti serializatsiya qilinmadi | Predikat `!!(...)` boolean qaytaradi |
| 9 | `page.evaluate(tl.time)` osilib qoladi | `tl.time()` timeline qaytaradi → circular | `t => { window.__tl.time(t); }` (qaytarmaydi) |
| 10 | PNG screenshot ~2 s/kadr (1800 kadr ≈ 1 soat) | PNG siqish sekin | JPEG q100 (~0.15 s/kadr), render ~5 min |
| 11 | Render `frame 0` dan keyin ko'rinmadi | #9 bilan bir xil sabab | #9 tuzatildi |

### 6.2 Keyingi ish (taklif)
- Ovozli voiceover (TTS) — hozircha mix instrumental.
- Ko'p shablon/variant: ArtifactVault'dagi Remotion/GitHub manbalaridan tanlab, har biri alohida tekshiruv bilan.
