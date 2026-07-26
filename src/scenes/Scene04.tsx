import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { SceneShell } from "../shell";
import { C } from "../theme";
import { Sfx, type Cue } from "../sfx";
import { Beat40 } from "./scene04/Beat40";
import { Beat4A } from "./scene04/Beat4A";
import { Beat4B } from "./scene04/Beat4B";
import { Beat4C } from "./scene04/Beat4C";

/**
 * SCENE 4 — Logo + 3 giải pháp (spec f0–2100, tuyệt đối 1800–3900).
 * 4 nhịp: 4.0 logo (0–150) · 4A Blockchain (150–870) · 4B AI (870–1470)
 * · 4C Chấm điểm + Khiếu nại (1470–2100).
 *
 * Chuỗi lồng dùng cùng mô hình pre-roll 12f như cấp composition: nhịp sau
 * transition dài thêm 12f để fade nằm ở [cắt−12, cắt] và f0 nội dung của
 * mỗi nhịp rơi đúng mốc spec (150 / 870 / 1470).
 *
 * Toàn bộ audio cue của scene 4 (trừ whoosh chuyển cảnh — đặt ở cấp
 * composition) gom tại đây theo frame cục bộ scene, khớp từng dòng
 * "Audio cue" trong spec.
 */
const CUES: readonly Cue[] = [
  // 4.0 — logo mở
  ["ting", 12, 0.5],
  // 4A — header + 3 khối chain + 3 headline bullet
  ["ting", 156, 0.6],
  ["pop", 195, 0.5],
  ["pop", 225, 0.5],
  ["pop", 255, 0.5],
  ["ting", 210, 0.45],
  ["ting", 375, 0.45],
  ["ting", 540, 0.45],
  // 4A — demo giả mạo
  ["thud", 405, 0.55],
  // 4A — tường khối chặn tên trộm + dấu ✕
  ["thud", 750, 0.6],
  ["thud", 768, 0.6],
  ["thud", 786, 0.6],
  ["pop", 816, 0.5],
  // 4B — header + 3 headline bullet
  ["ting", 876, 0.6],
  ["ting", 900, 0.45],
  ["ting", 1065, 0.45],
  ["ting", 1230, 0.45],
  // 4B — 4 chip AI + badge "Con người quyết định cuối"
  ["pop", 990, 0.4],
  ["pop", 1010, 0.4],
  ["pop", 1030, 0.4],
  ["pop", 1050, 0.4],
  ["ting", 1130, 0.5],
  // 4B — 6 items giấy tờ bay đi + 9 tiếng tick đồng hồ
  ["pop", 1332, 0.35],
  ["pop", 1344, 0.35],
  ["pop", 1356, 0.35],
  ["pop", 1368, 0.35],
  ["pop", 1380, 0.35],
  ["pop", 1392, 0.35],
  ["tick", 1332, 0.45],
  ["tick", 1347, 0.45],
  ["tick", 1362, 0.45],
  ["tick", 1377, 0.45],
  ["tick", 1392, 0.45],
  ["tick", 1407, 0.45],
  ["tick", 1422, 0.45],
  ["tick", 1437, 0.45],
  ["tick", 1452, 0.45],
  // 4C — header + 3 sao tô đầy + 5 lần kính lúp đáp dòng
  ["ting", 1476, 0.6],
  ["ting", 1620, 0.65],
  ["ting", 1680, 0.65],
  ["ting", 1740, 0.65],
  ["tick", 1890, 0.35],
  ["tick", 1932, 0.35],
  ["tick", 1974, 0.35],
  ["tick", 2016, 0.35],
  ["tick", 2058, 0.35],
];

export const Scene04: React.FC = () => (
  <SceneShell bg={C.surface}>
    <TransitionSeries>
      {/* 4.0 — logo (0–150), không pre-roll vì là nhịp đầu */}
      <TransitionSeries.Sequence durationInFrames={150}>
        <SceneShell bg={C.surface} preroll={false}>
          <Beat40 />
        </SceneShell>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      {/* 4A — Blockchain (150–870): 12 + 720 */}
      <TransitionSeries.Sequence durationInFrames={732}>
        <SceneShell bg={C.bg}>
          <Beat4A />
        </SceneShell>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      {/* 4B — AI (870–1470): 12 + 600 */}
      <TransitionSeries.Sequence durationInFrames={612}>
        <SceneShell bg={C.bg}>
          <Beat4B />
        </SceneShell>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      {/* 4C — Chấm điểm + Khiếu nại từng khoản (1470–2100): 12 + 630 */}
      <TransitionSeries.Sequence durationInFrames={642}>
        <SceneShell bg={C.bg}>
          <Beat4C />
        </SceneShell>
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Sfx cues={CUES} />
  </SceneShell>
);
