import React from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SceneShell } from "../shell";
import { Sfx, type Cue } from "../sfx";
import {
  C,
  EASE_IN_OUT,
  POP_SPRING,
  SAFE,
  ramp,
  rampV,
  type EasingFn,
} from "../theme";

/**
 * SCENE 2 — Bar chart tranh chấp + gia đình bối rối
 * (local f0–300, tuyệt đối 420–720 trong `Phan1`).
 *
 * Pha A (0–150): tiêu đề + trục ngang + 4 cột 2022–2025 + MŨI TÊN THẲNG đi
 * lên NẰM TRÊN các cột (không dính cột) + ghi chú "minh họa" góc phải dưới.
 * Pha B (150–300, 5s): chart lùi mờ làm nền, GIA ĐÌNH 4 người BÁN THÂN (từ
 * bụng trở lên) hiện ở GÓC DƯỚI BÊN TRÁI, "bối rối" (lắc đầu, nhấc tay), 4
 * dấu chấm than đỏ pop + đung đưa. Bé gái để TÓC ĐUÔI NGỰA.
 *
 * Whoosh chuyển cảnh đặt ở cấp composition (Phan1) — không đặt ở đây.
 */

const LINEAR: EasingFn = (t) => t;
const TAU = Math.PI * 2;

// popwhine = "sự vật xuất hiện" (cột + dấu chấm than); whoosh ở Phan1.
const CUES: readonly Cue[] = [
  ["popwhine", 20, 0.5],
  ["popwhine", 50, 0.5],
  ["popwhine", 80, 0.5],
  ["popwhine", 110, 0.5],
  ["popwhine", 190, 0.55],
  ["popwhine", 205, 0.55],
  ["popwhine", 220, 0.55],
  ["popwhine", 235, 0.55],
];

// ─────────────────────────── Pha A: bar chart ───────────────────────────
// 4 cột width 120, gap 100 → khối 780 căn trong trục 560–1360 (cột 1 x=570)
const BARS = [
  { x: 570, h: 180, color: C.indigo, at: 20, year: "2022" },
  { x: 790, h: 280, color: C.indigo, at: 50, year: "2023" },
  { x: 1010, h: 400, color: C.indigo, at: 80, year: "2024" },
  { x: 1230, h: 540, color: C.orange, at: 110, year: "2025" },
] as const;

// Mũi tên xu hướng: ĐƯỜNG THẲNG đi lên, nằm CAO TRÊN đỉnh các cột (không
// chạm cột). Đỉnh cột ở (630,680)(850,580)(1070,460)(1290,320) — đường này
// luôn phía trên. Subpath cuối = đầu mũi tên (vẽ sau cùng nhờ dash liên tục).
const ARROW_D =
  "M610 640 L1340 235 " + "M1321.6 263.6 L1340 235 L1306 235.6";

// ─────────────────────────── Pha B: gia đình ────────────────────────────
type Variant = "bo" | "me" | "anh" | "em";
type Pt = { readonly x: number; readonly y: number };

// Nhóm bán thân ở GÓC DƯỚI TRÁI: đặt trong SVG 1920×1080, gốc nhóm = mặt đất
// (chân) nằm DƯỚI mép màn → chỉ thấy từ bụng trở lên. GX/GY/S căn vị trí.
const GROUP_X = 470;
const GROUP_Y = 1195; // chân dưới mép 1080 → cắt bán thân (bụng trở lên)
const GROUP_S = 1.35;

const PERSONS = [
  { variant: "bo", h: 300, cx: -202 },
  { variant: "me", h: 280, cx: -20 },
  { variant: "anh", h: 210, cx: 140 },
  { variant: "em", h: 190, cx: 266 },
] as const;

// 3 "bàn tay" chung (circle) giữa 2 người kề nhau — toạ độ nhóm
const HANDS: readonly Pt[] = [
  { x: -122, y: -120 },
  { x: 70, y: -110 },
  { x: 204, y: -92 },
];

// Dấu chấm than: anchor đáy đặt trên đỉnh đầu (bố: trên đỉnh mũ)
const MARKS = [
  { x: -202, y: -402, at: 190 },
  { x: -20, y: -300, at: 205 },
  { x: 140, y: -230, at: 220 },
  { x: 266, y: -210, at: 235 },
] as const;

/**
 * Người flat-vector đơn sắc `indigo`: đầu tròn tách rời thân, thân capsule
 * (mẹ: váy hình thang xòe), tay/chân line round-cap. Bé gái (em): TÓC ĐUÔI
 * NGỰA (búi + đuôi cong buông sau đầu) thay cho 2 bím. Không vẽ mặt.
 */
