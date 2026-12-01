import React from 'react';
import {AbsoluteFill, interpolate as I} from 'remotion';
import {BD, L3, L4, speaking} from './data';
import {Character} from './chars';
import {CorridorBg, NightBuilding, RoomBg, StairsBg} from './bg';
import {Bubble, Feet, FONT, Pill, QMark, Thought, cl, useT} from './ui';

const A = {shirt: '#4a90d9', pants: '#4b5563', hair: '#1f1f1f'}; // ভীতু ছাত্র
const Bc = {shirt: '#f4c542', pants: '#222831', hair: '#2a1d14', tuft: true}; // দুষ্টু রুমমেট
const X = {shirt: '#4caf7a', pants: '#6b4f3a', hair: '#5a3a22'}; // এক্সট্রা
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg viewBox="0 0 1080 1080" width={1080} height={1080} style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
);

// সিন ১: রাতের হোস্টেল (ক্যারেক্টারবিহীন)
export const Scene1: React.FC = () => {
  const t = useT(0);
  const p = I(t, [0, BD[1]], [0, 1], cl);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '540px 450px', transform: `translateY(${p * 90}px) scale(${1 + p * 0.85})`}}>
        <NightBuilding t={t} />
      </div>
      <Pill t={t} from={0.4} to={13.9} text="টাঙ্গাইল সরকারি MATS • ভয়েস হোস্টেল" />
      <QMark x={540} y={330} size={110} t={t} from={13.1} />
    </AbsoluteFill>
  );
};

// সিন ২: ছাদে পায়ের শব্দ
export const Scene2: React.FC = () => {
  const t = useT(1);
  const hear = t > 19.5;
  return (
    <AbsoluteFill>
      <RoomBg t={t} lamp={hear ? (Math.sin(t * 25) > 0.6 ? 0.5 : 1) : 1} />
      <Svg>
        <Character x={200} y={800} sit {...A} expr={hear ? 'scared' : 'neutral'} lookY={hear ? -1 : 0} tremble={t > 20.2} armR={hear ? 0 : 20} />
        <Character x={880} y={800} sit flip {...Bc} expr={hear ? 'worried' : 'smirk'} lookY={hear ? -1 : 0} tremble={t > 21} seed={3} />
        <Character x={540} y={830} {...X} expr={hear ? 'shock' : 'neutral'} lookY={hear ? -1 : 0} armL={hear ? 0 : 150} armR={hear ? 0 : 150} tremble={t > 22} seed={5} />
      </Svg>
      <Thought x={540} y={290} t={t} from={19.6} to={23.4}><Feet t={t} /></Thought>
      <QMark x={200} y={375} t={t} from={24.4} />
      <QMark x={880} y={375} t={t} from={24.7} />
      <QMark x={540} y={330} t={t} from={25.0} />
    </AbsoluteFill>
  );
};

// সিন ৩: দুই রুমমেটের কথোপকথন
export const Scene3: React.FC = () => {
  const t = useT(2);
  const z = I(t, [27.5, 40], [1, 1.07], cl);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '540px 520px', transform: `scale(${z})`}}>
        <RoomBg t={t} />
        <Svg>
          <Character x={220} y={800} sit {...A} expr="scared" talking={speaking(L3, 'A', t)} lookX={1} tremble={t > 33} />
          <Character x={860} y={800} sit flip {...Bc} expr="smirk" talking={speaking(L3, 'B', t)} lookX={1} armR={t > 37.4 ? 60 : 0} seed={4} />
        </Svg>
      </div>
      {L3.map((l, i) => <Bubble key={i} t={t} from={l.s} to={l.e} text={l.t} x={l.w === 'A' ? 230 : 850} y={400} w={560} />)}
    </AbsoluteFill>
  );
};

