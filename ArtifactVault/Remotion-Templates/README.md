# Remotion-Templates — tayyor Remotion sahnalari

Barchasi `_sources\` ichida. Nusxa olinadigan mustaqil `.tsx` fayllar — qora quti kutubxona emas.

## Asosiy manbalar

### 1. reactvideoeditor/remotion-templates — 81 template (REVIEWED)
- Yo'l: `_sources\remotion-templates\templates\*.tsx`
- Kategoriyalar: Charts (9), Text (9), Content (9), Background (9), Cinematic (9), Transition (9), Logo (9), Intro/Outro (9), Image/Media (9)
- Faqat `useCurrentFrame/interpolate/spring/useVideoConfig` — tashqi dependency YO'Q → App'ga to'g'ridan-to'g'ri tushadi.
- ⚠️ LICENSE fayli yo'q (README MIT deb e'lon qilgan) — LICENSE_REPORT.md qarang.

### 2. lifeprompt-team/remotion-scenes — 201 sahna (REVIEWED)
- Yo'l: `_sources\remotion-scenes\src\scenes\<Category>\`
- 16 kategoriya: Text(12), Shape(10), Transition(10), Data(8), Effect(10), UI(10), Logo(10), Background(10), Particle(10), Cinematic(10), Layout(12), Demo(12), List(12), Theme(33), Roller(22), Liquid(10)
- Umumiy utils: `_sources\remotion-scenes\src\common\` (colors, easing, fonts, utils)
- ⚠️ React 18 + fiber 8 talab → App (React 19 + fiber 9) da 3D sahnalarda moslashuv.

### 3. RenderComp/free-remotion-templates — 50 template (UNVERIFIED)
- Yo'l: `_sources\rendercomp-free-remotion-templates\src\`
- LICENSE (MIT) + ASSETS.md bor. Kod hali o'qilmagan.

### 4. opus-motion-library — 615+ motion (REVIEWED)
- Yo'l: `_sources\opus-motion-library\src\`, katalog: `catalog.json`, `styles.json`, `transitions.json`
- CLI: `node cli/mgl.mjs list | suggest | render`
- Peer deps: `@remotion/three, noise, paths, layout-utils, media-utils, google-fonts, player` (App'da yo'q).

## Tez ishlatish (demo uchun)
```tsx
// 1) RVE template nusxa oling
import LogoGlitchReveal from './components/rve/logo-glitch-reveal';
import GlitchText from './components/rve/glitch-text';
import ParticleExplosion from './components/rve/particle-explosion';

// 2) 1080x1920 / 30fps Composition sifatida ro'yxatdan o'tkazing
<Composition id="Demo" component={LogoGlitchReveal}
  durationInFrames={90} fps={30} width={1080} height={1920} />
```

## Render buyruqlari (App'da mavjud)
```bash
npm run render            # TEYNEX30
npm run render:aura       # AURA
npm run studio            # Remotion Studio (preview)
```
