import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const LIME = '#c6ff3d';
const INK = '#f4f1ea';
const CYAN = '#8fe8ff';
const BG = '#06060a';

const base: React.CSSProperties = {
  background: BG,
  color: INK,
  fontFamily: 'Inter, Arial, sans-serif',
};

const useIn = (delay = 0, dur = 18) => {
  const f = useCurrentFrame();
  return interpolate(f, [delay, delay + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};

const Kicker: React.FC<{ text: string; color?: string }> = ({ text, color = LIME }) => (
  <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 8, color, opacity: 0.85 }}>{text}</div>
);

/* ============================================================
   1. PREMIUM PRODUCT REVEAL — Opus-style product turntable
   ============================================================ */
export const PremiumProductReveal: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: f, fps, config: { damping: 18, mass: 0.9 } });
  const rot = interpolate(f, [0, 90], [-26, 20]);
  const glow = 0.5 + 0.5 * Math.sin(f / 8);

  return (
    <AbsoluteFill style={{ ...base, alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', top: 170, left: 80 }}>
        <Kicker text="01 / PRODUCT REVEAL" />
      </div>
      <div
        style={{
          transform: `perspective(1400px) rotateY(${rot}deg) scale(${0.6 + enter * 0.4})`,
          opacity: enter,
          filter: `blur(${(1 - enter) * 14}px)`,
        }}
      >
        <div
          style={{
            width: 420,
            height: 570,
            borderRadius: 200,
            background:
              'radial-gradient(ellipse at 32% 40%, rgba(255,255,255,.16), transparent 46%), radial-gradient(ellipse at 50% 90%, rgba(198,255,61,.12), transparent 40%), linear-gradient(90deg, #0a0a0e, #1b1b22 46%, #08080c)',
            boxShadow: `0 0 ${90 + glow * 60}px rgba(198,255,61,${0.10 + glow * 0.08}), inset 0 0 80px rgba(0,0,0,.8)`,
            position: 'relative',
            border: '1px solid rgba(255,255,255,.12)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 34,
              left: 34,
              right: 34,
              height: 76,
              borderRadius: '50%',
              background: 'conic-gradient(from 210deg, #555, #eee, #666, #fff, #444)',
              boxShadow: `0 0 34px rgba(198,255,61,${0.4 + glow * 0.5})`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 46,
              left: 50,
              right: 50,
              height: 52,
              borderRadius: '50%',
              background: '#05060a',
              border: `2px solid ${LIME}`,
              boxShadow: `0 0 28px ${LIME}`,
            }}
          />
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: 190, textAlign: 'center' }}>
        <div style={{ fontSize: 132, fontWeight: 900, letterSpacing: -6, lineHeight: 1 }}>AURA</div>
        <div style={{ fontSize: 22, letterSpacing: 9, opacity: 0.66, marginTop: 18 }}>
          SPATIAL AUDIO / EVERY DIRECTION
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================
   2. CINEMATIC LOGO REVEAL
   ============================================================ */
export const CinematicLogoReveal: React.FC = () => {
  const f = useCurrentFrame();
  const t = useIn(6, 24);
  const sweep = interpolate(f, [18, 62], [-700, 700]);
  return (
    <AbsoluteFill style={{ ...base, alignItems: 'center', justifyContent: 'center' }}>
      <div
        style={{
          position: 'absolute',
          width: 900,
          height: 900,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(198,255,61,${0.10 * t}), transparent 62%)`,
        }}
      />
      <div style={{ position: 'absolute', top: 170, left: 80 }}>
        <Kicker text="02 / LOGO REVEAL" />
      </div>
      <div style={{ position: 'relative', textAlign: 'center' }}>
        <div
          style={{
            fontSize: 166,
            fontWeight: 900,
            letterSpacing: -10,
            opacity: t,
            transform: `scale(${0.9 + t * 0.1})`,
            background: 'linear-gradient(180deg, #fff, #9a9a94)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          TEYNEX
        </div>
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: sweep,
            width: 130,
            height: '100%',
            background: `linear-gradient(90deg, transparent, rgba(198,255,61,.55), transparent)`,
            filter: 'blur(12px)',
          }}
        />
      </div>
      <div style={{ position: 'absolute', bottom: 210, fontSize: 20, letterSpacing: 10, opacity: 0.7 * t }}>
        MOTION STUDIO
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================
   3. ANIMATED / KINETIC TYPOGRAPHY
   ============================================================ */
export const AnimatedTypography: React.FC = () => {
  const f = useCurrentFrame();
  const words = ['MOTION', 'IS A', 'LANGUAGE'];
  return (
    <AbsoluteFill style={{ ...base, alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', top: 170, left: 80 }}>
        <Kicker text="03 / KINETIC TYPE" color={CYAN} />
      </div>
      {words.map((word, i) => {
        const start = i * 20;
        const v = interpolate(f, [start, start + 16], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <div
            key={word}
            style={{
              fontSize: 128,
              fontWeight: 900,
              letterSpacing: -5,
              opacity: v,
              transform: `translateY(${(1 - v) * 70}px) skewX(${(1 - v) * -12}deg)`,
              color: i === 2 ? LIME : INK,
            }}
          >
            {word}
          </div>
        );
      })}
      <div
        style={{
          position: 'absolute',
          bottom: 230,
          width: interpolate(f, [30, 80], [80, 640]),
          height: 3,
          background: LIME,
        }}
      />
    </AbsoluteFill>
  );
};

/* ============================================================
   4. LIQUID TRANSITION (SVG blob wipe)
   ============================================================ */
export const LiquidTransition: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 90], [0, 1]);
  const wobble = Math.sin(f / 7) * 40;
  const path = `M 0 0 H 1080 V ${p * 1920} C ${820 + wobble} ${p * 1920 + 130}, ${260 - wobble} ${p * 1920 - 130}, 0 ${p * 1920} Z`;
  return (
    <AbsoluteFill style={base}>
      <AbsoluteFill style={{ background: '#0d0d18', alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            fontSize: 110,
            fontWeight: 800,
            opacity: 0.5 * (1 - p),
            transform: `translateY(${p * -160}px)`,
          }}
        >
          BEFORE
        </div>
      </AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="liq" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0c1a08" />
            <stop offset="100%" stopColor="#101014" />
          </linearGradient>
        </defs>
        <path d={path} fill="url(#liq)" />
      </svg>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: p }}>
        <div
          style={{
            fontSize: 110,
            fontWeight: 900,
            color: LIME,
            transform: `translateY(${(1 - p) * 160}px)`,
          }}
        >
          AFTER
        </div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', top: 170, left: 80 }}>
        <Kicker text="04 / LIQUID WIPE" />
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================
   5. 3D SMARTPHONE SHOWCASE (CSS 3D)
   ============================================================ */
export const SmartphoneShowcase: React.FC = () => {
  const f = useCurrentFrame();
  const rot = interpolate(f, [0, 90], [-34, 28]);
  const lift = Math.sin(f / 12) * 16;
  return (
    <AbsoluteFill style={{ ...base, alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', top: 170, left: 80 }}>
        <Kicker text="05 / DEVICE SHOWCASE" color={CYAN} />
      </div>
      <div style={{ perspective: 1500 }}>
        <div
          style={{
            width: 440,
            height: 880,
            borderRadius: 62,
            border: '10px solid #2a2a30',
            background: 'linear-gradient(160deg, #14141c, #050509)',
            transform: `rotateY(${rot}deg) translateY(${lift}px)`,
            transformStyle: 'preserve-3d',
            boxShadow: '0 40px 120px rgba(0,0,0,.9), 0 0 60px rgba(143,232,255,.16)',
            padding: 24,
          }}
        >
          <div style={{ width: 160, height: 28, borderRadius: 20, background: '#000', margin: '0 auto 30px' }} />
          <div style={{ fontSize: 52, fontWeight: 900, color: LIME }}>AURA</div>
          <div style={{ fontSize: 17, letterSpacing: 5, opacity: 0.7, marginTop: 10 }}>SPATIAL CONTROL</div>
          <div
            style={{
              marginTop: 60,
              height: 300,
              borderRadius: 28,
              background: `radial-gradient(circle at 50% 50%, rgba(198,255,61,.2), transparent 60%), linear-gradient(#0e0e14, #08080c)`,
              border: '1px solid rgba(255,255,255,.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{ fontSize: 92, fontWeight: 800, opacity: 0.32 }}>360°</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================
   6. SAAS DASHBOARD PROMO
   ============================================================ */
export const SaasDashboardPromo: React.FC = () => {
  const f = useCurrentFrame();
  const t = useIn(4, 20);
  const bars = [0.45, 0.72, 0.36, 0.9, 0.58, 0.8, 0.5];
  return (
    <AbsoluteFill style={{ ...base, padding: 90, justifyContent: 'center' }}>
      <div style={{ position: 'absolute', top: 170, left: 80 }}>
        <Kicker text="06 / SAAS PROMO" />
      </div>
      <div style={{ fontSize: 92, fontWeight: 900, opacity: t, lineHeight: 1.1 }}>
        INSIGHT
        <br />
        <span style={{ color: LIME }}>IN MOTION</span>
      </div>
      <div
        style={{
          marginTop: 60,
          borderRadius: 36,
          border: '1px solid rgba(255,255,255,.1)',
          background: 'linear-gradient(160deg, #121218, #08080c)',
          padding: 44,
          opacity: t,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 40 }}>
          <div style={{ fontSize: 26, fontWeight: 700 }}>Overview</div>
          <div style={{ fontSize: 22, color: LIME }}>+38.2%</div>
        </div>
        <div style={{ display: 'flex', gap: 22, alignItems: 'flex-end', height: 320 }}>
          {bars.map((b, i) => {
            const start = 24 + i * 5;
            const v = interpolate(f, [start, start + 20], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <div key={i} style={{ flex: 1, height: '100%', display: 'flex', alignItems: 'flex-end' }}>
                <div
                  style={{
                    width: '100%',
                    height: `${b * v * 100}%`,
                    borderRadius: 12,
                    background: i % 2 ? CYAN : LIME,
                    opacity: 0.82,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================
   7. PARTICLE LOGO ANIMATION (DOM particles)
   ============================================================ */
export const ParticleLogoAnimation: React.FC = () => {
  const f = useCurrentFrame();
  const particles = React.useMemo(
    () =>
      Array.from({ length: 64 }, (_, i) => {
        const a = (i / 64) * Math.PI * 2;
        const spread = 220 + ((i * 37) % 260);
        return {
          x: Math.cos(a) * spread + 540,
          y: Math.sin(a) * spread + 960,
          targetX: 540 + Math.cos(a) * 130,
          targetY: 960 + Math.sin(a) * 130,
          delay: (i % 12) * 2,
        };
      }),
    []
  );
  return (
    <AbsoluteFill style={{ ...base, alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', top: 170, left: 80 }}>
        <Kicker text="07 / PARTICLE LOGO" color={CYAN} />
      </div>
      {particles.map((p, i) => {
        const v = interpolate(f, [p.delay, p.delay + 34], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: p.x + (p.targetX - p.x) * v,
              top: p.y + (p.targetY - p.y) * v,
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: i % 3 === 0 ? LIME : CYAN,
              opacity: 0.3 + v * 0.7,
              boxShadow: `0 0 14px ${i % 3 === 0 ? LIME : CYAN}`,
            }}
          />
        );
      })}
      <div
        style={{
          fontSize: 150,
          fontWeight: 900,
          opacity: interpolate(f, [38, 66], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        AURA
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================
   8. PREMIUM TECH ADVERTISEMENT (final composed card)
   ============================================================ */
export const PremiumTechAd: React.FC = () => {
  const f = useCurrentFrame();
  const t = useIn(8, 22);
  const pulse = 0.5 + 0.5 * Math.sin(f / 7);
  return (
    <AbsoluteFill style={{ ...base, alignItems: 'center', justifyContent: 'center' }}>
      <div
        style={{
          position: 'absolute',
          width: 860,
          height: 860,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(198,255,61,${0.07 + pulse * 0.05}), transparent 62%)`,
        }}
      />
      <div style={{ position: 'absolute', top: 170, left: 80 }}>
        <Kicker text="08 / PREMIUM TECH AD" />
      </div>
      <div style={{ textAlign: 'center', opacity: t }}>
        <div style={{ fontSize: 150, fontWeight: 900, letterSpacing: -8, lineHeight: 1 }}>AURA</div>
        <div style={{ fontSize: 24, letterSpacing: 11, marginTop: 22, opacity: 0.8 }}>
          SOUND IN EVERY DIRECTION
        </div>
        <div
          style={{
            marginTop: 60,
            display: 'inline-block',
            padding: '22px 56px',
            borderRadius: 999,
            background: LIME,
            color: '#0a0a0a',
            fontWeight: 800,
            fontSize: 24,
            letterSpacing: 4,
            boxShadow: `0 0 ${40 + pulse * 30}px rgba(198,255,61,.55)`,
          }}
        >
          PRE-ORDER
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================
   9. APP PROMO (UI walkthrough) — onda Interface uslubi
   Telefon ichida ilova UI: header, rows stagger, cursor
   xarakati, tap + ripple, notification banner drop.
   ============================================================ */
export const AppPromo: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
  const enter = spring({ frame: Math.max(0, f - 2), fps, config: { damping: 15, mass: 0.9 } });
  const headerT = interpolate(f, [12, 28], [0, 1], clamp);
  const cursorT = interpolate(f, [26, 46], [0, 1], clamp);
  const cursorO = interpolate(f, [20, 26], [0, 1], clamp);
  // cursor: pastdan tugmachaga (page koordinatalari)
  const cx = 840 + (540 - 840) * cursorT;
  const cy = 1700 + (1447 - 1700) * cursorT;
  const btnScale = f >= 48 && f <= 58 ? interpolate(f, [48, 52, 58], [1, 0.94, 1], clamp) : 1;
  const rippleR = interpolate(f, [48, 74], [0, 1], clamp);
  const rippleO = f < 48 ? 0 : (1 - rippleR) * 0.7;
  const notifS = spring({ frame: Math.max(0, f - 54), fps, config: { damping: 14, mass: 0.85 } });
  const glow = 0.5 + 0.5 * Math.sin(f / 7);

  const rows = [
    { icon: '◉', label: 'Spatial session', val: '24 min' },
    { icon: '✦', label: 'Noise control', val: 'ON' },
    { icon: '≡', label: 'EQ presets', val: 'Studio' },
  ];

  return (
    <AbsoluteFill style={{ ...base, alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', top: 170, left: 80 }}>
        <Kicker text="09 / APP PROMO" color={CYAN} />
      </div>
      {/* fon yog'lig'i */}
      <div
        style={{
          position: 'absolute',
          width: 900,
          height: 900,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(143,232,255,${0.05 + glow * 0.04}), transparent 62%)`,
        }}
      />

      {/* Telefon ramkasi */}
      <div
        style={{
          width: 640,
          height: 1150,
          borderRadius: 70,
          border: '10px solid #2a2a30',
          background: 'linear-gradient(160deg, #12121a, #05050a)',
          boxShadow: '0 50px 140px rgba(0,0,0,.9), 0 0 80px rgba(143,232,255,.12)',
          padding: 34,
          position: 'relative',
          overflow: 'hidden',
          transform: `scale(${0.85 + enter * 0.15}) translateY(${(1 - enter) * 60}px)`,
          opacity: enter,
        }}
      >
        {/* Status bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 22,
            fontWeight: 700,
            opacity: headerT,
          }}
        >
          <span>9:41</span>
          <span style={{ color: LIME, letterSpacing: 3 }}>▮▮▮</span>
        </div>

        {/* Header */}
        <div style={{ marginTop: 40, opacity: headerT, transform: `translateY(${(1 - headerT) * 24}px)` }}>
          <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: -2 }}>AURA</div>
          <div style={{ fontSize: 20, letterSpacing: 6, opacity: 0.6, marginTop: 8 }}>SPATIAL APP</div>
        </div>

        {/* Now-playing card + equalizer */}
        <div
          style={{
            marginTop: 34,
            borderRadius: 32,
            border: '1px solid rgba(255,255,255,.1)',
            background: 'linear-gradient(160deg,#15151d,#0a0a10)',
            padding: '28px 30px',
            opacity: headerT,
            transform: `translateX(${(1 - headerT) * -70}px)`,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, fontWeight: 800 }}>
            <span>Now Playing</span>
            <span style={{ color: LIME }}>LIVE</span>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end', height: 84, marginTop: 22 }}>
            {Array.from({ length: 7 }, (_, i) => {
              const h = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin((f + i * 5) / 4));
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: `${h * 100}%`,
                    borderRadius: 6,
                    background: i % 2 ? CYAN : LIME,
                    opacity: 0.85,
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Rows (stagger kirish) */}
        {rows.map((r, i) => {
          const v = interpolate(f, [26 + i * 7, 42 + i * 7], [0, 1], clamp);
          return (
            <div
              key={r.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 22,
                marginTop: 22,
                padding: '22px 26px',
                borderRadius: 24,
                background: 'rgba(255,255,255,.04)',
                border: '1px solid rgba(255,255,255,.07)',
                opacity: v,
                transform: `translateX(${(1 - v) * -70}px)`,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 16,
                  background: 'rgba(198,255,61,.14)',
                  color: LIME,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 26,
                  fontWeight: 800,
                }}
              >
                {r.icon}
              </div>
              <div style={{ flex: 1, fontSize: 26, fontWeight: 700 }}>{r.label}</div>
              <div style={{ fontSize: 22, color: CYAN, fontWeight: 700, opacity: 0.85 }}>{r.val}</div>
            </div>
          );
        })}

        {/* Tugma */}
        <div style={{ position: 'absolute', left: 34, right: 34, bottom: 44 }}>
          <div
            style={{
              transform: `scale(${btnScale})`,
              background: LIME,
              color: '#0a0a0a',
              fontWeight: 900,
              fontSize: 26,
              letterSpacing: 4,
              textAlign: 'center',
              padding: '26px 0',
              borderRadius: 999,
              boxShadow: `0 0 ${30 + glow * 30}px rgba(198,255,61,.5)`,
            }}
          >
            START SESSION
          </div>
        </div>

        {/* Ripple (tap effekti) */}
        {rippleO > 0 && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              bottom: 90,
              width: 60 + rippleR * 380,
              height: 60 + rippleR * 380,
              marginLeft: -(60 + rippleR * 380) / 2,
              marginBottom: -(60 + rippleR * 380) / 2,
              borderRadius: '50%',
              border: `3px solid ${LIME}`,
              opacity: rippleO,
            }}
          />
        )}

        {/* Notification banner */}
        <div
          style={{
            position: 'absolute',
            top: 18,
            left: 26,
            right: 26,
            transform: `translateY(${(1 - notifS) * -340}px)`,
            opacity: Math.min(1, notifS * 2.2),
            background: 'rgba(20,22,26,.97)',
            border: '1px solid rgba(198,255,61,.35)',
            borderRadius: 26,
            padding: '22px 26px',
            display: 'flex',
            gap: 18,
            alignItems: 'center',
            boxShadow: '0 20px 50px rgba(0,0,0,.65)',
          }}
        >
          <div style={{ width: 44, height: 44, borderRadius: '50%', background: LIME, flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 24, fontWeight: 800 }}>Session complete</div>
            <div style={{ fontSize: 19, opacity: 0.6, marginTop: 4 }}>+12 XP · Spatial mix ready</div>
          </div>
        </div>
      </div>

      {/* Cursor (telefon ustida, sahna koordinatalarida) */}
      <div style={{ position: 'absolute', left: cx, top: cy, opacity: cursorO }}>
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: '50%',
            background: 'rgba(255,255,255,.92)',
            border: '3px solid #fff',
            transform: 'translate(-50%,-50%)',
            boxShadow: '0 0 22px rgba(255,255,255,.55)',
          }}
        />
        {rippleO > 0 && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 46 + rippleR * 220,
              height: 46 + rippleR * 220,
              borderRadius: '50%',
              border: `3px solid ${CYAN}`,
              transform: 'translate(-50%,-50%)',
              opacity: rippleO,
            }}
          />
        )}
      </div>
    </AbsoluteFill>
  );
};
