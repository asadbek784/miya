# LICENSE REPORT — TEYNEX Artifact Vault

Tuzilgan: 2026-12-02 | Qoida: MIT/Apache-2.0/BSD/Zlib/ISC/OFL — alohida qayd etiladi;
GPL/copyleft — ro'yxatga olinadi, AVTOMATIK integratsiya qilinmaydi;
litsenziyasi noma'lum — katalogga kiritilmaydi va ishlatilmaydi.

---

## A. PERMISSIVE — integratsiya mumkin (tasdiq bilan)

| Resurs | SPDX | LICENSE fayli | Izoh |
|---|---|---|---|
| opus-motion-library | **MIT** | ✅ bor | Kompyuterga ko'paytirish, o'zgartirish, tijorat ruxsat |
| onda | **MIT** | ✅ bor | Kod MIT; **Onda nomi/logosi himoyalangan** — fork'ni Onda brendi bilan tarqatish taqiqlanadi |
| remotion-scenes (+ fork) | **MIT** | ✅ bor | To'liq erkin |
| remotion-templates (RVE) | **MIT (README)** | ❌ YO'Q | Litsenziya faqat README matnida e'lon qilingan — qarang "C. Noma'lum" |
| free-gsap-effects | **MIT** | ✅ bor | Attribution shart emas (link qadrlanadi) |
| RenderComp/free-remotion-templates | **MIT** | ✅ bor | — |
| instavar/remotion-templates | **MIT** | API tasdiqladi | — |
| pmndrs/drei | **MIT** | API tasdiqladi | — |
| motiondivision/motion | **MIT** | API tasdiqladi | — |
| motion-canvas | **MIT** | API tasdiqladi | — |
| airbnb/lottie-web | **MIT** | API tasdiqladi | — |
| PavelDoGreat/WebGL-Fluid-Simulation | **MIT** | API tasdiqladi | — |
| theatre-js/theatre | **Apache-2.0** | API tasdiqladi | Patent klauzuli bor — permissive |
| pmndrs/postprocessing | **Zlib** | API tasdiqladi | MIT ga yaqin, kommersiya erkin |
| lucide-icons/lucide | **ISC** | ✅ bor | GitHub API `NOASSERTION` ko'rsatadi, ammo LICENSE fayli ISC |
| libass/libass | **ISC** | API tasdiqladi | — |
| tailwindlabs/tailwindcss | **MIT** | API tasdiqladi | — |

## B. MAVJUD YADRO KUTUBXONALARI (App'da o'rnatilgan, alohida litsenziyalar)

| Kutubxona | Litsenziya | Holat |
|---|---|---|
| **remotion** | **Remotion License** (MIT emas) | `node_modules/remotion/LICENSE.md` o'qildi: **Free License** — shaxslar, ≤3 xodimli tijorat tashkiloti, notijorat va baholash uchun bepul (kommersiya video yaratishga ruxsat). **Company License** — undan katta tijorat tashkiloti uchun shart (remotion.dev/docs/license/pricing). Remotion kodini sotish/relicense qilish taqiqlanadi. **TEYNEX yuridik holatini foydalanuvchi aniqlashi kerak.** |
| **gsap** | **GreenSock no-charge license** (MIT emas) | Barcha pluginlar bepul, commercial ruxsat bor. GitHub API `license: null`. |
| **FFmpeg** | **GPL / LGPL** | Faqat CLI binary sifatida ishlatilmoqda (`@ffmpeg-installer`); App kodi FFmpeg kodini kopyalamaydi → copyleft tarqalish tug'maydi. |
| three | MIT | ✅ |
| react / react-dom | MIT | ✅ |
| electron | MIT | ✅ |
| zod | MIT | ✅ |
| vite, typescript, culori | MIT / Apache-2.0 | ✅ |
| remotion-bits | MIT | ✅ |
| better-sqlite3 | MIT (native build) | ✅ devDependencies |

## C. NOMA'LUM / ARALASH — kiritilmaydi yoki cheklanadi

