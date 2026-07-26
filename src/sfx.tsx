import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

/** [tên file không đuôi .wav trong public/audio, frame cục bộ, volume] */
export type Cue = readonly [
  file:
    | "whoosh"
    | "ting"
    | "pop"
    | "popwhine"
    | "riser"
    | "tick"
    | "chime"
    | "stamp"
    | "thud",
  frame: number,
  volume: number,
];

/**
 * Đặt các SFX đúng frame cue của spec. Frame tính theo ngữ cảnh nơi <Sfx>
 * được mount (trong SceneShell → frame cục bộ của scene, khớp spec).
 */
export const Sfx: React.FC<{ cues: readonly Cue[] }> = ({ cues }) => (
  <>
    {cues.map(([file, frame, volume], i) => (
      <Sequence
        key={`${file}-${frame}-${i}`}
        from={frame}
        layout="none"
        name={`sfx ${file}@${frame}`}
      >
        <Audio src={staticFile(`audio/${file}.wav`)} volume={volume} />
      </Sequence>
    ))}
  </>
);
