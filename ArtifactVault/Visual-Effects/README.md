# Visual-Effects — shader, zarrachalar, buzilish, suyuqlik

## Shaders/ — GLSL / WebGL
| Manba | Litsenziya | Holat | Izoh |
|---|---|---|---|
| mrdoob/three.js examples | MIT | UNVERIFIED | noise, distortion, refraction, glow namunalari (three App'da bor) |
| PavelDoGreat/WebGL-Fluid-Simulation | MIT | UNVERIFIED | 17k★ — real vaqtli fluid GLSL |
| shadertoy materiallari | **har biri alohida** | REJECTED (noma'lum qismi) | faqat aniq litsenziyali post olinadi |

## Particles/ — zarrachalar tizimlari
| Manba | Litsenziya | Holat |
|---|---|---|
| remotion-templates (RVE): `particle-explosion.tsx`, `starfield.tsx`, `bokeh-circles.tsx` | MIT (README) | REVIEWED |
| remotion-scenes: `ParticleAnimations/` (10: confetti, snow, fireworks, sakura) | MIT | REVIEWED |
| opus-motion-library: particles/confetti | MIT | REVIEWED |

Barchasi React/CSS asosida → RTX 3050 uchun juda yengil, GPU talab qilmaydi.

## Distortion/ — RGB glitch, kuchlanish, grain
| Manba | Litsenziya | Holat |
|---|---|---|
| remotion-templates (RVE): `glitch-text.tsx`, `noise-grain.tsx`, `film-burn.tsx`, `vignette-pulse.tsx` | MIT (README) | REVIEWED |
| remotion-scenes: `EffectAnimations/` (10: film grain, VHS, chromatic aberration) | MIT | REVIEWED |
| onda: `rgb-glitch-text`, `grain-overlay`, `vignette` | MIT | REVIEWED |
| pmndrs/postprocessing (ChromaticAberration, Noise) | Zlib | UNVERIFIED — 3D sahnalar uchun |

## Liquid/ — suyuqlik o'tishlari
| Manba | Litsenziya | Holat |
|---|---|---|
| remotion-scenes: `LiquidAnimations/` (10: ink splash, blob, fluid waves) | MIT | REVIEWED |
| remotion-templates (RVE): `liquid-wave.tsx`, `morph-transition.tsx`, `pixel-transition.tsx` | MIT (README) | REVIEWED |
| onda: `morph`, `expandMorph`, `glassWipe` transitions | MIT | REVIEWED |
| WebGL-Fluid-Simulation (interaktiv fon) | MIT | UNVERIFIED |

## RTX 3050 6GB tavsiyasi
2D/CSS asosidagi effektlar (yuxaridagi 1–3 guruh) — CPU/Compositor da ishlaydi, GPU yuklamaydi.
WebGL/3D effektlar faqat zarur bo'lganda va cheklangan sonida.