| Resurs | Holat | Qaror |
|---|---|---|
| **reactvideoeditor/remotion-templates** | LICENSE fayli yo'q, GitHub API `license: null`; README'da "All templates ... MIT License" yozilgan | **Shartli qabul — FOYDALANUVCHI TASDIQLADI (2026-12-02):** "shartli ishlatish" qarori. Vault doirasida REVIEWED sifatida saqlanadi, demo'larda nusxa ko'rinishida ishlatiladi, sabt manbasi shu faylda qayd etiladi. App integratsiyasida alohida qayta tasdiq talab qilinadi. |
| **google/fonts** | Repo darajasida LICENSE yo'q; har bir shrift alohida (OFL 1.1 / Apache 2.0) | **Per-font tekshiruv shart** — faqat OFL shriftlar olinadi. To'liq clone qilinmaydi. |
| **KhronosGroup/glTF-Sample-Assets** | Repo darajasida LICENSE yo'q; assetlar aralash | **REJECTED (hozircha)** — per-asset tekshiruvdan keyin qayta ko'riladi. |
| **greensock/GSAP** | API `license: null` (maxsus "no-charge" litsenziya) | Mavjud yadro — qarang B bo'limi. |
| shadertoy materiallari | Har bir post alohida litsenziyaga ega | **Kiritilmaydi** — litsenziyasi noma'lum bo'lsa. |

## D. REJECTED — rad etilgan (sababi bilan)

| Resurs | Sabab |
|---|---|
| ali-abassi/remotion-templates | Litsenziya e'lon qilmagan (`license: null`) |
| cschmertz/rawtherapee-film-looks | Litsenziya e'lon qilmagan |
| flashpack-app/app | Litsenziya e'lon qilmagan |
| MeisheSDK1/Video-Filter-SDK | Litsenziya e'lon qilmagan |
| nctype/aviutl2_script_FilmPrintLUT | MIT, lekin AviUtl2'ga bog'langan — TEYNEX stack'iga mos kelmaydi |
| arraypress/swift-video-grade | MIT, lekin Swift/macOS — mos kelmaydi |
| fluent-ffmpeg/node-fluent-ffmpeg | MIT, lekin **archived** — xavfsizlik/saqlanish sababli integratsiya qilinmaydi |

## E. COPLYLEFT / GPL — ro'yxatga olingan, integratsiya QILINMAYDI

| Resurs | Litsenziya | Izoh |
|---|---|---|
| FFmpeg | GPL-2.0/LGPL-2.1 | Hozircha FAQAT binary (CLI) — kod kopyalanmaydi. Agar App ichida FFmpeg kodiga bog'langan kutubxona kiritilsa → yuridik maslahat kerak. |
| Kino / Shotcut / Olive / Gyroflow | GPL-3.0 | Qidiruvda uchradi → **integratsiya qilinmaydi**, faqat reference. |
| Boshqa copyleft (LGPL kutubxonalar) | LGPL | Avtomatik ulanmaydi; dinamik ulanish holatida ham tasdiq talab qilinadi. |

## F. Xavfsizlik tekshiruvi (qoidalarga muvofiq)

- ✅ O'rnatuvchi script ishga tushirilmadi — faqat `git clone --depth 1` + o'qish.
- ✅ API kalitlari / token / maxfiy ma'lumot repository'ga yozilmadi.
- ✅ Mavjud fayllar o'chirilmadi yoki ustidan yozilmadi.
- ✅ Bir xil kutubxona takroran yuklanmadi (fork → parent birlashtirildi).
- ✅ Katta fayllar D: diskda (`ArtifactVault\_sources\`, jami ~121 MB).
- ⚠️ `App\package.json` va dependency'lar O'ZGARTIRILMADI (tasdiq kutilmoqda).
- ⚠️ MCP / provider / model / skill konfiguratsiya fayllariga tegilmadi.

## G. Litsenziya bo'yicha qisqa xulosa

- **To'liq erkin (MIT/Apache/BSD/Zlib/ISC):** 15+ resurs — asosiy ombor shu.
- **Permissive, lekin maxsus shart:** Remotion (kompaniya miqyosi), GSAP (no-charge), Onda brendi, google/fonts (per-font).
- **Copyleft/GPL:** faqat FFmpeg (mavjud, CLI) — kodga kiritilmaydi.
- **Noma'lum → rad etilgan:** 7+ resurs (ro'yxat D bo'limida).
