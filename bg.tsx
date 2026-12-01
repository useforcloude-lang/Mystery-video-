import React from 'react';
import {FONT} from './ui';

const OL = '#222';
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg viewBox="0 0 1080 1080" width={1080} height={1080} style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
);
const flick = (t: number, k = 1) => (Math.sin(t * 23 * k) * Math.sin(t * 7.3 * k) > 0.55 ? 0.35 : 1);

export const NightBuilding: React.FC<{t: number}> = ({t}) => {
  const stars = Array.from({length: 46}, (_, i) => ({x: (i * 397) % 1080, y: (i * 211) % 380, r: 1.2 + (i % 3)}));
  return (
    <Svg>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050a1f" /><stop offset="1" stopColor="#1f2d58" /></linearGradient>
        <radialGradient id="glow"><stop offset="0" stopColor="#f4f1d0" stopOpacity=".5" /><stop offset="1" stopColor="#f4f1d0" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1080} height={1080} fill="url(#sky)" />
      {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))} />)}
      <circle cx={860} cy={170} r={150} fill="url(#glow)" />
      <circle cx={860} cy={170} r={62} fill="#f4f1d0" />
      <circle cx={842} cy={156} r={10} fill="#ddd9b4" /><circle cx={880} cy={190} r={14} fill="#ddd9b4" />
      <rect x={0} y={930} width={1080} height={150} fill="#0d1322" />
      <rect x={150} y={470} width={780} height={470} fill="#2b3048" stroke={OL} strokeWidth={4} />
      <rect x={138} y={448} width={804} height={26} fill="#3a405c" stroke={OL} strokeWidth={4} />
      <rect x={225} y={368} width={100} height={82} fill="#343a56" stroke={OL} strokeWidth={4} />
      <rect x={252} y={394} width={46} height={56} fill="#11141f" stroke={OL} strokeWidth={3} />
      <rect x={700} y={392} width={110} height={56} rx={10} fill="#3b4260" stroke={OL} strokeWidth={4} />
      <line x1={715} y1={448} x2={715} y2={430} stroke={OL} strokeWidth={5} /><line x1={795} y1={448} x2={795} y2={430} stroke={OL} strokeWidth={5} />
      <rect x={400} y={488} width={280} height={40} rx={8} fill="#e8eaf2" stroke={OL} strokeWidth={3} />
      <text x={540} y={518} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill="#222">ভয়েস হোস্টেল – ২য় বিল্ডিং</text>
      {[0, 1].map((r) => [0, 1, 2, 3, 4, 5].map((c) => {
        const lit = (r === 0 && c === 2) || (r === 1 && c === 4);
        return <rect key={`${r}${c}`} x={200 + c * 120} y={565 + r * 200} width={70} height={95} rx={6} fill={lit ? '#ffd86b' : '#141829'} opacity={lit ? flick(t, 0.3 + c * 0.1) : 1} stroke={OL} strokeWidth={3} />;
      }))}
      <rect x={490} y={820} width={100} height={120} fill="#141829" stroke={OL} strokeWidth={4} />
      <circle cx={140} cy={900} r={70} fill="#0a1a14" /><circle cx={90} cy={930} r={55} fill="#0a1a14" /><circle cx={980} cy={910} r={65} fill="#0a1a14" />
      {[0, 1, 2].map((i) => <ellipse key={i} cx={((t * 30 + i * 400) % 1500) - 200} cy={880 + i * 30} rx={260} ry={34} fill="#fff" opacity={0.07} />)}
    </Svg>
  );
};

export const RoomBg: React.FC<{t: number; bedL?: boolean; bedR?: boolean; door?: boolean; lamp?: number}> = ({t, bedL = true, bedR = true, door, lamp = 1}) => (
  <Svg>
    <rect width={1080} height={1080} fill="#cdb79a" />
    <rect y={800} width={1080} height={280} fill="#8a6a4b" />
    <rect y={790} width={1080} height={14} fill="#6b4f35" />
    <rect x={430} y={150} width={220} height={250} fill="#14214a" stroke={OL} strokeWidth={6} />
    <line x1={540} y1={150} x2={540} y2={400} stroke={OL} strokeWidth={5} /><line x1={430} y1={275} x2={650} y2={275} stroke={OL} strokeWidth={5} />
    <circle cx={590} cy={210} r={22} fill="#f4f1d0" />
    <circle cx={200} cy={230} r={52} fill="#fff" stroke={OL} strokeWidth={5} />
    <line x1={200} y1={230} x2={200} y2={196} stroke={OL} strokeWidth={5} strokeLinecap="round" /><line x1={200} y1={230} x2={222} y2={236} stroke={OL} strokeWidth={5} strokeLinecap="round" />
    {bedL && <g><rect x={40} y={742} width={340} height={44} rx={10} fill="#6fa3d8" stroke={OL} strokeWidth={4} /><rect x={40} y={786} width={340} height={14} fill="#5a4330" stroke={OL} strokeWidth={4} /><rect x={44} y={720} width={90} height={26} rx={12} fill="#fff" stroke={OL} strokeWidth={3} /></g>}
    {bedR && <g><rect x={700} y={742} width={340} height={44} rx={10} fill="#d86f6f" stroke={OL} strokeWidth={4} /><rect x={700} y={786} width={340} height={14} fill="#5a4330" stroke={OL} strokeWidth={4} /><rect x={946} y={720} width={90} height={26} rx={12} fill="#fff" stroke={OL} strokeWidth={3} /></g>}
    {door && <g><rect x={790} y={330} width={200} height={470} fill="#7a5230" stroke={OL} strokeWidth={5} /><rect x={815} y={360} width={150} height={190} fill="#8c6038" stroke={OL} strokeWidth={3} /><circle cx={820} cy={600} r={12} fill="#d9b44a" stroke={OL} strokeWidth={3} /><rect x={824} y={575} width={44} height={14} fill="#bbb" stroke={OL} strokeWidth={3} /></g>}
    <path d="M300,40 L780,40 L1080,0 L0,0 Z" fill="none" />
    <circle cx={540} cy={20} r={0} />
    <rect x={0} y={0} width={1080} height={1080} fill="#000" opacity={0.28 + (1 - lamp) * 0.4} />
  </Svg>
);

