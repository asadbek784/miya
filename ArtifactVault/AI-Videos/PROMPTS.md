# AI Video — 3 ta prompt (balans to'ldirilgandan keyin ishga tushirish uchun)

**Holat:** ⏸ KUTILMOQDA — OpenCode Models credits balans yetarli emas (2026-12-02).
**To'ldirish:** https://opencode.ai/console/org_01M6BRCG82FRC351R00DKE4T5W/billing?credits=1
**Parametrlar:** duration=30, aspect=16:9, resolution=1080p, model=default yoki opencode/grok-imagine-video-1.5

---

## 1. Mahsulot / Reklama uslubida
**Fayl:** `AI-Videos\01-watch-product-ad-30s.mp4`

> Sleek minimalist watch rotating smoothly in mid-air over a dark matte pedestal, soft rim lighting, subtle floating dust particles, slow camera orbit, commercial studio motion video, high detail, smooth movement. Premium product advertisement, 30 seconds continuous shot, cinematic lighting, dark background.

## 2. Motion graphics / UI / Abstrakt uslubida
**Fayl:** `AI-Videos\02-abstract-motion-ui-30s.mp4`

> Clean geometric shapes and glowing gradient waves morphing and flowing smoothly across a deep dark background, modern motion design, subtle depth of field, fluid animation, crisp edges. 30 seconds seamless abstract loop, premium tech aesthetic, lime green and cyan glow accents.

## 3. Personaj / Jonlantirish uslubida
**Fayl:** `AI-Videos\03-designer-desk-scene-30s.mp4`

> Young designer sitting at a desk typing on a laptop with warm desk lamp light, gentle camera push-in, plants swaying slightly near a window, calm cinematic motion, realistic lighting. 30 seconds continuous scene, cozy evening atmosphere, filmic color grading.

---

## Ishga tushirish (yuqoridagi faylga qaytib keling)

```js
// Code Mode (generate_video):
tools.generate_video({
  prompt: "<yuqoridagi prompt>",
  duration: 30, aspect: "16:9", resolution: "1080p",
  path: "D:\\TEYNEX\\MotionStudio\\ArtifactVault\\AI-Videos\\<fayl>.mp4"
})
```

## Muhim eslatmalar
- Default model (gemini-omni-1.2-flash) va grok-imagine-video-1.5 ham **"Insufficient balance"** berdi — balans umumiy (provider'dan mustaqil).
- Video generation **fonda** ishlaydi, tugaganda xabar keladi (poll qilish shart emas).
- Tejash uchun: avval 720p draft → yoqqanini 1080p qayta yaratish.
