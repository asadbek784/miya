import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

/* ═══════════════════════════════════════════════════════════════════
   CONFIG — barcha matn, rang va vaqt shu yerda tahrirlanadi
   Video: 30s · 60fps · 1920×1080 · 1800 frame
   ═══════════════════════════════════════════════════════════════════ */
const CONFIG = {
  meta: { fps: 60, width: 1920, height: 1080, durationSec: 30 },

  colors: {
    bg: '#06060a',        // asosiy fon
    panel: '#101016',     // karta foni
    ink: '#f4f1ea',       // asosiy matn
    dim: '#8a8a94',       // ikkilamchi matn
    lime: '#c6ff3d',      // akzent 1
    cyan: '#8fe8ff',      // akzent 2
  },

  texts: {
    // Akt 1 — hook
    kicker1: 'AI TEXNILOGIYASI / 2026',
    titleTop: 'SUN’IY',
    titleBottom: 'INTELLEKT',
    subtitle: 'Kelajak bugundan boshlanadi',
    // Akt 2 — kontext
    kicker2: '02 / KONTEXT',
    context: [
      'Ma’lumot yig‘iladi',
      'Model o‘rganadi',
      'Natija bashorat qilinadi',
    ],
    // Akt 3 — 3 ta feature card
    kicker3: '03 / IMKONIYATLAR',
    features: [
      { icon: '✦', title: 'Generativ AI', desc: 'Matn, rasm va videoni avtomatik yaratadi' },
      { icon: '◎', title: 'Kompyuter ko‘rish', desc: 'Rasmlarni tushunadi va tahlil qiladi' },
      { icon: '⧉', title: 'Tabiiy til', desc: 'Inson tilida muloqot va tarjima' },
    ],
    // Akt 4 — fokal highlight
    kicker4: '04 / FOKUS',
    highlight: 'BIR TIZIMDA',
    // Akt 5 — brand / CTA
    brand: 'TEYNEX',
    brandSub: 'MOTION STUDIO',
    cta: 'BOSHLASH',
  },

  // 5 akt — boshlanish/tugash (soniyada)
  acts: {
    hook: [0, 5],        // 0–5s   : hook & title reveal
    context: [5, 13],    // 5–13s  : kontext / vizual setup
    features: [13, 22],  // 13–22s : 3 ta staggered feature card
    highlight: [22, 27], // 22–27s : fokal highlight o‘tishi
    outro: [27, 30],     // 27–30s : brand / CTA outro
  },
};

/* ═══════════════════ Yordamchilar ═══════════════════ */
const FPS = CONFIG.meta.fps;
const C = CONFIG.colors;
const T = CONFIG.texts;
const S = (sec: number) => Math.round(sec * FPS);

const ACT = {
  hook: [S(CONFIG.acts.hook[0]), S(CONFIG.acts.hook[1])],
  context: [S(CONFIG.acts.context[0]), S(CONFIG.acts.context[1])],
  features: [S(CONFIG.acts.features[0]), S(CONFIG.acts.features[1])],
  highlight: [S(CONFIG.acts.highlight[0]), S(CONFIG.acts.highlight[1])],
  outro: [S(CONFIG.acts.outro[0]), S(CONFIG.acts.outro[1])],
};

// Easing — LINEAR ISHlatilmaydi (qoida)
const EASE = Easing.bezier(0.65, 0, 0.35, 1);       // ease-in-out
const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);    // expo out
const EASE_IN = Easing.bezier(0.7, 0, 0.84, 0);     // ease-in