const Person: React.FC<{
  variant: Variant;
  height: number;
  leftHand?: Pt;
  rightHand?: Pt;
  headTilt: number;
  lift: number;
}> = ({ variant, height: h, leftHand, rightHand, headTilt, lift }) => {
  const headR = 0.11 * h;
  const headCy = -h + headR;
  const headBot = -h + 2 * headR;
  const torsoTop = headBot + 0.035 * h;
  const torsoBot = -0.3 * h;
  const torsoW = 0.29 * h;
  const me = variant === "me";
  const legTh = (me ? 0.08 : 0.085) * h;
  const legX = (me ? 0.06 : 0.065) * h;
  const legTop = me ? -56 : torsoBot - 8;
  const armTh = 0.07 * h;
  const shoulderX = me ? 43 : torsoW / 2 - 2;
  const shoulderY = me ? torsoTop + 15 : torsoTop + 0.055 * h;

  const arm = (side: -1 | 1, hand?: Pt) => {
    const sx = side * shoulderX;
    if (hand) {
      return (
        <line
          x1={sx}
          y1={shoulderY}
          x2={hand.x}
          y2={hand.y}
          stroke={C.indigo}
          strokeWidth={armTh}
          strokeLinecap="round"
        />
      );
    }
    return (
      <g transform={`rotate(${-side * lift} ${sx} ${shoulderY})`}>
        <line
          x1={sx}
          y1={shoulderY}
          x2={side * (shoulderX + 0.045 * h)}
          y2={shoulderY + 0.31 * h}
          stroke={C.indigo}
          strokeWidth={armTh}
          strokeLinecap="round"
        />
      </g>
    );
  };

  return (
    <g fill={C.indigo}>
      {/* chân */}
      <line
        x1={-legX}
        y1={legTop}
        x2={-legX}
        y2={-legTh / 2}
        stroke={C.indigo}
        strokeWidth={legTh}
        strokeLinecap="round"
      />
      <line
        x1={legX}
        y1={legTop}
        x2={legX}
        y2={-legTh / 2}
        stroke={C.indigo}
        strokeWidth={legTh}
        strokeLinecap="round"
      />
      {/* thân */}
      {me ? (
        <path
          d={`M-39 ${torsoTop + 6} L39 ${torsoTop + 6} L69 -68 L-69 -68 Z`}
          stroke={C.indigo}
          strokeWidth={12}
          strokeLinejoin="round"
        />
      ) : (
        <rect
          x={-torsoW / 2}
          y={torsoTop}
          width={torsoW}
          height={torsoBot - torsoTop}
          rx={torsoW / 2}
        />
      )}
      {/* tay */}
      {arm(-1, leftHand)}
      {arm(1, rightHand)}
      {/* đầu + phụ kiện gắn đầu — nghiêng quanh cổ */}
      <g transform={`rotate(${headTilt} 0 ${headBot})`}>
        {variant === "em" && (
          <>
            {/* TÓC ĐUÔI NGỰA: búi cột trên đỉnh + đuôi cong buông sau (phải) */}
            <path
              d={`M${0.3 * headR} ${headCy - 0.5 * headR}
                  Q${1.9 * headR} ${headCy + 0.2 * headR} ${1.35 * headR} ${headCy + 1.9 * headR}
                  Q${0.9 * headR} ${headCy + 0.9 * headR} ${-0.15 * headR} ${headCy - 0.2 * headR} Z`}
              fill={C.indigo}
            />
            <circle cx={0.15 * headR} cy={headCy - 0.85 * headR} r={0.32 * headR} />
          </>
        )}
        <circle cx={0} cy={headCy} r={headR} />
        {variant === "bo" && (
          <>
            {/* mũ cao */}
            <ellipse cx={0} cy={-h - 2} rx={60} ry={11} />
            <rect x={-35} y={-h - 82} width={70} height={80} rx={6} />
          </>
        )}
      </g>
    </g>
  );
};

/**
 * Dấu chấm than đỏ (thân capsule + chấm tròn), anchor (0,0) = ĐÁY: pop scale
 * 0→1 `popSpring` rồi đung đưa rotate 12°·sin quanh đáy tới hết scene.
 */
