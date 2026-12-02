# Motion-Components — harakatli komponentlar

TEYNEX uchun asosiy "qurilish materiallari": matn, transition, mahsulot reveal, logo va UI animatsiyalari.
Barcha manbalar `_sources\` ichida (D: diskda), integratsiya faqat tasdiqdan keyin.

## Typography/ — kinematik matn
| Manba | Fayl | Holat |
|---|---|---|
| opus-motion-library | `_sources\opus-motion-library\src\` (title/stagger/typewriter/word-stagger/matrix-decode) | REVIEWED |
| remotion-templates (RVE) | `_sources\remotion-templates\templates\` → `animated-text.tsx`, `bounce-text.tsx`, `bubble-pop-text.tsx`, `glitch-text.tsx`, `popping-text.tsx`, `pulsing-text.tsx`, `slide-text.tsx`, `typewriter-subtitle.tsx`, `text-highlight.tsx`, `floating-bubble-text.tsx` | REVIEWED |
| remotion-scenes | `_sources\remotion-scenes\src\scenes\TextAnimations\` (12 sahna: TextKinetic, TextScramble, glitch, neon, typewriter) | REVIEWED |
| onda | `_sources\onda\registry\components\` → Entrance bo'limi (15 komponent) | REVIEWED |

## Transitions/ — sahnalar orasidagi o'tishlar
| Manba | Fayl | Holat |
|---|---|---|
| onda | `_sources\onda\registry\transitions\` (18 ta: crossFade, morph, wipe, clockWipe, iris, flip, slide, push, depthPush, zoom, chromaticAberration, gridPixelate, glassWipe, typeMask, devicePullback, expandMorph, blur, dipToColor) — `<TransitionSeries>` uchun | REVIEWED |
| remotion-templates (RVE) | `blinds-transition.tsx`, `clock-wipe.tsx`, `cross-dissolve.tsx`, `fade-through-black.tsx`, `iris-transition.tsx`, `morph-transition.tsx`, `push-transition.tsx`, `slide-wipe.tsx`, `zoom-through.tsx` | REVIEWED |
| remotion-scenes | `_sources\remotion-scenes\src\scenes\TransitionAnimations\` (10: blinds, circle wipe, liquid morph) | REVIEWED |
| opus-motion-library | `transitions.json` + `src/` (97 transition) | REVIEWED |

## Product-Reveal/ — mahsulot ochilishi
| Manba | Fayl | Holat |
|---|---|---|
| opus-motion-library | motion katalogida reveal/mask/blur kirishlar + 3D bo'lim | REVIEWED |
| remotion-templates (RVE) | `image-zoom-reveal.tsx`, `spotlight-reveal.tsx`, `letterbox-reveal.tsx`, `logo-*.tsx` | REVIEWED |
| remotion-scenes | `_sources\remotion-scenes\src\scenes\CinematicAnimations\` (10) | REVIEWED |

## Logo-Animation/ — logo reveal
| Manba | Fayl | Holat |
|---|---|---|
| remotion-templates (RVE) | 9 ta logo template: `logo-blur-reveal`, `logo-bounce-drop`, `logo-fade-reveal`, `logo-glitch-reveal`, `logo-scale-rotate`, `logo-spin-reveal`, `logo-split-reveal`, `logo-stroke-draw`, `logo-typewriter` | REVIEWED |
| remotion-scenes | `_sources\remotion-scenes\src\scenes\LogoAnimations\` (10: reveal, stroke, 3D rotate) | REVIEWED |
| opus-motion-library | logo sting sahnalari (Scenes bo'limi) | REVIEWED |

## UI-Motion/ — interfeys animatsiyalari (SaaS demo uchun)
| Manba | Fayl | Holat |
|---|---|---|
| onda | `_sources\onda\registry\components\` → Interface bo'limi (15: code-block, terminal, browser-frame, device-frame, cursor, kanban, pricing-card, bento-grid) | REVIEWED |
| remotion-scenes | `_sources\remotion-scenes\src\scenes\UIAnimations\` (10) + `DemoAnimations\` (12: cursor, scroll) | REVIEWED |
| remotion-templates (RVE) | `notification-pop.tsx`, `progress-steps.tsx`, `rotating-carousel.tsx`, `animated-list.tsx`, `card-flip.tsx` | REVIEWED |
| lucide-icons | 2000+ ikon (SVG) — `npm i lucide-react` | UNVERIFIED |

## Keyingi qadam
1. Eng yaxshi 5–8 komponentni tanlash → bitta frame render bilan sinash (Angeluz qoidasi).
2. Zod schema'ni App'dagi zod@4.6.7 ga moslash (onda v3 → v4).
3. Tasdiqdan keyin `App\src\remotion\components\` ga ko'chirish.
