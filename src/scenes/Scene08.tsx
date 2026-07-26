import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SceneShell } from "../shell";
import {
  C,
  CARD_SHADOW,
  EASE_IN_OUT,
  FONT,
  POP_SPRING,
  ramp,
} from "../theme";
import { Sfx, type Cue } from "../sfx";
import { IcClock } from "../icons";

/**
 * SCENE 8 — Lộ trình phát triển (spec f0 = 1380, 780f nội dung).
 * Frame cục bộ bên trong SceneShell (pre-roll 12f) khớp đúng mốc spec.
 */

// 4 bậc thang: tâm platform k
const PX = [330, 750, 1170, 1590] as const;
const PY = [850, 710, 570, 430] as const;
const PLAT_OP = [0.35, 0.55, 0.8, 1] as const;
/** Bậc k vào tại f60/210/360/510. */
const STEP_F = [60, 210, 360, 510] as const;
const PLAT_W = 340;
const PLAT_H = 22;
const CARD_W = 310;
/** Chip "ĐIỂM HÒA VỐN" pop riêng f396 (popSpring + pop.wav). */
const BE_F = 396;

const CLAMP = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

/** [đoạn đầu, đoạn cuối không ngắt dòng giữa chừng] — hiển thị = ghép 2 đoạn. */
type Txt = readonly [pre: string, tail?: string];

type Stage = {
  readonly gd: string;
  readonly name: Txt;
  readonly time: string;
  readonly highlight: Txt;
  readonly sub: Txt;
  readonly breakeven?: boolean;
};

// Nội dung VERBATIM bảng spec SCENE 8 (pre + tail = nguyên văn)
const STAGES: readonly Stage[] = [
  {
    gd: "GĐ 0",
    name: ["Hoàn thiện sản phẩm ", "thực tế"],
    time: "6 tháng",
    highlight: ["Demo chạy ổn định, ", "không phát sinh lỗi"],
    sub: ["Sửa lỗi khi chạy thử · hoàn thiện UX/UI"],
  },
  {
    gd: "GĐ 1",
    name: ["Thí điểm & thu thập ", "dữ liệu"],
    time: "3 tháng",
    highlight: ["Thí điểm 2–3 tòa — ", "dữ liệu thực tế"],
    sub: ["2–3 tòa miễn phí · Sổ minh bạch chạy ", "dữ liệu thật"],
  },
  {
    gd: "GĐ 2",
    name: ["Thương mại hóa ", "sản phẩm"],
    time: "3 tháng",
    highlight: ["6–10 tòa · MRR ", "60–100 triệu"],
    sub: ["Chuyển đổi trả phí · hoàn thiện app theo ý kiến ", "người dùng"],
    breakeven: true,
  },
  {
    gd: "GĐ 3",
    name: ["Mở rộng quy mô"],
    time: "1 năm",
    highlight: ["15–20 tòa · MRR ", "150–200 triệu"],
    sub: ["4 validator · sửa lỗi khi tăng ", "quy mô"],
  },
];

const TailText: React.FC<{ txt: Txt }> = ({ txt: [pre, tail] }) => (
  <>
    {pre}
    {tail ? <span style={{ whiteSpace: "nowrap" }}>{tail}</span> : null}
  </>
);

// Audio cue spec (KHÔNG whoosh — whoosh chuyển cảnh đặt ở cấp composition)
const CUES: readonly Cue[] = [
  ["ting", 10, 0.5],
  ["ting", 96, 0.6],
  ["ting", 246, 0.6],
  ["ting", 396, 0.6],
  ["ting", 546, 0.6],
  ["pop", 396, 0.55],
];

/**
 * Connector cong j nối platform j → j+1: xuất phát trên mặt platform j gần
 * mép phải, vòng qua khe giữa 2 card, mũi tên cam chỉ vào mép trái platform
 * j+1. Draw 24f bắt đầu step_{j+1}+12 (sau khi platform j+1 scaleX xong).
 */
const CONNS = [0, 1, 2].map((j) => {
  const ax = PX[j] + 160;
  const ay = PY[j] - 14;
  const cx = PX[j] + 172;
  const cy = PY[j + 1] + 18;
  const bx = PX[j + 1] - 178;
  const by = PY[j + 1] + 2;
  return {
    d: `M ${ax} ${ay} Q ${cx} ${cy} ${bx} ${by}`,
    bx,
    by,
    ang: (Math.atan2(by - cy, bx - cx) * 180) / Math.PI,
    start: STEP_F[j + 1] + 12,
  };
});

const GD_CHIP: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  padding: "3px 14px",
  borderRadius: 999,
  backgroundColor: C.orange,
  color: "#ffffff",
  fontSize: 20,
  fontWeight: 800,
  lineHeight: 1.2,
};

const TIME_CHIP: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "3px 12px",
  borderRadius: 999,
  backgroundColor: C.surfaceMuted,
  color: C.muted,
  fontSize: 20,
  fontWeight: 600,
  lineHeight: 1.2,
};