export const CorridorBg: React.FC<{t: number; lightOn: boolean; doorOpen: boolean; doorShake?: number}> = ({t, lightOn, doorOpen, doorShake = 0}) => (
  <Svg>
    <rect width={1080} height={1080} fill="#a7b3a2" />
    <rect y={0} width={1080} height={230} fill="#8c9788" />
    <rect y={800} width={1080} height={280} fill="#6f7466" />
    <rect y={790} width={1080} height={14} fill="#4e5347" />
    {[120, 360].map((x) => <g key={x}><rect x={x} y={380} width={130} height={420} fill="#7a5230" stroke={OL} strokeWidth={5} /><circle cx={x + 105} cy={600} r={9} fill="#d9b44a" stroke={OL} strokeWidth={3} /></g>)}
    <rect x={540} y={420} width={130} height={90} fill="#d8c79a" stroke={OL} strokeWidth={4} />
    <rect x={702} y={535} width={36} height={56} rx={6} fill="#eee" stroke={OL} strokeWidth={4} /><rect x={714} y={548} width={12} height={22} fill="#999" stroke={OL} strokeWidth={2} />
    <g transform={`translate(${doorShake},0)`}>
      <rect x={800} y={380} width={130} height={420} fill={doorOpen ? '#10141c' : '#3a7ca5'} stroke={OL} strokeWidth={5} />
      {!doorOpen && <circle cx={905} cy={600} r={9} fill="#d9b44a" stroke={OL} strokeWidth={3} />}
      {doorOpen && <polygon points="930,380 990,395 990,780 930,800" fill="#3a7ca5" stroke={OL} strokeWidth={4} />}
      <rect x={805} y={320} width={120} height={44} rx={8} fill="#fff" stroke={OL} strokeWidth={4} />
      <text x={865} y={352} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill="#222">ওয়াশরুম</text>
    </g>
    <rect x={500} y={0} width={80} height={26} fill="#555" stroke={OL} strokeWidth={3} />
    <ellipse cx={540} cy={38} rx={70} ry={16} fill={lightOn ? '#fff7c2' : '#3b3b3b'} stroke={OL} strokeWidth={4} opacity={lightOn ? flick(t, 0.2) : 1} />
    {lightOn && <polygon points="470,50 610,50 800,800 280,800" fill="#fff7c2" opacity={0.14} />}
  </Svg>
);

export const StairsBg: React.FC<{t: number}> = ({t}) => (
  <Svg>
    <defs><linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0e18" /><stop offset="1" stopColor="#1d2333" /></linearGradient></defs>
    <rect width={1080} height={1080} fill="url(#st)" />
    <polygon points="0,0 300,260 300,800 0,1080" fill="#161b29" /><polygon points="1080,0 780,260 780,800 1080,1080" fill="#161b29" />
    {Array.from({length: 7}, (_, i) => {
      const w = 780 - i * 60, y = 1000 - i * 80;
      return <rect key={i} x={540 - w / 2} y={y} width={w} height={80} fill={i % 2 ? '#2a3146' : '#232a3d'} stroke={OL} strokeWidth={3} />;
    })}
    <rect x={430} y={250} width={220} height={310} fill="#59606e" stroke={OL} strokeWidth={6} />
    <rect x={455} y={280} width={170} height={250} fill="#4b515e" stroke={OL} strokeWidth={4} />
    <rect x={500} y={400} width={80} height={14} fill="#999" stroke={OL} strokeWidth={3} />
    <rect x={518} y={420} width={44} height={40} rx={6} fill="#c9a227" stroke={OL} strokeWidth={4} />
    <path d="M500,420 Q540,470 580,420" fill="none" stroke="#888" strokeWidth={5} />
    <ellipse cx={540} cy={160} rx={46} ry={12} fill="#cfe3ff" opacity={flick(t, 0.5)} stroke={OL} strokeWidth={3} />
    <polygon points="500,170 580,170 720,560 360,560" fill="#cfe3ff" opacity={0.07 * flick(t, 0.5)} />
  </Svg>
);
