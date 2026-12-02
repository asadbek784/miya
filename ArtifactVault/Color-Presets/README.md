# Color-Presets — LUT va rang presetlari

## Holat: ishonchli manba topilmadi (keyingi bosqich qidiruvi)

GitHub bo'yicha qidiruv natijalari (2026-12-02) — barchasi rad etildi:

| Resurs | Litsenziya | Qaror |
|---|---|---|
| cschmertz/rawtherapee-film-looks | yo'q | REJECTED (litsenziya noma'lum) |
| flashpack-app/app | yo'q | REJECTED |
| MeisheSDK1/Video-Filter-SDK | yo'q | REJECTED |
| arraypress/swift-video-grade | MIT | REJECTED (Swift/macOS — mos emas) |
| nctype/aviutl2_script_FilmPrintLUT | MIT | REJECTED (AviUtl2'ga bog'langan) |

## Mavjud yechim (App ichida)
- `culori@4` — App'da o'rnatilgan (**VERIFIED**): rang konversiyasi, interpolate, gradient hisobi.
- Remotion CSS filter'lar: `filter: contrast() saturate() hue-rotate()` — LUT'siz grade.
- FFmpeg bilan: `colorchannelmixer`, `curves`, `eq` filtrlari → keyingi bosqichda sinov.

## Keyingi qadam
1. CC0 / Apache litsenziyali LUT to'plamlarini qidirish (masalan, "film simulation LUT CC0").
2. Tekshirilgandan keyin shu bo'limga yuklash (`*.cube` fayllar).
3. Bir nechta presetni FFmpeg bilan sinab, preview PNG chiqarish.
