import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { C, FONT } from "./theme";
import { Sfx, type Cue } from "./sfx";
import { Scene01 } from "./scenes/Scene01";
import { Scene02 } from "./scenes/Scene02";
import { Scene03 } from "./scenes/Scene03";
import { Scene04 } from "./scenes/Scene04";
import { Scene05 } from "./scenes/Scene05";

/**
 * Composition `Phan1` — 3660f = 122s @30fps (đã tăng nhịp theo góp ý).
 * Mốc tuyệt đối: S1 0–420 · S2 420–720 · S3 720–1140 · S4 1140–3240
 * · S5 3240–3660.
 *
 * Mỗi transition fade 12f chồng lên 12f pre-roll của scene sau (xem shell.tsx),
 * nên duration từng sequence = thời lượng nội dung + 12 (trừ S1) và tổng vẫn
 * đúng 3660f: 420+312+432+2112+432 − 4×12 = 3660.
 */

const DURATION = 3660;

// Whoosh chuyển cảnh + nhịp beat của S4 (frame TUYỆT ĐỐI để đuôi 450ms không
// bị cắt khi scene unmount). Chuyển cảnh: S1→S2 408 · S2→S3 708 · S3→S4 1128
// · S4→S5 3228 · S5→hết 3648. Beat trong S4: 1278 · 1998 · 2598.
const WHOOSHES: readonly Cue[] = [
  ["whoosh", 408, 0.6],
  ["whoosh", 708, 0.6],
  ["whoosh", 1128, 0.6],
  ["whoosh", 1278, 0.6],
  ["whoosh", 1998, 0.6],
  ["whoosh", 2598, 0.6],
  ["whoosh", 3228, 0.6],
  ["whoosh", 3648, 0.6],
];

export const Phan1: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily: FONT }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={420}>
        <Scene01 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence durationInFrames={312}>
        <Scene02 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence durationInFrames={432}>
        <Scene03 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence durationInFrames={2112}>
        <Scene04 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence durationInFrames={432}>
        <Scene05 />
      </TransitionSeries.Sequence>
    </TransitionSeries>

    {/* Nhạc nền toàn Phần 1 — fade in 30f đầu, fade out 60f cuối, âm lượng nhẹ */}
    <Audio
      src={staticFile("audio/music.mp3")}
      volume={(f) =>
        0.18 *
        interpolate(f, [0, 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }) *
        interpolate(f, [DURATION - 60, DURATION], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      }
    />

    <Sfx cues={WHOOSHES} />
  </AbsoluteFill>
);
