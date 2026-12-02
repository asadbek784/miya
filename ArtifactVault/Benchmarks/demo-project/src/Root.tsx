import React from 'react';
import { Composition } from 'remotion';
import {
  AnimatedTypography,
  AppPromo,
  CinematicLogoReveal,
  LiquidTransition,
  PremiumProductReveal,
  PremiumTechAd,
  ParticleLogoAnimation,
  SaasDashboardPromo,
  SmartphoneShowcase,
} from './demos/Demos';
import { Crypto30 } from './demos/Crypto30';

const DEMOS = [
  { id: 'demo01-productreveal', component: PremiumProductReveal },
  { id: 'demo02-logoreveal', component: CinematicLogoReveal },
  { id: 'demo03-kinetictype', component: AnimatedTypography },
  { id: 'demo04-liquidtransition', component: LiquidTransition },
  { id: 'demo05-smartphoneshowcase', component: SmartphoneShowcase },
  { id: 'demo06-saaspromo', component: SaasDashboardPromo },
  { id: 'demo07-particlelogo', component: ParticleLogoAnimation },
  { id: 'demo08-premiumtechad', component: PremiumTechAd },
  { id: 'demo09-apppromo', component: AppPromo },
];

export const RemotionRoot: React.FC = () => (
  <>
    {DEMOS.map(({ id, component }) => (
      <Composition
        key={id}
        id={id}
        component={component}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
    ))}
    {/* 30s · 60fps · 1920×1080 — kripto/trading video */}
    <Composition
      id="crypto30-kripto"
      component={Crypto30}
      durationInFrames={1800}
      fps={60}
      width={1920}
      height={1080}
    />
  </>
);
