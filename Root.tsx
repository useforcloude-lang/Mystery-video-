import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import {FPS, TOTAL} from './data';
export const Root: React.FC = () => (
  <Composition id="SecondBuildingMystery" component={Video} durationInFrames={TOTAL} fps={FPS} width={1080} height={1080} />
);