const Mark: React.FC<{ x: number; y: number; at: number; phase: number }> = ({
  x,
  y,
  at,
  phase,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f - at;
  if (t < 0) {
    return null;
  }
  const pop = spring({ frame: t, fps, config: POP_SPRING });
  const swing = 12 * Math.sin((TAU * t) / 36 + phase);
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${swing}) scale(${pop})`}
      fill={C.red}
    >
      <rect x={-10} y={-90} width={20} height={62} rx={10} />
      <circle cx={0} cy={-9} r={9} />
    </g>
  );
};

const Content: React.FC = () => {
  const f = useCurrentFrame();

  // Pha B — chart lùi mờ làm nền (150–190)
  const camScale = rampV(f, 150, 190, 1, 1.08, EASE_IN_OUT);
  const camY = rampV(f, 150, 190, 0, 20, EASE_IN_OUT);
  const chartOpacity = rampV(f, 150, 190, 1, 0.32, EASE_IN_OUT);
  const bodyGrow = rampV(f, 150, 300, 1, 1.1, LINEAR);

  // Gia đình HIỆN ở góc dưới trái: trượt lên + hiện dần (150–185), rồi giữ.
  const appear = ramp(f, 150, 185, EASE_IN_OUT);
  const enterY = (1 - appear) * 90;

  // "Bối rối": đầu lắc ±8° (190–250), 2 tay ngoài nhấc 10° (190–215)
  const tiltAmp =
    8 * ramp(f, 190, 208, EASE_IN_OUT) * (1 - ramp(f, 250, 270, EASE_IN_OUT));
  const headTilt = tiltAmp * Math.sin((TAU * (f - 190)) / 30);
  const lift = 10 * ramp(f, 190, 215, EASE_IN_OUT);

  // Mũi tên draw 110–150
  const draw = ramp(f, 110, 150);

  return (
    <AbsoluteFill>
      {/* ══ Group chart (Pha A) — đẩy tới rồi mờ 0.32 làm nền ══ */}
      <AbsoluteFill
        style={{
          opacity: chartOpacity,
          translate: `0 ${camY}px`,
          scale: String(camScale),
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 140,
            left: SAFE,
            right: SAFE,
            textAlign: "center",
            fontSize: 48,
            fontWeight: 800,
            color: C.ink,
            letterSpacing: "0.04em",
            lineHeight: 1.15,
            opacity: ramp(f, 0, 30),
            translate: `0 ${rampV(f, 0, 30, -20, 0)}px`,
          }}
        >
          SỐ VỤ TRANH CHẤP CHUNG CƯ
        </div>
        <div
          style={{
            position: "absolute",
            top: 200,
            left: SAFE,
            right: SAFE,
            textAlign: "center",
            fontSize: 26,
            fontWeight: 500,
            color: C.muted,
            lineHeight: 1.3,
            opacity: ramp(f, 30, 60),
          }}
        >
          Phí quản lý · Quỹ bảo trì · Thu chi — 2022–2025
        </div>
        {/* trục ngang y=858, x 560→1360 */}
        <div
          style={{
            position: "absolute",
            left: 560,
            top: 858,
            width: 800,
            height: 4,
            backgroundColor: C.border,
            scale: `${ramp(f, 0, 20)} 1`,
            transformOrigin: "left center",
          }}
        />
        {/* 4 cột + nhãn năm */}
        {BARS.map((b) => (
          <React.Fragment key={b.year}>
            <div
              style={{
                position: "absolute",
                left: b.x,
                bottom: 220,
                width: 120,
                height: b.h * ramp(f, b.at, b.at + 40),
                borderRadius: "8px 8px 0 0",
                backgroundColor: b.color,
                scale: `1 ${bodyGrow}`,
                transformOrigin: "center bottom",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: b.x,
                top: 876,
                width: 120,
                textAlign: "center",
                fontSize: 26,
                fontWeight: 700,
                color: C.muted,
                opacity: ramp(f, b.at, b.at + 20),
              }}
            >
              {b.year}
            </div>
          </React.Fragment>
        ))}
        {/* mũi tên xu hướng — ĐƯỜNG THẲNG đi lên, nằm trên các cột */}
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <path
            d={ARROW_D}
            fill="none"
            stroke={C.red}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={100 - 100 * draw}
            opacity={draw > 0 ? 1 : 0}
          />
        </svg>
        {/* Ghi chú góc dưới phải — chỉ mang tính minh họa */}
        <div
          style={{
            position: "absolute",
            right: 90,
            bottom: 60,
            fontSize: 22,
            fontStyle: "italic",
            fontWeight: 500,
            color: C.muted,
            opacity: ramp(f, 60, 90),
          }}
        >
          * Hình ảnh chỉ mang tính chất minh họa
        </div>
      </AbsoluteFill>

      {/* ══ Pha B: gia đình bán thân góc dưới trái + 4 dấu chấm than ══ */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, opacity: appear }}
      >
        <g
          transform={`translate(${GROUP_X} ${GROUP_Y + enterY}) scale(${GROUP_S})`}
        >
          {PERSONS.map((p, i) => {
            // Idle bob nhẹ (không còn "đi bộ")
            const phase = (TAU * f) / 40 + i * 0.4;
            const bobY = 3 * Math.sin(phase);
            const lh =
              i > 0
                ? { x: HANDS[i - 1].x - p.cx, y: HANDS[i - 1].y }
                : undefined;
            const rh =
              i < 3 ? { x: HANDS[i].x - p.cx, y: HANDS[i].y } : undefined;
            return (
              <g key={p.variant} transform={`translate(${p.cx} ${bobY})`}>
                <Person
                  variant={p.variant}
                  height={p.h}
                  leftHand={lh}
                  rightHand={rh}
                  headTilt={headTilt}
                  lift={lift}
                />
              </g>
            );
          })}
          {/* 3 "bàn tay" chung */}
          {HANDS.map((hd) => (
            <circle key={hd.x} cx={hd.x} cy={hd.y} r={7} fill={C.indigo} />
          ))}
          {/* 4 dấu chấm than */}
          {MARKS.map((m, i) => (
            <Mark key={m.at} x={m.x} y={m.y} at={m.at} phase={i * 0.5} />
          ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const Scene02: React.FC = () => (
  <SceneShell bg={C.bg}>
    <Content />
    <Sfx cues={CUES} />
  </SceneShell>
);