const ip = (f: number, input: number[], output: number[], easing = EASE) =>
  interpolate(f, input, output, {
    easing,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

// Deterministik "tasodifa" (Math.random YO'Q — render barqarorligi uchun)
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/* ═══════════════════ Fon (butun video davomida) ═══════════════════ */
const Backdrop: React.FC = () => {
  const f = useCurrentFrame();
  const gy = (f * 0.6) % 90;
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(1400px 900px at 50% 42%, rgba(198,255,61,0.07), transparent 62%)`,
        }}
      />
      {/* harakatdagi setka */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '90px 90px',
          backgroundPosition: `0 ${gy}px`,
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 65% at 50% 50%, black 25%, transparent 78%)',
        }}
      />
      {/* suzayotgan zarrachalar */}
      {Array.from({ length: 24 }, (_, i) => {
        const x = rnd(i) * 1920;
        const speed = 0.25 + rnd(i + 50) * 0.5;
        const y = 1120 - ((f * speed + rnd(i + 100) * 1200) % 1160);
        const size = 2 + Math.round(rnd(i + 7) * 3);
        const glow = i % 3 === 0 ? C.lime : i % 3 === 1 ? C.cyan : C.ink;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: '50%',
              background: glow,
              opacity: 0.1 + rnd(i + 3) * 0.25,
              boxShadow: `0 0 ${size * 4}px ${glow}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/* ═══════════════ Akt qatlami: crossfade + shartli render ═══════════════ */
const ActLayer: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({
  from,
  to,
  children,
}) => {
  const f = useCurrentFrame();
  if (f < from - 2 || f > to + 2) return null;
  const fade = 18;
  const inO = ip(f, [from, from + fade], [0, 1], EASE_OUT);
  const outO = ip(f, [to - fade, to], [1, 0], EASE_IN);
  return <AbsoluteFill style={{ opacity: Math.min(inO, outO) }}>{children}</AbsoluteFill>;
};

const Kicker: React.FC<{ text: string; opacity?: number; letterSpacing?: number }> = ({
  text,
  opacity = 1,
  letterSpacing = 14,
}) => (
  <div
    style={{
      position: 'absolute',
      top: 92,
      left: 0,
      right: 0,
      textAlign: 'center',
      fontSize: 26,
      fontWeight: 700,
      letterSpacing,
      color: C.lime,
      opacity: opacity * 0.9,
    }}
  >
    {text}
  </div>
);

/* ═══════════════ AKT 1 — Hook & Title reveal (0–5s) ═══════════════ */
const ActHook: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame() - from;
  const { fps } = useVideoConfig();

  const kicker = ip(f, [8, 40], [0, 1], EASE_OUT);
  const kickerLS = ip(f, [8, 60], [30, 14], EASE_OUT);
  const s1 = spring({ frame: f - 36, fps, config: { damping: 16, mass: 0.9, stiffness: 90 } });
  const s2 = spring({ frame: f - 74, fps, config: { damping: 15, mass: 1, stiffness: 90 } });
  const lineW = ip(f, [120, 210], [0, 640], EASE_OUT);
  const sub = ip(f, [150, 200], [0, 1], EASE_OUT);
  const subY = ip(f, [150, 200], [46, 0], EASE_OUT);
  const pulse = 0.5 + 0.5 * Math.sin(f / 14);
  const exitY = ip(f, [258, 300], [0, -70], EASE_IN);

  return (
    <AbsoluteFill style={{ transform: `translateY(${exitY}px)` }}>
      <Kicker text={T.kicker1} opacity={kicker} letterSpacing={kickerLS} />

      {/* markazdagi yorug'lik halqasi */}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            position: 'absolute',
            width: 980,
            height: 980,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(198,255,61,${0.08 + pulse * 0.06}), transparent 62%)`,
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              fontSize: 190,
              fontWeight: 900,
              letterSpacing: -6,
              lineHeight: 1,
              color: C.ink,
              opacity: s1,
              transform: `translateY(${(1 - s1) * 110}px) scale(${0.94 + s1 * 0.06})`,
              filter: `blur(${(1 - s1) * 18}px)`,
            }}
          >
            {T.titleTop}
          </div>
          <div
            style={{
              fontSize: 190,
              fontWeight: 900,
              letterSpacing: -6,
              lineHeight: 1,
              color: C.lime,
              opacity: s2,
              transform: `translateY(${(1 - s2) * 110}px) scale(${1.06 - s2 * 0.06})`,
              filter: `blur(${(1 - s2) * 18}px)`,
              textShadow: `0 0 ${40 + pulse * 30}px rgba(198,255,61,.45)`,
            }}
          >
            {T.titleBottom}
          </div>

          {/* chiziq */}
          <div
            style={{
              width: lineW,
              height: 5,
              background: `linear-gradient(90deg, transparent, ${C.lime}, transparent)`,
              margin: '34px auto 0',
              borderRadius: 4,
            }}
          />

          {/* subtitr */}
          <div
            style={{
              marginTop: 30,
              fontSize: 36,
              letterSpacing: 10,
              color: C.dim,
              opacity: sub,
              transform: `translateY(${subY}px)`,
            }}
          >
            {T.subtitle}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ═══════════════ AKT 2 — Kontext / vizual setup (5–13s) ═══════════════ */
const ActContext: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame() - from;
  const kick = ip(f, [10, 45], [0, 1], EASE_OUT);

  // o‘ng tomonda: neural tarmoq (markaz + 6 sun’iy yulduz)
  const cx = 1350;
  const cy = 560;
  const rot = (f * 0.35 * Math.PI) / 180;
  const corePulse = 0.5 + 0.5 * Math.sin(f / 12);

  return (
    <AbsoluteFill>
      <Kicker text={T.kicker2} opacity={kick} />

      // chapda: 3 ta kontext qatori (stagger)
      <div style={{ position: 'absolute', left: 150, top: 330, width: 760 }}>
        {T.context.map((line, i) => {
          const v = ip(f, [50 + i * 100, 105 + i * 100], [0, 1], EASE_OUT);
          const barH = ip(f, [50 + i * 100, 115 + i * 100], [0, 78], EASE_OUT);
          return (
            <div
              key={line}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 34,
                marginBottom: 64,
                opacity: v,
                transform: `translateX(${(1 - v) * -90}px)`,
              }}
            >
              <div style={{ width: 7, height: barH, background: C.lime, borderRadius: 5 }} />
              <div>
                <div style={{ fontSize: 24, color: C.cyan, fontWeight: 700, letterSpacing: 4 }}>
                  {`0${i + 1}`}
                </div>
                <div style={{ fontSize: 54, fontWeight: 800, color: C.ink, marginTop: 6 }}>
                  {line}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* o‘ngda: neural tarmoq SVG */}
      <svg
        width={1920}
        height={1080}
        style={{ position: 'absolute', inset: 0 }}
      >
        {Array.from({ length: 6 }, (_, i) => {
          const a = rot + (i / 6) * Math.PI * 2;
          const sx = cx + Math.cos(a) * 250;
          const sy = cy + Math.sin(a) * 250;
          const lineIn = ip(f, [30 + i * 35, 80 + i * 35], [0, 0.35], EASE_OUT);
          const dotIn = ip(f, [30 + i * 35, 75 + i * 35], [0, 1], EASE_OUT);
          return (
            <g key={i}>
              <line
                x1={cx}
                y1={cy}
                x2={sx}
                y2={sy}
                stroke={C.cyan}
                strokeWidth={2}
                opacity={lineIn}
              />
              <circle
                cx={sx}
                cy={sy}
                r={12 * dotIn}
                fill={C.cyan}
                opacity={0.9}
                style={{ filter: 'drop-shadow(0 0 10px rgba(143,232,255,.8))' }}
              />
            </g>
          );
        })}
        {/* markaz yadro */}
        <circle cx={cx} cy={cy} r={92} fill="none" stroke={C.lime} strokeWidth={3} opacity={0.85} />
        <circle
          cx={cx}
          cy={cy}
          r={44 + corePulse * 8}
          fill={C.lime}
          opacity={0.9}
          style={{ filter: 'drop-shadow(0 0 26px rgba(198,255,61,.9))' }}
        />
      </svg>
    </AbsoluteFill>
  );
};

/* ═══════════════ AKT 3 — 3 ta staggered feature card (13–22s) ═══════════════ */
const ActFeatures: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame() - from;
  const { fps } = useVideoConfig();
  const kick = ip(f, [6, 40], [0, 1], EASE_OUT);
  const CARD = 180; // 3s har bir kart uchun

  return (
    <AbsoluteFill>
      <Kicker text={T.kicker3} opacity={kick} />

      {/* progress: 3 segment */}
      <div style={{ position: 'absolute', top: 100, right: 130, display: 'flex', gap: 14 }}>
        {T.features.map((_, i) => {
          const fill = ip(f, [i * CARD, i * CARD + CARD], [0, 1], EASE);
          return (
            <div
              key={i}
              style={{
                width: 170,
                height: 8,
                borderRadius: 6,
                background: 'rgba(255,255,255,.12)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${fill * 100}%`,
                  height: '100%',
                  background: C.lime,
                  boxShadow: `0 0 12px ${C.lime}`,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* kartalar */}
      {T.features.map((feat, i) => {
        const t0 = i * CARD;
        const visible = f >= t0 - 2 && f <= t0 + CARD + 2;
        if (!visible) return null;
        const inS = spring({ frame: f - t0, fps, config: { damping: 17, mass: 0.9 } });
        const outO = ip(f, [t0 + 148, t0 + 178], [1, 0], EASE_IN);
        const outX = ip(f, [t0 + 148, t0 + 178], [0, -150], EASE_IN);
        const accent = ip(f, [t0 + 30, t0 + 85], [0, 300], EASE_OUT);
        const iconS = spring({
          frame: f - t0 - 8,
          fps,
          config: { damping: 13, mass: 0.7 },
        });
        const opacity = Math.min(inS, outO);
        const translateX = (1 - inS) * 150 + outX;

        return (
          <AbsoluteFill
            key={feat.title}
            style={{ alignItems: 'center', justifyContent: 'center', opacity }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 60,
                transform: `translateX(${translateX}px)`,
              }}
            >
              {/* ikon */}
              <div
                style={{
                  width: 170,
                  height: 170,
                  borderRadius: 48,
                  border: `3px solid ${C.lime}`,
                  background: 'rgba(198,255,61,.10)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 78,
                  color: C.lime,
                  transform: `scale(${0.6 + iconS * 0.4}) rotate(${(1 - iconS) * -12}deg)`,
                  boxShadow: '0 0 44px rgba(198,255,61,.28)',
                }}
              >
                {feat.icon}
              </div>

              {/* matn */}
              <div style={{ width: 980 }}>
                <div
                  style={{
                    fontSize: 26,
                    color: C.cyan,
                    fontWeight: 700,
                    letterSpacing: 6,
                    marginBottom: 14,
                  }}
                >
                  {`0${i + 1} / 03`}
                </div>
                <div style={{ fontSize: 92, fontWeight: 900, color: C.ink, letterSpacing: -2 }}>
                  {feat.title}
                </div>
                <div
                  style={{
                    width: accent,
                    height: 5,
                    background: C.lime,
                    borderRadius: 4,
                    margin: '22px 0 20px',
                  }}
                />
                <div style={{ fontSize: 38, color: C.dim, lineHeight: 1.35 }}>{feat.desc}</div>
              </div>
            </div>

            {/* orqadagi katta raqam */}
            <div
              style={{
                position: 'absolute',
                right: 130,
                top: '50%',
                transform: `translateY(-50%) translateX(${(1 - inS) * 90}px)`,
                fontSize: 430,
                fontWeight: 900,
                color: 'rgba(255,255,255,0.045)',
                lineHeight: 1,
              }}
            >
              {i + 1}
            </div>
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};

/* ═══════════════ AKT 4 — Fokal highlight o‘tishi (22–27s) ═══════════════ */
const ActHighlight: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame() - from;
  const { fps } = useVideoConfig();
  const kick = ip(f, [6, 40], [0, 1], EASE_OUT);

  const sphereIn = ip(f, [0, 70], [0.55, 1], EASE_OUT);
  const sphereGrow = ip(f, [230, 270], [1, 1.12], EASE);
  const sphereScale = sphereIn * sphereGrow;
  const spin = f * 4;
  const corePulse = 0.5 + 0.5 * Math.sin(f / 9);

  const textS = spring({ frame: f - 60, fps, config: { damping: 15, mass: 0.9 } });
  const textLS = ip(f, [60, 145], [40, 18], EASE_OUT);

  // lime flash → outro o‘tishi
  const flash = ip(f, [140, 152, 170], [0, 0.9, 0], EASE);

  return (
    <AbsoluteFill>
      <Kicker text={T.kicker4} opacity={kick} />

      {/* nur chiziqlari */}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'absolute', opacity: ip(f, [0, 45], [0, 0.32], EASE_OUT) }}>
          {Array.from({ length: 16 }, (_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: -3,
                top: -330,
                width: 6,
                height: 210,
                background: `linear-gradient(180deg, ${C.lime}, transparent)`,
                transformOrigin: '3px 330px',
                transform: `rotate(${i * 22.5 + f * 0.15}deg)`,
                opacity: 0.5,
              }}
            />
          ))}
        </div>

        {/* zarba halqalari */}
        {Array.from({ length: 3 }, (_, i) => {
          const t0 = i * 45;
          const sc = ip(f, [t0, t0 + 120], [0.3, 2.4], EASE_OUT);
          const op = ip(f, [t0, t0 + 120], [0.7, 0], EASE_OUT);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: 460,
                height: 460,
                borderRadius: '50%',
                border: `4px solid ${C.lime}`,
                transform: `scale(${sc})`,
                opacity: op,
              }}
            />
          );
        })}

        {/* sfera */}
        <div
          style={{
            position: 'absolute',
            width: 430,
            height: 430,
            borderRadius: '50%',
            transform: `scale(${sphereScale})`,
            background:
              'radial-gradient(circle at 38% 32%, rgba(255,255,255,.28), rgba(198,255,61,.20) 45%, rgba(6,6,10,.92) 78%)',
            border: '1px solid rgba(198,255,61,.55)',
            boxShadow: `0 0 ${110 + corePulse * 50}px rgba(198,255,61,.4)`,
          }}
        />
        {/* aylanuvchi halqa */}
        <div
          style={{
            position: 'absolute',
            width: 520,
            height: 520,
            borderRadius: '50%',
            border: '7px solid transparent',
            borderTopColor: C.lime,
            borderRightColor: 'rgba(198,255,61,.35)',
            transform: `rotate(${spin}deg) scale(${sphereScale})`,
          }}
        />
      </AbsoluteFill>

      {/* matn */}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            fontSize: 150,
            fontWeight: 900,
            letterSpacing: textLS,
            color: C.ink,
            opacity: textS,
            transform: `scale(${0.7 + textS * 0.3})`,
            textShadow: `0 0 ${40 + corePulse * 30}px rgba(198,255,61,.5)`,
            marginTop: 470,
          }}
        >
          {T.highlight}
        </div>
      </AbsoluteFill>

      {/* flash */}
      <AbsoluteFill style={{ background: C.lime, opacity: flash }} />
    </AbsoluteFill>
  );
};

