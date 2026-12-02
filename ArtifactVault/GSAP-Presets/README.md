# GSAP-Presets — GSAP effektlari va UI motion

App holati: `gsap@3.15.1` o'rnatilgan va render'larda ishlatilgan (**VERIFIED**).
GSAP Remotion ichida emas — **Electron renderer / veb qism** uchun.

## Manba: jaydickinson/free-gsap-effects (MIT, REVIEWED)
Yo'l: `_sources\free-gsap-effects\`

### Effektlar (10)
| Effekt | Papka | Demo |
|---|---|---|
| Tailwind Component Remixer | `tailwind-class-playground` | gsapvault.com/effects/... |
| Spotlight Background (WebGL) | `spotlight-background` | — |
| 3D Card Flip Gallery | `3d-card-flip` | — |
| Scroll Progress Indicator | `scroll-progress` | — |
| Typewriter Text | `typewriter-text` | — |
| Parallax Hero | `parallax-hero` | — |
| Image Clip Reveal (cinematic) | `image-clip-reveal` | — |
| Hover Underline (4 uslub) | `hover-underline` | — |
| Scroll Text Highlight | `scroll-text-highlight` | — |
| CSS Scroll Reveal | `css-scroll-reveal` | — |

### UI komponentlar (11)
`hamburger-fullscreen-menu`, `accordion-sidebar-nav`, `ios-toggle-switch`, `step-progress-indicator`, `skeleton-to-content-reveal`, `copy-to-clipboard-button`, `scrollspy-toc-rail`, `star-rating-input`, `announcement-banner-bar`, `sliding-indicator-tabs`, `faq-disclosure-accordion`

### Sayt template'lari (8)
`resume-template`, `charity-campaign-template`, `link-in-bio-template`, `observatory-template`, `qr-menu-template`, `waitlist-page-template`, `online-cv-template`, `sticker-link-in-bio-template`

## Har bir papkada
```text
<effect>/
├── index.html         ← ochib ko'rish uchun demo
├── README.md          ← barcha variantlar
├── START-HERE-AI.md   ← AI integratsiya brifingi ✅
└── assets/            ← style.css, script.js, script.min.js
```

## Ishlatish
```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/ScrollTrigger.min.js"></script>
```
Lokal nusxa: `npm i gsap` (App'da allaqachon bor) + papkadan `script.js` ni nusxa olish.

## Xususiyatlar
- `prefers-reduced-motion` hurmat qiladi, keyboard fokus bor.
- `gsap.context()` scoping — Electron'da toza cleanup.
- Framework-agnostic — React/Electron'ga tushadi.
