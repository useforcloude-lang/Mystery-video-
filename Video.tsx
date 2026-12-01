import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate as I, staticFile, useCurrentFrame} from 'remotion';
import {BD, CAPS, FPS, f} from './data';
import {Scene1, Scene2, Scene3, Scene4, Scene5, Scene6} from './scenes';
import {Caption, Vignette, Watermark, cl} from './ui';

const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6];
// সাউন্ড ইফেক্ট: [শুরু(সে), ফাইল, ভলিউম, দৈর্ঘ্য(সে)] — ভয়েসওভারের চেয়ে সবসময় কম
const SFX: [number, string, number, number][] = [
  [0, 'crickets', 0.1, 27.5], [0, 'wind', 0.16, 27.5], [60.6, 'wind', 0.14, 10],
  [14.15, 'sweep', 0.3, 1], [27.35, 'sweep', 0.3, 1], [39.85, 'sweep', 0.3, 1], [51.0, 'woosh', 0.3, 2.3], [60.4, 'woosh', 0.3, 2.3],
  [19.3, 'roof_steps', 0.4, 6], [30.8, 'roof_steps', 0.28, 2.6], [58.1, 'roof_steps', 0.42, 4],
  [19.6, 'pop', 0.25, 1], [24.4, 'pop', 0.3, 1], [24.7, 'pop', 0.3, 1], [25.0, 'pop', 0.3, 1], [13.1, 'pop', 0.3, 1], [59.4, 'pop', 0.3, 1],
  [40.1, 'walk_steps', 0.35, 3.2], [43.3, 'creak', 0.3, 1.4], [47.9, 'creak', 0.3, 1.4],
  [44.42, 'switch_click', 0.6, 0.5], [44.5, 'sting', 0.35, 1.6], [44.5, 'impact', 0.45, 0.6],
  [48.0, 'run_steps', 0.5, 2.3],
  [69.95, 'boom', 0.8, 3], [69.95, 'impact', 0.6, 0.6], [70.4, 'hit', 0.4, 0.6], [70.45, 'slide', 0.35, 1.1],
];
const SHAKES: [number, number, number][] = [[19.4, 21.2, 4], [44.5, 45.0, 14], [46.7, 47.8, 6], [47.9, 49.4, 8], [48, 50.2, 5], [69.95, 70.3, 22]];
const DIPS = [14.3, 27.5, 40, 51.15, 54.5, 60.6];

export const Video: React.FC = () => {
  const fr = useCurrentFrame();
  const t = fr / FPS;
  let amp = 0;
  SHAKES.forEach(([a, b, k]) => { if (t >= a && t <= b) amp = Math.max(amp, k); });
  const sx = Math.sin(fr * 2.3) * amp, sy = Math.cos(fr * 3.1) * amp;
  const dip = Math.max(0, ...DIPS.map((b) => I(t, [b - 0.12, b, b + 0.25], [0, 0.85, 0], cl)));
  // ড্রোন: লাইট বন্ধের মুহূর্তে হঠাৎ নীরবতা → জোরালো আঘাত
  const droneVol = (g: number) => {
    const s = g / FPS;
    if (s < 44.1) return 0.2;
    if (s < 44.5) return 0.02;
    if (s < 51.1) return 0.38;
    if (s < 70.0) return 0.22 + I(s, [58, 70], [0, 0.18], cl);
    return I(s, [70.0, 70.3], [0.3, 0], cl);
  };
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={staticFile('voice.mp3')} volume={1} />
      <Audio src={staticFile('sfx/drone.wav')} volume={droneVol} />
      {SFX.map(([at, file, vol, dur], i) => (
        <Sequence key={i} from={f(at)} durationInFrames={Math.max(1, f(dur))}>
          <Audio src={staticFile(`sfx/${file}.wav`)} volume={vol} loop={file === 'crickets'} />
        </Sequence>
      ))}
      <AbsoluteFill style={{transform: `translate(${sx}px,${sy}px) scale(${amp ? 1.04 : 1})`}}>
        {SCENES.map((S, i) => (
          <Sequence key={i} from={f(BD[i])} durationInFrames={f(BD[i + 1]) - f(BD[i])}>
            <S />
          </Sequence>
        ))}
      </AbsoluteFill>
      <Vignette a={t > 70 ? 0 : 0.5} />
      <AbsoluteFill style={{background: '#000', opacity: dip, pointerEvents: 'none'}} />
      <Caption t={t} caps={CAPS} />
      <Watermark />
    </AbsoluteFill>
  );
};
