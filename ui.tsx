import React from 'react';
import {interpolate as I, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/google-fonts/HindSiliguri';
import {Cap, FPS} from './data';

export const {fontFamily: FONT} = loadFont('normal', {weights: ['500', '700'], subsets: ['bengali', 'latin']});
export const cl = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
export const useT = (start: number) => start + useCurrentFrame() / FPS;

export const Bubble: React.FC<{x: number; y: number; w?: number; text: string; from: number; to: number; t: number}> = ({x, y, w = 520, text, from, to, t}) => {
  if (t < from || t > to + 0.1) return null;
  const sc = I(t - from, [0, 0.15, 0.3], [0.4, 1.08, 1], cl);
  const cx = Math.min(1080 - w / 2 - 24, Math.max(w / 2 + 24, x));
  const off = x - cx;
  return (
    <div style={{position: 'absolute', left: cx, top: y - 20, width: 'max-content', maxWidth: w, transform: `translate(-50%,-100%) scale(${sc})`, transformOrigin: `calc(50% + ${off}px) 100%`}}>
      <div style={{background: '#fff', border: '4px solid #222', borderRadius: 30, padding: '14px 26px', fontFamily: FONT, fontWeight: 700, fontSize: 42, lineHeight: 1.25, color: '#1a1a1a', textAlign: 'center'}}>{text}</div>
      <div style={{position: 'absolute', bottom: -17, left: `calc(50% + ${off}px - 14px)`, width: 28, height: 28, background: '#fff', borderRight: '4px solid #222', borderBottom: '4px solid #222', transform: 'rotate(45deg)'}} />
    </div>
  );
};

export const Pill: React.FC<{t: number; from: number; to: number; text: string; x?: number; y?: number; bg?: string}> = ({t, from, to, text, x = 28, y = 28, bg = '#e63946'}) => {
  const o = I(t, [from, from + 0.4, to - 0.4, to], [0, 1, 1, 0], cl);
  const dx = I(t, [from, from + 0.4], [-30, 0], cl);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `translateX(${dx}px)`, background: bg, color: '#fff', border: '3px solid #222', borderRadius: 40, padding: '6px 22px 6px 16px', display: 'flex', alignItems: 'center', gap: 10, fontFamily: FONT, fontWeight: 700, fontSize: 30}}>
      <div style={{width: 16, height: 16, borderRadius: '50%', background: '#fff', border: '3px solid #222'}} />
      {text}
    </div>
  );
};

export const QMark: React.FC<{x: number; y: number; size?: number; t: number; from: number; ch?: string; bg?: string}> = ({x, y, size = 90, t, from, ch = '?', bg = '#ffd43b'}) => {
  if (t < from) return null;
  const pop = I(t - from, [0, 0.15, 0.3], [0.2, 1.2, 1], cl);
  const pulse = 1 + Math.sin((t - from) * 9) * 0.06;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: size, height: size, borderRadius: '50%', background: bg, border: '4px solid #222', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: size * 0.72, color: '#222', transform: `translate(-50%,-50%) scale(${pop * pulse})`}}>{ch}</div>
  );
};

export const Feet: React.FC<{t: number}> = ({t}) => {
  const a = Math.sin(t * 7) > 0;
  const fp = (cx: number, cy: number, o: number) => (
    <g opacity={o}><ellipse cx={cx} cy={cy} rx={11} ry={17} fill="#333" /><ellipse cx={cx} cy={cy - 24} rx={9} ry={5} fill="#333" /></g>
  );
  return <svg width={80} height={90} viewBox="0 0 80 90">{fp(24, 62, a ? 1 : 0.3)}{fp(54, 36, a ? 0.3 : 1)}</svg>;
};

export const Thought: React.FC<{x: number; y: number; t: number; from: number; to: number; children: React.ReactNode}> = ({x, y, t, from, to, children}) => {
  if (t < from || t > to) return null;
  const sc = I(t - from, [0, 0.2], [0.3, 1], cl);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-100%) scale(${sc})`, transformOrigin: '50% 100%'}}>
      <div style={{background: '#fff', border: '4px solid #222', borderRadius: '50%', width: 150, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
      <div style={{position: 'absolute', left: 58, bottom: -26, width: 26, height: 26, borderRadius: '50%', background: '#fff', border: '4px solid #222'}} />
      <div style={{position: 'absolute', left: 44, bottom: -48, width: 14, height: 14, borderRadius: '50%', background: '#fff', border: '3px solid #222'}} />
    </div>
  );
};

export const Caption: React.FC<{t: number; caps: Cap[]}> = ({t, caps}) => {
  const c = caps.find((k) => t >= k.s && t <= k.e + 0.08);
  if (!c) return null;
  const p = I((t - c.s) * FPS, [0, 6], [0, 1], cl);
  const parts = c.h ? c.t.split(c.h) : [c.t];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 84, display: 'flex', justifyContent: 'center', opacity: p, transform: `translateY(${(1 - p) * 22}px)`}}>
      <div style={{maxWidth: 1000, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 50, lineHeight: 1.2, color: '#fff', padding: '4px 18px', background: 'rgba(0,0,0,0.38)', borderRadius: 18, textShadow: '0 3px 0 #000, 0 0 10px #000'}}>
        {c.h ? (<>{parts[0]}<span style={{color: '#ffd43b'}}>{c.h}</span>{parts.slice(1).join(c.h)}</>) : c.t}
      </div>
    </div>
  );
};

export const Watermark: React.FC = () => (
  <div style={{position: 'absolute', right: 22, bottom: 18, fontFamily: FONT, fontWeight: 700, fontSize: 26, color: 'rgba(255,255,255,0.85)', background: 'rgba(0,0,0,0.35)', padding: '2px 14px', borderRadius: 14, letterSpacing: 0.3, textShadow: '0 2px 4px rgba(0,0,0,0.8)'}}>Dose of MATS Tangail</div>
);

export const Vignette: React.FC<{a?: number}> = ({a = 0.55}) => (
  <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,${a}) 100%)`}} />
);
