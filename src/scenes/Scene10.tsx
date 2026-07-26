import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneShell } from "../shell";
import { Sfx, type Cue } from "../sfx";
import { C, EASE_IN_OUT, POP_SPRING, ramp, rampV } from "../theme";

/**
 * SCENE 10 — Dự phóng tài chính (spec f0 = 2760 tuyệt đối | 420f | 92s–106s).
 * Spec: spec/animation-spec.md — SCENE 10. Nền `bg`. SceneShell cộng pre-roll
 * 12f → useCurrentFrame() trong children = frame cục bộ khớp spec.
 * Ràng buộc dữ liệu [ĐÃ DUYỆT]: CHỈ các con số có trong kịch bản — không
 * trục giá trị, không %, không số nào khác. Whoosh @f408 do Phan2 phát.
 * Giữ khung tĩnh f240–408: không phần tử mới sau f240.
 */

// Trục chân y=830, x 510→1410, dày 4px.
const AXIS = { x0: 510, x1: 1410, y: 830, h: 4 } as const;

// 2 cột MRR (chỉ số liệu kịch bản).
const BAR1 = { cx: 760, w: 200, h: 220, from: 60, to: 120 } as const; // indigo
const BAR2 = { cx: 1160, w: 200, h: 480, from: 150, to: 210 } as const; // orange

// Mũi tên xu hướng nối 2 đỉnh (đỉnh cột 1 y=610 → đỉnh cột 2 y=350), đi
// trong khoảng trống giữa 2 cột để không đè nhãn số; draw 210–240.
// (Điểm đầu/cuối đã soát bằng still render để không chạm chữ "/tháng"
// của nhãn cột 1 lẫn mép trái cột 2.)
const A_S = { x: 940, y: 588 } as const;
const A_E = { x: 1054, y: 347 } as const;
const A_LEN = Math.hypot(A_E.x - A_S.x, A_E.y - A_S.y);
const UX = (A_E.x - A_S.x) / A_LEN;
const UY = (A_E.y - A_S.y) / A_LEN;
const HEAD_L = 24;
const HEAD_W = 12;
const HBX = A_E.x - HEAD_L * UX;
const HBY = A_E.y - HEAD_L * UY;
const ARROW_D = [
  `M ${A_S.x} ${A_S.y} L ${A_E.x} ${A_E.y}`,
  `M ${(HBX - HEAD_W * UY).toFixed(1)} ${(HBY + HEAD_W * UX).toFixed(1)}`,
  `L ${A_E.x} ${A_E.y}`,
  `L ${(HBX + HEAD_W * UY).toFixed(1)} ${(HBY - HEAD_W * UX).toFixed(1)}`,
].join(" ");

// Audio cue spec: ting 0.5 f10 · riser ×2 0.5 (f60/150) · pop 0.55 f130.
const CUES: readonly Cue[] = [
  ["ting", 10, 0.5],
  ["riser", 60, 0.5],
  ["riser", 150, 0.5],
  ["pop", 130, 0.55],
];

