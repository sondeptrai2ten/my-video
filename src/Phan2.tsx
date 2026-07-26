import React from "react";
import { AbsoluteFill } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { C, FONT } from "./theme";
import { Sfx, type Cue } from "./sfx";
import { Scene06 } from "./scenes/Scene06";
import { Scene07 } from "./scenes/Scene07";
import { Scene08 } from "./scenes/Scene08";
import { Scene09 } from "./scenes/Scene09";
import { Scene10 } from "./scenes/Scene10";
import { Scene11 } from "./scenes/Scene11";
import { Scene12 } from "./scenes/Scene12";

/**
 * Composition `Phan2` — 3540f = 118s @30fps.
 * Mốc tuyệt đối theo spec: S6 0–720 · S7 720–1380 · S8 1380–2160
 * · S9 2160–2760 · S10 2760–3180 · S11 3180–3372 · S12 3372–3540.
 *
 * 720+672+792+612+432+204+180 − 6×12 = 3540.
 */

// Whoosh chuyển cảnh (frame tuyệt đối — xem ghi chú ở Phan1):
// S6 f708 · S7 f648 · S8 f768 · S9 f588 · S10 f408 · S11 f180.
const WHOOSHES: readonly Cue[] = [
  ["whoosh", 708, 0.6],
  ["whoosh", 1368, 0.6],
  ["whoosh", 2148, 0.6],
  ["whoosh", 2748, 0.6],
  ["whoosh", 3168, 0.6],
  ["whoosh", 3360, 0.6],
];

export const Phan2: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily: FONT }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={720}>
        <Scene06 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence durationInFrames={672}>
        <Scene07 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence durationInFrames={792}>
        <Scene08 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence durationInFrames={612}>
        <Scene09 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence durationInFrames={432}>
        <Scene10 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence durationInFrames={204}>
        <Scene11 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence durationInFrames={180}>
        <Scene12 />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Sfx cues={WHOOSHES} />
  </AbsoluteFill>
);