const Roadmap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tTitle = ramp(frame, 0, 30);
  // Parallax toàn nhóm x 0→−40 (60–660, linear)
  const parallaxX = interpolate(frame, [60, 660], [0, -40], CLAMP);
  // Chip "ĐIỂM HÒA VỐN" pop tại f396 (popSpring)
  const beScale =
    frame < BE_F
      ? 0
      : spring({ fps, frame: frame - BE_F, config: POP_SPRING });

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {/* Tiêu đề H2 48/800 navy, tâm y=130 (0–30) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 106,
          textAlign: "center",
          fontSize: 48,
          fontWeight: 800,
          letterSpacing: "0.04em",
          lineHeight: 1,
          color: C.navy,
          opacity: tTitle,
          transform: `translateY(${-20 * (1 - tTitle)}px)`,
        }}
      >
        LỘ TRÌNH PHÁT TRIỂN
      </div>

      {/* Nhóm bậc thang (platform + connector + card) — dịch parallax */}
      <AbsoluteFill style={{ transform: `translateX(${parallaxX}px)` }}>
        {/* 4 platform 340×22 indigo */}
        {PX.map((x, k) => (
          <div
            key={x}
            style={{
              position: "absolute",
              left: x - PLAT_W / 2,
              top: PY[k] - PLAT_H / 2,
              width: PLAT_W,
              height: PLAT_H,
              borderRadius: PLAT_H / 2,
              backgroundColor: C.indigo,
              opacity: PLAT_OP[k],
              transform: `scaleX(${ramp(frame, STEP_F[k], STEP_F[k] + 12)})`,
            }}
          />
        ))}

        {/* Connector nét đứt 8-8 + mũi tên cam — reveal bằng mask dashoffset */}
        <svg
          width={1920}
          height={1080}
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <defs>
            {CONNS.map((c, j) => {
              const t = ramp(frame, c.start, c.start + 24, EASE_IN_OUT);
              return (
                <mask
                  key={c.d}
                  id={`s8-conn-${j}`}
                  maskUnits="userSpaceOnUse"
                  x={0}
                  y={0}
                  width={1920}
                  height={1080}
                >
                  <path
                    d={c.d}
                    pathLength={100}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth={16}
                    strokeLinecap="round"
                    strokeDasharray={100}
                    strokeDashoffset={100 * (1 - t)}
                  />
                </mask>
              );
            })}
          </defs>
          {CONNS.map((c, j) => {
            const arrowIn = ramp(frame, c.start + 18, c.start + 24);
            return (
              <g key={c.d}>
                <path
                  d={c.d}
                  fill="none"
                  stroke={C.border}
                  strokeWidth={4}
                  strokeDasharray="8 8"
                  mask={`url(#s8-conn-${j})`}
                />
                <g
                  transform={`translate(${c.bx} ${c.by}) rotate(${c.ang}) scale(${
                    0.5 + 0.5 * arrowIn
                  })`}
                  opacity={arrowIn}
                >
                  <polygon points="0,-8 17,0 0,8" fill={C.orange} />
                </g>
              </g>
            );
          })}
        </svg>

        {/* Card trên mỗi platform — đáy card sát mặt platform */}
        {STAGES.map((st, k) => {
          const s0 = STEP_F[k];
          if (frame < s0 + 18) {
            return null;
          }
          const tc = ramp(frame, s0 + 18, s0 + 36); // 18f easeOut
          // Dòng nổi bật pop 1→1.12→1 tại ĐÚNG step+36 (f96/246/396/546)
          const p = s0 + 36;
          const pop = interpolate(
            frame,
            [p, p + 6, p + 12],
            [1, 1.12, 1],
            CLAMP,
          );
          return (
            <div
              key={st.gd}
              style={{
                position: "absolute",
                left: PX[k] - CARD_W / 2,
                bottom: 1080 - (PY[k] - PLAT_H / 2),
                width: CARD_W,
                boxSizing: "border-box",
                borderRadius: 16,
                backgroundColor: C.surface,
                boxShadow: CARD_SHADOW,
                padding: "16px 16px 14px",
                opacity: tc,
                transform: `translateY(${40 * (1 - tc)}px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={GD_CHIP}>{st.gd}</div>
                <div style={TIME_CHIP}>
                  <IcClock size={17} color={C.muted} sw={2.6} />
                  <span>{st.time}</span>
                </div>
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontSize: 25,
                  fontWeight: 700,
                  color: C.ink,
                  lineHeight: 1.2,
                }}
              >
                <TailText txt={st.name} />
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontSize: 23,
                  fontWeight: 800,
                  color: C.navy,
                  lineHeight: 1.25,
                  transform: `scale(${pop})`,
                  transformOrigin: "center",
                }}
              >
                <TailText txt={st.highlight} />
              </div>
              {st.breakeven ? (
                <div style={{ marginTop: 8 }}>
                  <div
                    style={{
                      display: "inline-flex",
                      padding: "3px 12px",
                      borderRadius: 999,
                      backgroundColor: C.warningBg,
                      color: C.warning,
                      fontSize: 18,
                      fontWeight: 800,
                      lineHeight: 1.2,
                      opacity: frame < BE_F ? 0 : 1,
                      transform: `scale(${beScale})`,
                      transformOrigin: "left center",
                    }}
                  >
                    ĐIỂM HÒA VỐN
                  </div>
                </div>
              ) : null}
              <div
                style={{
                  marginTop: 8,
                  fontSize: 17,
                  fontWeight: 500,
                  color: C.muted,
                  lineHeight: 1.3,
                }}
              >
                <TailText txt={st.sub} />
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Scene08: React.FC = () => (
  <SceneShell bg={C.bg}>
    <Roadmap />
    <Sfx cues={CUES} />
  </SceneShell>
);
