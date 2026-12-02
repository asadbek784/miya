import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

/* ═══════════════════════════════════════════════════════════════════
   CONFIG — barcha matn, rang va vaqt shu yerda tahrirlanadi
   Video: 30s · 60fps · 1920×1080 · 1800 frame
   ═══════════════════════════════════════════════════════════════════ */
const CONFIG = {
  meta: { fps: 60, width: 1920, height: 1080, durationSec: 30 },

  colors: {
    bg: '#07070c',        // asosiy fon
    panel: '#101018',     // karta foni
    ink: '#f4f1ea',       // asosiy matn
    dim: '#8a8a94',       // ikkilamchi matn
    up: '#2bff88',        // yashil (osmon / UP)
    down: '#ff4d6a',      // qizil (pastga / DOWN)
    gold: '#ffd24a',      // oltin akzent
  },

  texts: {
    // Akt 1 — hook
    kicker1: 'KRIPTO / TRADING / 2026',
    titleTop: 'BOZOR',
    titleBottom: 'TIMING',      // ← mavzuni shu yerda o'zgartiring
    subtitle: 'Harakatni o\'qing, kirishni kechiring',
    // Akt 2 — kontext
    kicker2: '02 / KONTEXT',
    context: [
      'Narx tarixni ko\'rsatadi',
      'Hajm signalni tasdiqlaydi',
      'Trend yo\'nalishni tanlaydi',
    ],
    // Akt 3 — 3 ta feature card
    kicker3: '03 / IMKONIYATLAR',
    features: [
      { icon: '↗', title: 'Real-time Charts', desc: 'Kandl, RSI va MACD — bir ekran' },
      { icon: '◎', title: 'Smart Alerts', desc: 'Narx signaliga darhol bildirishnoma' },
      { icon: '🛡', title: 'Risk Control', desc: 'Stop-loss avtomatik sozlanadi' },
    ],
    // Akt 4 — fokal highlight
    kicker4: '04 / FOKUS',
    highlight: 'EDGE',          // ← asosiy so'z
    // Akt 5 — brand / CTA
    brand: 'TEYNEX',
    brandSub: 'TRADING TERMINAL',
    cta: 'RO\'YXATDAN O\'TISH',
    // Bonus: Akt 4 da ko'rsatiladigan narx
    price: '+12.84%',
    pair: 'BTC / USDT',
  },

  // 5 akt — boshlanish/tugash (soniyada)
  acts: {
    hook: [0, 5],        // 0–5s   : hook & title reveal
    context: [5, 13],    // 5–13s  : kontext / vizual setup
    features: [13, 22],  // 13–22s : 3 ta staggered feature card
    highlight: [22, 27], // 22–27s : fokal highlight o'tishi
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

/* ═══════════════ Candlestick ma'lumoti (deterministik) ═══════════════ */
const N_CANDLES = 42;
const CANDLES = Array.from({ length: N_CANDLES }, (_, i) => {
  const base = 0.35 + i * 0.011;                       // umumiy o'sish trendi
  const noise = (rnd(i) - 0.45) * 0.14;
  const open = base + noise;
  const close = base + noise + (rnd(i + 60) - 0.42) * 0.1;
  const high = Math.max(open, close) + rnd(i + 90) * 0.06;
  const low = Math.min(open, close) - rnd(i + 120) * 0.06;
  return { open, close, high, low, up: close >= open };
});

/* ═══════════════════ Fon (butun video davomida) ═══════════════════ */
const Backdrop: React.FC = () => {
  const f = useCurrentFrame();
  const gy = (f * 0.5) % 90;
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(1500px 950px at 50% 45%, rgba(43,255,136,0.06), transparent 62%)`,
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
      {Array.from({ length: 22 }, (_, i) => {
        const x = rnd(i) * 1920;
        const speed = 0.25 + rnd(i + 50) * 0.5;
        const y = 1120 - ((f * speed + rnd(i + 100) * 1200) % 1160);
        const size = 2 + Math.round(rnd(i + 7) * 3);
        const glow = i % 3 === 0 ? C.up : i % 3 === 1 ? C.gold : C.ink;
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
              opacity: 0.1 + rnd(i + 3) * 0.22,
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
      color: C.up,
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

  // orqada chiziladigan mini-chart (sparkline)
  const pathPts = Array.from({ length: 30 }, (_, i) => {
    const x = (i / 29) * 1400 + 260;
    const y = 900 - (0.2 + i * 0.018 + (rnd(i + 300) - 0.5) * 0.16) * 620;
    return `${x},${y}`;
  });
  const reveal = ip(f, [40, 250], [0, 1], EASE);

  return (
    <AbsoluteFill style={{ transform: `translateY(${exitY}px)` }}>
      <Kicker text={T.kicker1} opacity={kicker} letterSpacing={kickerLS} />

      {/* sparkline */}
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <polyline
          points={pathPts.join(' ')}
          fill="none"
          stroke={C.up}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={3000}
          strokeDashoffset={3000 * (1 - reveal)}
          opacity={0.5}
          style={{ filter: 'drop-shadow(0 0 14px rgba(43,255,136,.7))' }}
        />
      </svg>

      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            position: 'absolute',
            width: 980,
            height: 980,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(43,255,136,${0.07 + pulse * 0.05}), transparent 62%)`,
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
              color: C.up,
              opacity: s2,
              transform: `translateY(${(1 - s2) * 110}px) scale(${1.06 - s2 * 0.06})`,
              filter: `blur(${(1 - s2) * 18}px)`,
              textShadow: `0 0 ${40 + pulse * 30}px rgba(43,255,136,.45)`,
            }}
          >
            {T.titleBottom}
          </div>

          <div
            style={{
              width: lineW,
              height: 5,
              background: `linear-gradient(90deg, transparent, ${C.up}, transparent)`,
              margin: '34px auto 0',
              borderRadius: 4,
            }}
          />

          <div
            style={{
              marginTop: 30,
              fontSize: 36,
              letterSpacing: 8,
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

  // o'ng tomonda: kandl chart (progressiv chiziladi)
  const chartX = 1080;
  const chartW = 720;
  const chartBottom = 860;
  const chartH = 470;
  const cw = chartW / N_CANDLES;
  const prog = ip(f, [40, 430], [0, 1], EASE);

  return (
    <AbsoluteFill>
      <Kicker text={T.kicker2} opacity={kick} />

      {/* chapda: 3 ta kontext qatori (stagger) */}
      <div style={{ position: 'absolute', left: 150, top: 330, width: 800 }}>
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
              <div style={{ width: 7, height: barH, background: C.up, borderRadius: 5 }} />
              <div>
                <div style={{ fontSize: 24, color: C.gold, fontWeight: 700, letterSpacing: 4 }}>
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

      {/* o'ngda: candlestick chart */}
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        {/* panel */}
        <rect
          x={chartX - 50}
          y={260}
          width={chartW + 100}
          height={660}
          rx={24}
          fill="rgba(16,16,24,.75)"
          stroke="rgba(255,255,255,.1)"
          opacity={ip(f, [30, 80], [0, 1], EASE_OUT)}
        />
        {/* pair label */}
        <text
          x={chartX - 10}
          y={320}
          fill={C.ink}
          fontSize={30}
          fontWeight={800}
          fontFamily="Inter, Arial, sans-serif"
          opacity={ip(f, [40, 90], [0, 1], EASE_OUT)}
        >
          {T.pair}
        </text>
        <text
          x={chartX + chartW - 10}
          y={320}
          fill={C.up}
          fontSize={30}
          fontWeight={800}
          textAnchor="end"
          fontFamily="Inter, Arial, sans-serif"
          opacity={ip(f, [40, 90], [0, 1], EASE_OUT)}
        >
          {T.price}
        </text>

        {CANDLES.map((cd, i) => {
          const shown = i / N_CANDLES <= prog;
          if (!shown) return null;
          const grow = ip(prog, [i / N_CANDLES, i / N_CANDLES + 0.04], [0, 1], EASE_OUT);
          const x = chartX + i * cw + cw / 2;
          const yH = (v: number) => chartBottom - v * chartH * 1.15;
          const bodyTop = yH(Math.max(cd.open, cd.close));
          const bodyH = Math.max(4, Math.abs(yH(cd.open) - yH(cd.close)));
          const color = cd.up ? C.up : C.down;
          return (
            <g key={i} opacity={grow} transform={`translate(0 ${(1 - grow) * 30})`}>
              <line
                x1={x}
                y1={yH(cd.high)}
                x2={x}
                y2={yH(cd.low)}
                stroke={color}
                strokeWidth={3}
                opacity={0.9}
              />
              <rect
                x={x - cw * 0.32}
                y={bodyTop}
                width={cw * 0.64}
                height={bodyH}
                rx={3}
                fill={color}
                opacity={0.92}
              />
            </g>
          );
        })}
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
                  background: C.up,
                  boxShadow: `0 0 12px ${C.up}`,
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
        const iconS = spring({ frame: f - t0 - 8, fps, config: { damping: 13, mass: 0.7 } });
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
              <div
                style={{
                  width: 170,
                  height: 170,
                  borderRadius: 48,
                  border: `3px solid ${C.up}`,
                  background: 'rgba(43,255,136,.10)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 78,
                  color: C.up,
                  transform: `scale(${0.6 + iconS * 0.4}) rotate(${(1 - iconS) * -12}deg)`,
                  boxShadow: '0 0 44px rgba(43,255,136,.28)',
                }}
              >
                {feat.icon}
              </div>

              <div style={{ width: 980 }}>
                <div
                  style={{
                    fontSize: 26,
                    color: C.gold,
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
                    background: C.up,
                    borderRadius: 4,
                    margin: '22px 0 20px',
                  }}
                />
                <div style={{ fontSize: 38, color: C.dim, lineHeight: 1.35 }}>{feat.desc}</div>
              </div>
            </div>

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

/* ═══════════════ AKT 4 — Fokal highlight o'tishi (22–27s) ═══════════════ */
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
  const textLS = ip(f, [60, 145], [40, 26], EASE_OUT);
  const flash = ip(f, [140, 152, 170], [0, 0.9, 0], EASE);

  // sfera ichida yuksaluvchi chevron (↗)
  const chevS = spring({ frame: f - 80, fps, config: { damping: 12, mass: 0.6 } });

  return (
    <AbsoluteFill>
      <Kicker text={T.kicker4} opacity={kick} />

      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        {/* nur chiziqlari */}
        <div style={{ position: 'absolute', opacity: ip(f, [0, 45], [0, 0.3], EASE_OUT) }}>
          {Array.from({ length: 16 }, (_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: -3,
                top: -330,
                width: 6,
                height: 210,
                background: `linear-gradient(180deg, ${C.up}, transparent)`,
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
                border: `4px solid ${C.up}`,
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
              'radial-gradient(circle at 38% 32%, rgba(255,255,255,.28), rgba(43,255,136,.20) 45%, rgba(7,7,12,.92) 78%)',
            border: '1px solid rgba(43,255,136,.55)',
            boxShadow: `0 0 ${110 + corePulse * 50}px rgba(43,255,136,.4)`,
          }}
        >
          {/* ichki chevron ↗ */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 170,
              fontWeight: 900,
              color: C.up,
              transform: `scale(${0.5 + chevS * 0.5}) translateY(${(1 - chevS) * 30}px)`,
              opacity: chevS,
              textShadow: '0 0 40px rgba(43,255,136,.8)',
            }}
          >
            ↗
          </div>
        </div>

        {/* aylanuvchi halqa */}
        <div
          style={{
            position: 'absolute',
            width: 520,
            height: 520,
            borderRadius: '50%',
            border: '7px solid transparent',
            borderTopColor: C.up,
            borderRightColor: 'rgba(43,255,136,.35)',
            transform: `rotate(${spin}deg) scale(${sphereScale})`,
          }}
        />
      </AbsoluteFill>

      {/* matn */}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            fontSize: 170,
            fontWeight: 900,
            letterSpacing: textLS,
            color: C.ink,
            opacity: textS,
            transform: `scale(${0.7 + textS * 0.3})`,
            textShadow: `0 0 ${40 + corePulse * 30}px rgba(43,255,136,.5)`,
            marginTop: 470,
          }}
        >
          {T.highlight}
        </div>
      </AbsoluteFill>

      <AbsoluteFill style={{ background: C.up, opacity: flash }} />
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

        <div
          style={{
            position: 'absolute',
            top: 0,
            left: sweep,
            width: 220,
            height: '100%',
            background: `linear-gradient(90deg, transparent, rgba(43,255,136,.55), transparent)`,
            filter: 'blur(22px)',
            pointerEvents: 'none',
          }}
        />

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

        <div
          style={{
            marginTop: 64,
            display: 'inline-block',
            padding: '28px 84px',
            borderRadius: 999,
            background: C.up,
            color: '#050508',
            fontWeight: 900,
            fontSize: 32,
            letterSpacing: 6,
            opacity: Math.min(1, ctaS * 1.4),
            transform: `scale(${0.8 + ctaS * 0.2})`,
            boxShadow: `0 0 ${44 + pulse * 36}px rgba(43,255,136,.6)`,
          }}
        >
          {T.cta} →
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ═══════════════ ASOSIY KOMPONENT ═══════════════ */
export const Crypto30: React.FC = () => (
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