// সিন ৪: করিডর, লাইট বন্ধ, দৌড়, রুমে ফেরা
export const Scene4: React.FC = () => {
  const t = useT(3);
  if (t >= 51.15) {
    return (
      <AbsoluteFill>
        <RoomBg t={t} />
        <Svg>
          <Character x={300} y={830} {...A} expr="angry" talking={speaking(L4, 'A', t)} tremble lookX={1} />
          <Character x={760} y={830} flip {...Bc} expr="laugh" tremble seed={4} />
        </Svg>
        {L4.filter((l) => l.s >= 51).map((l, i) => <Bubble key={i} t={t} from={l.s} to={l.e} text={l.t} x={300} y={370} w={600} />)}
      </AbsoluteFill>
    );
  }
  const off = t >= 44.5;
  const inside = t >= 43.6 && t < 48;
  const aX = t < 43.1 ? I(t, [40, 43.1], [150, 840], cl) : t < 48 ? 840 : I(t, [48, 49.3], [840, 200], cl);
  const aWalk = (t >= 40 && t < 43.1) || (t >= 48 && t < 49.3);
  const aOp = t < 43.1 ? 1 : t < 43.6 ? I(t, [43.1, 43.6], [1, 0], cl) : t < 48 ? 0 : 1;
  const bX = I(t, [40, 42.6], [40, 560], cl);
  const bWalk = t < 42.6;
  const doorOpen = (t > 43.0 && t < 43.8) || t >= 47.9;
  const doorShake = t > 44.6 && t < 47.8 ? Math.sin(t * 60) * 4 : 0;
  const bArm = t > 44.2 && t < 45.4 ? 88 : 0;
  const bExpr = t < 44.4 ? 'smirk' : t < 47.8 ? 'smirk' : 'laugh';
  return (
    <AbsoluteFill>
      <CorridorBg t={t} lightOn={!off} doorOpen={doorOpen} doorShake={doorShake} />
      {off && <div style={{position: 'absolute', inset: 0, background: 'rgba(2,4,14,0.8)'}} />}
      <div style={{position: 'absolute', inset: 0, filter: off ? 'brightness(0.55)' : 'none'}}>
        <Svg>
          <Character x={aX} y={830} {...A} opacity={aOp} walk={aWalk} flip={t >= 48} expr={t >= 48 ? 'shock' : 'scared'} talking={speaking(L4, 'A', t) && !inside} tremble={t > 44.5} lookX={1} />
          <Character x={bX} y={830} {...Bc} walk={bWalk} expr={bExpr} talking={speaking(L4, 'B', t) && t < 47.8 || t >= 49.4 && t < 51} armR={bArm} seed={4} tremble={t > 47.8 && t < 49.4} />
        </Svg>
      </div>
      <Bubble t={t} from={39.98} to={43.08} text={L4[0].t} x={aX} y={365} w={560} />
      <Bubble t={t} from={43.16} to={44.48} text={L4[1].t} x={560} y={365} w={420} />
      <Bubble t={t} from={44.56} to={47.8} text={L4[2].t} x={860} y={360} w={560} />
      <Bubble t={t} from={47.86} to={49.38} text={L4[3].t} x={560} y={365} w={420} />
      <Bubble t={t} from={49.44} to={50.95} text={L4[4].t} x={560} y={365} w={520} />
    </AbsoluteFill>
  );
};

// সিন ৫: রুমে ফেরা → সিঁড়ি → ছাদের বন্ধ দরজা
export const Scene5: React.FC = () => {
  const t = useT(4);
  if (t < 60.6) {
    const hear = t > 58.1;
    return (
      <AbsoluteFill>
        <RoomBg t={t} bedR={false} door lamp={hear && Math.sin(t * 22) > 0.5 ? 0.5 : 1} />
        <Svg>
          <Character x={170} y={800} sit {...A} expr={hear ? 'shock' : 'worried'} lookX={hear ? 0 : 1} lookY={hear ? -1 : 0} tremble={hear} />
          <Character x={310} y={800} sit {...Bc} expr={hear ? 'scared' : 'smirk'} lookY={hear ? -1 : 0} tremble={hear} seed={4} />
          {hear && Array.from({length: 14}, (_, i) => <circle key={i} cx={(i * 83) % 1080} cy={((t - 58.1) * 260 + i * 97) % 760} r={3} fill="#e8dcc6" opacity={0.7} />)}
        </Svg>
        <QMark x={240} y={330} t={t} from={59.4} ch="!" bg="#ff6b6b" />
      </AbsoluteFill>
    );
  }
  const p = I(t, [60.6, 70.0], [0, 1], cl);
  const hit = t >= 69.95;
  const shake = hit ? Math.sin(t * 90) * 10 : Math.sin(t * 3) * 3;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '540px 400px', transform: `translate(${shake}px,${I(p, [0, 1], [0, 70])}px) scale(${1 + p * 1.5})`}}>
        <StairsBg t={t} />
      </div>
      {t >= 70.02 && <AbsoluteFill style={{background: '#000'}} />}
    </AbsoluteFill>
  );
};

// সিন ৬: টাইটেল কার্ড
export const Scene6: React.FC = () => {
  const t = useT(5);
  const sc = I(t - 70.4, [0, 0.2, 0.4], [1.5, 0.94, 1], cl);
  const o = I(t, [70.4, 70.55], [0, 1], cl);
  const q = I(t, [71.0, 71.5], [0, 1], cl);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, #1a0d12 0%, #000 75%)', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
      <div style={{opacity: o, transform: `scale(${sc})`, fontFamily: FONT, fontWeight: 700, fontSize: 96, color: '#f8f8f8', textAlign: 'center', lineHeight: 1.15, padding: '0 50px', textShadow: '0 0 30px rgba(230,57,70,0.7)'}}>
        দ্বিতীয় বিল্ডিংয়ের <span style={{color: '#e63946'}}>রহস্য!</span>
      </div>
      <div style={{width: I(t, [70.6, 71.1], [0, 520], cl), height: 6, background: '#e63946', borderRadius: 3, marginTop: 24}} />
      <div style={{opacity: q, marginTop: 34, fontFamily: FONT, fontWeight: 500, fontSize: 38, color: '#d6d6d6', textAlign: 'center', padding: '0 70px', lineHeight: 1.35}}>
        কিছু শব্দের ব্যাখ্যা পাওয়া যায়, কিছু প্রশ্ন থেকেই যায়...
      </div>
    </AbsoluteFill>
  );
};
