# 3D-Assets — 3D mahsulot animatsiyalari

App holati: `three@0.180.0` + `@react-three/fiber@9` o'rnatilgan va ishlaydi (**VERIFIED**).
`@react-three/drei` va `postprocessing` hali yo'q — qo'shish tasdiq talab qiladi.

## GLB/ — 3D modellar
| Manba | Holat | Izoh |
|---|---|---|
| KhronosGroup/glTF-Sample-Assets | **REJECTED (hozircha)** | Namuna modellar, lekin repo darajasida litsenziyo yo'q → per-asset tekshiruv shart |
| Kelajakda: ochiq GLB kutubxonaları | UNVERIFIED | Har bir model litsenziyasi (CC0/BY) alohida tekshiriladi |

Hozircha: mahsulot modeli qo'lda yasalanadi (simple box/phone geometry) yoki user GLB kiritadi.

## Materials/ — shisha, metall, chrome, suyuqlik materiallari
| Manba | Holat | Ishlatish |
|---|---|---|
| pmndrs/drei (`MeshTransmissionMaterial`, `MeshReflectorMaterial`, `MeshDistortMaterial`) | UNVERIFIED | `npm i @react-three/drei` (tasdiq bilan) |
| three.js rasmiy materiallari | **VERIFIED** | `MeshPhysicalMaterial` (transmission, clearcoat) — App'da mavjud |

## Lighting/ — environment va yorug'lik
| Manba | Holat | Ishlatish |
|---|---|---|
| drei `Environment` (HDR preset: city, studio, apartment) | UNVERIFIED | premium mahsulot yorug'ligi |
| drei `ContactShadows`, `AccumulativeShadows` | UNVERIFIED | mahsulot "o'tirishi" uchun |
| three.js `RectAreaLight`, HDRI | **VERIFIED** | qo'lda |

## Camera-Presets/ — kamera harakati
| Manba | Holat | Izoh |
|---|---|---|
| opus-motion-library (Cinematic: Ken Burns, parallax, shake, spotlight, marquee) | REVIEWED | Remotion ichida 2D kamera effektlari |
| remotion-templates (RVE) `ken-burns.tsx`, `camera-shake.tsx`, `whip-pan.tsx`, `parallax-pan.tsx` | REVIEWED | tayyor |
| drei + useFrame (3D orbit/dolly) | UNVERIFIED | 3D showcase uchun |
| theatre-js/theatre | UNVERIFIED | 3D sahna keyframe sozlash editori (Apache-2.0, 13.2k★) |

## RTX 3050 6GB uchun ogohlantirishlar
- Bir sahnada **3–4 dan ortiq** post-processing effekt ishlatilmaydi.
- `MeshTransmissionMaterial` eng og'ir — 1080×1920 renderda cheklansin.
- HDR environment map'lar 1K da saqlansin (2K+ sekinlashtiradi).
- Render paytida parallel sahnalar ochilmaydi (16 GB RAM).
