import React from 'react';
import {useCurrentFrame} from 'remotion';

export type Expr = 'neutral' | 'scared' | 'smirk' | 'laugh' | 'angry' | 'shock' | 'worried';
export type CP = {
  x: number; y: number; s?: number; flip?: boolean;
  shirt: string; pants: string; hair: string; skin?: string; tuft?: boolean;
  expr?: Expr; talking?: boolean; walk?: boolean; tremble?: boolean;
  armR?: number; armL?: number; lookX?: number; lookY?: number;
  sit?: boolean; opacity?: number; seed?: number;
};
const OL = '#222222';
const sw = {stroke: OL, strokeWidth: 3, strokeLinejoin: 'round' as const};
const DR = '#7a1f1f';

const Eye: React.FC<{cx: number; r: number; px: number; py: number; blink: boolean; arc?: boolean}> = ({cx, r, px, py, blink, arc}) => {
  const cy = -262;
  if (arc) return <path d={`M${cx - r},${cy + 4} Q${cx},${cy - r - 4} ${cx + r},${cy + 4}`} stroke={OL} strokeWidth={4} fill="none" strokeLinecap="round" />;
  if (blink) return <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke={OL} strokeWidth={4} strokeLinecap="round" />;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#fff" {...sw} />
      <circle cx={cx + px} cy={cy + py} r={r * 0.45} fill={OL} />
    </g>
  );
};