/* ═══════════════ AKT 5 — Brand / CTA outro (27–30s) ═══════════════ */
const ActOutro: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame() - from;
  const { fps } = useVideoConfig();

  const brandS = spring({ frame: f - 8, fps, config: { damping: 16, mass: 0.9 } });
  const sweep = ip(f, [24, 110], [-500, 1500], EASE);
  const subT = ip(f, [36, 90], [0, 1], EASE_OUT);
  const subLS = ip(f, [36, 90], [6, 24], EASE_OUT);
  const ctaS = spring({ frame: f - 64, fps, config: { damping: 13, mass: 0.7 } });
  const pulse = 0.5 + 0.5 * Math.sin(f / 8);

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'relative', textAlign: 'center' }}>
        {/* brand */}
        <div
          style={{
            fontSize: 215,
            fontWeight: 900,
            letterSpacing: -8,
            lineHeight: 1,
            opacity: brandS,
            transform: `translateY(${(1 - brandS) * 70}px)`,
            filter: `blur(${(1 - brandS) * 14}px)`,
            background: 'linear-gradient(180deg, #ffffff, #9a9a94)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {T.brand}
        </div>

        {/* yorug‘lik sweep */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: sweep,
            width: 220,
            height: '100%',
            background: `linear-gradient(90deg, transparent, rgba(198,255,61,.55), transparent)`,
            filter: 'blur(22px)',
            pointerEvents: 'none',
          }}
        />

        {/* brand sub */}
        <div
          style={{
            marginTop: 18,
            fontSize: 34,
            fontWeight: 600,
            letterSpacing: subLS,
            color: C.dim,
            opacity: subT,
          }}
        >
          {T.brandSub}
        </div>

        {/* CTA */}
        <div
          style={{
            marginTop: 64,
            display: 'inline-block',
            padding: '28px 84px',
            borderRadius: 999,
            background: C.lime,
            color: '#0a0a0a',
            fontWeight: 900,
            fontSize: 32,
            letterSpacing: 6,
            opacity: Math.min(1, ctaS * 1.4),
            transform: `scale(${0.8 + ctaS * 0.2})`,
            boxShadow: `0 0 ${44 + pulse * 36}px rgba(198,255,61,.6)`,
          }}
        >
          {T.cta} →
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ═══════════════ ASOSIY KOMPONENT ═══════════════ */
export const AiTech30: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: C.bg,
      fontFamily: 'Inter, Arial, sans-serif',
      overflow: 'hidden',
    }}
  >
    <Backdrop />
    <ActLayer from={ACT.hook[0]} to={ACT.hook[1]}>
      <ActHook from={ACT.hook[0]} />
    </ActLayer>
    <ActLayer from={ACT.context[0]} to={ACT.context[1]}>
      <ActContext from={ACT.context[0]} />
    </ActLayer>
    <ActLayer from={ACT.features[0]} to={ACT.features[1]}>
      <ActFeatures from={ACT.features[0]} />
    </ActLayer>
    <ActLayer from={ACT.highlight[0]} to={ACT.highlight[1]}>
      <ActHighlight from={ACT.highlight[0]} />
    </ActLayer>
    <ActLayer from={ACT.outro[0]} to={ACT.outro[1]}>
      <ActOutro from={ACT.outro[0]} />
    </ActLayer>
  </AbsoluteFill>
);