const Chart: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // pop = scale 0.5→1 popSpring, hiện tại frame `at`
  const pop = (at: number) =>
    0.5 + 0.5 * spring({ frame: Math.max(0, f - at), fps, config: POP_SPRING });

  const grow1 = ramp(f, BAR1.from, BAR1.to); // easeOut mặc định
  const grow2 = ramp(f, BAR2.from, BAR2.to);
  const axis = ramp(f, 36, 60);
  const arrowDraw = ramp(f, 210, 240, EASE_IN_OUT);

  return (
    <>
      {/* Tiêu đề H2 48px/800 CAPS y=130 (0–30) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 130,
          textAlign: "center",
          fontSize: 48,
          fontWeight: 800,
          letterSpacing: "0.04em",
          color: C.navy,
          opacity: ramp(f, 0, 30),
          translate: `0 ${rampV(f, 0, 30, 24, 0)}px`,
        }}
      >
        DỰ PHÓNG TÀI CHÍNH
      </div>

      {/* Kicker 26px muted (fade 24–48) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 204,
          textAlign: "center",
          fontSize: 26,
          fontWeight: 600,
          color: C.muted,
          opacity: ramp(f, 24, 48),
        }}
      >
        MRR theo lộ trình
      </div>

      {/* Cột 1 — GĐ 2, fill indigo, grow 60–120 (scaleY, neo đáy) */}
      <div
        style={{
          position: "absolute",
          left: BAR1.cx - BAR1.w / 2,
          top: AXIS.y - BAR1.h,
          width: BAR1.w,
          height: BAR1.h,
          backgroundColor: C.indigo,
          transform: `scaleY(${grow1})`,
          transformOrigin: "center bottom",
        }}
      />

      {/* Cột 2 — GĐ 3, fill orange, grow 150–210 */}
      <div
        style={{
          position: "absolute",
          left: BAR2.cx - BAR2.w / 2,
          top: AXIS.y - BAR2.h,
          width: BAR2.w,
          height: BAR2.h,
          backgroundColor: C.orange,
          transform: `scaleY(${grow2})`,
          transformOrigin: "center bottom",
        }}
      />

      {/* Trục chân y=830 — scaleX 0→1 (36–60, easeOut), gốc trái */}
      <div
        style={{
          position: "absolute",
          left: AXIS.x0,
          top: AXIS.y - AXIS.h / 2,
          width: AXIS.x1 - AXIS.x0,
          height: AXIS.h,
          borderRadius: AXIS.h / 2,
          backgroundColor: C.border,
          transform: `scaleX(${axis})`,
          transformOrigin: "left center",
        }}
      />

      {/* Nhãn trên cột 1 — pop f126 (+6f sau khi cột xong) */}
      <div
        style={{
          position: "absolute",
          left: BAR1.cx - 300,
          width: 600,
          top: 546,
          textAlign: "center",
          fontSize: 30,
          fontWeight: 800,
          color: C.navy,
          fontVariantNumeric: "tabular-nums",
          opacity: f >= 126 ? 1 : 0,
          scale: pop(126),
        }}
      >
        60–100 triệu ₫/tháng
      </div>

      {/* Nhãn dưới cột 1 — fade cùng lúc cột mọc */}
      <div
        style={{
          position: "absolute",
          left: BAR1.cx - 250,
          width: 500,
          top: 854,
          textAlign: "center",
          fontSize: 22,
          fontWeight: 600,
          color: C.muted,
          opacity: ramp(f, 60, 78),
        }}
      >
        GĐ 2 — 6–10 tòa
      </div>

      {/* Nhãn trên cột 2 — pop f216 */}
      <div
        style={{
          position: "absolute",
          left: BAR2.cx - 300,
          width: 600,
          top: 288,
          textAlign: "center",
          fontSize: 30,
          fontWeight: 800,
          color: C.navy,
          fontVariantNumeric: "tabular-nums",
          opacity: f >= 216 ? 1 : 0,
          scale: pop(216),
        }}
      >
        150–200 triệu ₫/tháng
      </div>

      {/* Nhãn dưới cột 2 */}
      <div
        style={{
          position: "absolute",
          left: BAR2.cx - 250,
          width: 500,
          top: 854,
          textAlign: "center",
          fontSize: 22,
          fontWeight: 600,
          color: C.muted,
          opacity: ramp(f, 150, 168),
        }}
      >
        GĐ 3 — 15–20 tòa
      </div>

      {/* Mũi tên xu hướng — draw 210–240 (pathLength trick), đầu mũi tên
          (chevron) nằm cuối path nên tự vẽ sau thân */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", left: 0, top: 0, opacity: f >= 210 ? 1 : 0 }}
      >
        <path
          d={ARROW_D}
          fill="none"
          stroke={C.navy}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - arrowDraw}
        />
      </svg>

      {/* Chip "ĐIỂM HÒA VỐN — GĐ 2" neo cạnh trái đỉnh cột 1 — pop f130 */}
      <div
        style={{
          position: "absolute",
          right: 1920 - (BAR1.cx - BAR1.w / 2 - 24), // mép phải cách cột 24px
          top: 594,
          padding: "9px 22px",
          borderRadius: 999,
          backgroundColor: C.warningBg,
          border: `1.5px solid ${C.warning}`,
          fontSize: 22,
          fontWeight: 800,
          color: C.warning,
          whiteSpace: "nowrap",
          opacity: f >= 130 ? 1 : 0,
          scale: pop(130),
        }}
      >
        ĐIỂM HÒA VỐN — GĐ 2
      </div>
    </>
  );
};

export const Scene10: React.FC = () => (
  <SceneShell bg={C.bg}>
    <Chart />
    <Sfx cues={CUES} />
  </SceneShell>
);
