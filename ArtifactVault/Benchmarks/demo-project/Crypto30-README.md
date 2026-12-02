# Crypto30 — 30s · 60fps · 1920×1080 motion graphics (Remotion)

## Holat: ✅ TUGADI (2026-12-02)
- Render: `output\crypto30-kripto.mp4` — 1800/1800 frame, **8.56 MB**, H.264/CRF16
- Preview: `output\crypto30-preview-12s.png` (Akt 2) + `crypto30-preview-24s.png` (Akt 4 flash)
- QC: 12s da kandl `+12.84%` yozuviga chiqib ketgan → tuzatildi (balandlik 1.6→1.15), qayta render, ffmpeg kadri bilan tasdiqlandi
- typecheck: 0 xato

## Tuzilma: 5 akt

| Akt | Vaqt | Kontent |
|---|---|---|
| 1 | 0–5s | Hook & title reveal — "BOZOR / TIMING" + sparkline chizilishi |
| 2 | 5–13s | Kontext — 3 ta qator (stagger) + BTC/USDT kandl chart progressiv chiziladi |
| 3 | 13–22s | 3 ta feature card (staggered): Real-time Charts → Smart Alerts → Risk Control |
| 4 | 22–27s | Fokal highlight — sfera + "EDGE" + zarba halqalari + lime flash |
| 5 | 27–30s | Brand outro — TEYNEX + light sweep + CTA "RO'YXATDAN O'TISH" |

## Fayllar

- **Komponent:** `src/demos/Crypto30.tsx` — barcha matn/rang/vaqt `CONFIG` obyektida (yukoriroqda)
- **Ro'yxat:** `src/Root.tsx` — `<Composition id="crypto30-kripto" durationInFrames={1800} fps={60} width={1920} height={1080} />`

## Tahrirlash (CONFIG)

`Crypto30.tsx` boshidagi `CONFIG` obyektini o'zgartiring:

```ts
const CONFIG = {
  colors: { bg, ink, dim, up, down, gold },   // ranglar
  texts: {
    titleTop, titleBottom,                    // Akt 1 sarlavha
    context: [...],                           // Akt 2 qatorlar
    features: [{icon,title,desc}, ...],       // Akt 3 kartalar
    highlight,                                // Akt 4 asosiy so'z
    brand, brandSub, cta, price, pair,        // Akt 5 + chart
  },
  acts: { hook:[0,5], context:[5,13], ... },  // akt vaqtlari (soniya)
};
```

## Ishga tushirish

```powershell
cd D:\TEYNEX\MotionStudio\ArtifactVault\Benchmarks\demo-project

# Remotion Studio (canli preview — 60fps timeline)
npm run studio
# → crypto30-kripto kompozitsiyasini tanlang

# Bitta frame render (sinov — Angeluz qoidasi)
node node_modules\@remotion\cli\remotion-cli.js still src/index.ts crypto30-kripto out\test.png --frame=540
```

## Export

```powershell
# To'liq video (Remotion FFmpeg bilan)
node node_modules\@remotion\cli\remotion-cli.js render src/index.ts crypto30-kripto out\crypto30-kripto.mp4 --codec=h264 --crf=16 --pixel-format=yuv420p
```

- **Natija:** 1920×1080, 60 FPS, 30s (1800 frame), H.264/CRF16
- **Yakuniy qayta kodlash** (kerak bo'lsa): `D:\TEYNEX\VideoStudio\node_modules\@ffmpeg-installer\win32-x64\ffmpeg.exe` bilan — `Demos\finalize.ps1` andozasi kabi

## Eslatmalar

- `Math.random` ishlatilmaydi (deterministik `rnd()`) — render har doim bir xil
- Linear easing yo'q: barcha interpolate/spring `Easing.bezier(...)` yoki spring config da
- Akt qatlamlari `ActLayer` orqali crossfade + shartli render (`f < from-2 || f > to+2` → null) — tezlik uchun
- `crypto30-kripto` demo map'dan mustaqil (boshqa 90frame/1080×1920 demo'lardan farqli parametrlar)