export const Character: React.FC<CP> = ({
  x, y, s = 1.4, flip, shirt, pants, hair, skin = '#e2ae80', tuft, expr = 'neutral', talking, walk, tremble,
  armR = 0, armL = 0, lookX = 0, lookY = 0, sit, opacity = 1, seed = 0,
}) => {
  const fr = useCurrentFrame() + seed * 7;
  const dy = sit ? 55 : 0;
  const float = walk ? -Math.abs(Math.sin(fr * 0.45)) * 7 : Math.sin(fr / 14) * 3.5;
  const jx = tremble ? Math.sin(fr * 2.9) * 3.2 : 0;
  const jy = tremble ? Math.cos(fr * 3.7) * 2 : 0;
  const ph = fr * 0.45;
  const legA = walk ? Math.sin(ph) * 26 : 0;
  const aw = walk ? Math.sin(ph) * 24 : 0;
  const blink = fr % 96 < 4;
  const mIdx = talking ? Math.floor(fr / 3) % 3 : -1;
  const px = lookX * 3.5, py = lookY * 3.5;
  const big = expr === 'scared' || expr === 'shock' || expr === 'worried';
  const er = expr === 'shock' ? 12 : expr === 'scared' ? 11 : expr === 'worried' ? 10 : 8;

  const closed = () => {
    const p = {fill: 'none', stroke: OL, strokeWidth: 3.5, strokeLinecap: 'round' as const};
    switch (expr) {
      case 'scared': case 'worried': return <path d="M-11,-236 Q-5,-243 0,-237 Q5,-231 11,-238" {...p} />;
      case 'smirk': return <path d="M-12,-239 Q4,-229 17,-247" {...p} />;
      case 'angry': return <path d="M-12,-234 Q0,-246 12,-234" {...p} />;
      case 'shock': return <ellipse cx={0} cy={-236} rx={8} ry={10} fill={DR} {...sw} />;
      case 'laugh': return <path d="M-20,-244 Q0,-206 20,-244 Z" fill={DR} {...sw} />;
      default: return <path d="M-9,-238 L9,-238" {...p} />;
    }
  };
  const mouth = () => {
    if (mIdx === 1) return <ellipse cx={0} cy={-238} rx={8} ry={5} fill={DR} {...sw} />;
    if (mIdx === 2) return (<g><ellipse cx={0} cy={-237} rx={12} ry={11} fill={DR} {...sw} /><ellipse cx={0} cy={-231} rx={7} ry={4} fill="#e8788a" /></g>);
    if (expr === 'laugh') {
      const k = 1 + Math.abs(Math.sin(fr * 0.7)) * 0.35;
      return <g transform={`translate(0,-244) scale(1,${k}) translate(0,244)`}>{closed()}</g>;
    }
    return closed();
  };
  const brows = () => {
    const p = {stroke: OL, strokeWidth: 4.5, strokeLinecap: 'round' as const};
    switch (expr) {
      case 'scared': case 'worried': return <g><line x1={-29} y1={-281} x2={-9} y2={-292} {...p} /><line x1={9} y1={-292} x2={29} y2={-281} {...p} /></g>;
      case 'angry': return <g><line x1={-29} y1={-291} x2={-9} y2={-281} {...p} /><line x1={9} y1={-281} x2={29} y2={-291} {...p} /></g>;
      case 'smirk': return <g><line x1={-27} y1={-283} x2={-9} y2={-283} {...p} /><line x1={9} y1={-291} x2={28} y2={-297} {...p} /></g>;
      case 'shock': return <g><line x1={-28} y1={-296} x2={-8} y2={-296} {...p} /><line x1={8} y1={-296} x2={28} y2={-296} {...p} /></g>;
      case 'laugh': return <g><line x1={-28} y1={-290} x2={-9} y2={-294} {...p} /><line x1={9} y1={-294} x2={28} y2={-290} {...p} /></g>;
      default: return <g><line x1={-27} y1={-284} x2={-9} y2={-284} {...p} /><line x1={9} y1={-284} x2={27} y2={-284} {...p} /></g>;
    }
  };
  const Leg = ({ox, a}: {ox: number; a: number}) =>
    sit ? (
      <g transform={`translate(${ox},-110)`}>
        <rect x={-11} y={-11} width={73} height={22} rx={11} fill={pants} {...sw} />
        <g transform="translate(62,0)">
          <rect x={-11} y={-6} width={22} height={61} rx={11} fill={pants} {...sw} />
          <ellipse cx={10} cy={55} rx={19} ry={9} fill="#2f2f2f" {...sw} />
        </g>
      </g>
    ) : (
      <g transform={`translate(${ox},-110) rotate(${a})`}>
        <rect x={-11} y={0} width={22} height={100} rx={11} fill={pants} {...sw} />
        <ellipse cx={5} cy={102} rx={19} ry={9} fill="#2f2f2f" {...sw} />
      </g>
    );
  const Arm = ({side, deg}: {side: 1 | -1; deg: number}) => (
    <g transform={`translate(${side * 42},-200) rotate(${-side * deg})`}>
      <rect x={-10} y={-4} width={20} height={88} rx={10} fill={skin} {...sw} />
      <circle cx={0} cy={84} r={11} fill={skin} {...sw} />
      <rect x={-12} y={-6} width={24} height={36} rx={11} fill={shirt} {...sw} />
    </g>
  );

  return (
    <g transform={`translate(${x + jx},${y + jy + (float + dy) * s}) scale(${flip ? -s : s},${s})`} opacity={opacity}>
      <ellipse cx={0} cy={-dy + 4} rx={62} ry={11} fill="rgba(0,0,0,0.22)" />
      <Leg ox={-19} a={legA} />
      <Leg ox={19} a={-legA} />
      <rect x={-10} y={-234} width={20} height={20} fill={skin} {...sw} />
      <rect x={-42} y={-218} width={84} height={118} rx={32} fill={shirt} {...sw} />
      <path d="M-14,-218 Q0,-200 14,-218" fill="none" stroke={OL} strokeWidth={3} />
      <Arm side={-1} deg={armL - aw} />
      <Arm side={1} deg={armR + aw} />
      <ellipse cx={-44} cy={-258} rx={7} ry={11} fill={skin} {...sw} />
      <ellipse cx={44} cy={-258} rx={7} ry={11} fill={skin} {...sw} />
      <ellipse cx={0} cy={-262} rx={44} ry={49} fill={skin} {...sw} />
      <path d="M-46,-266 Q-52,-322 0,-318 Q52,-322 46,-266 Q30,-294 0,-292 Q-30,-294 -46,-266 Z" fill={hair} {...sw} />
      {tuft && <path d="M-4,-317 Q2,-340 16,-327" fill="none" stroke={OL} strokeWidth={9} strokeLinecap="round" />}
      {tuft && <path d="M-4,-317 Q2,-340 16,-327" fill="none" stroke={hair} strokeWidth={4} strokeLinecap="round" />}
      {expr === 'laugh' ? (<g><Eye cx={-17} r={9} px={0} py={0} blink={false} arc /><Eye cx={17} r={9} px={0} py={0} blink={false} arc /></g>) : (<g><Eye cx={-17} r={er} px={px} py={py} blink={blink} /><Eye cx={17} r={er} px={px} py={py} blink={blink} /></g>)}
      {brows()}
      {mouth()}
      {big && <path d={`M52,${-296 + (fr % 40) * 0.5} q-8,14 0,18 q8,-4 0,-18 z`} fill="#7fd3ff" {...sw} strokeWidth={2} />}
    </g>
  );
};
