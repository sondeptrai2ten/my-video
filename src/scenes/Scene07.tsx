import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SceneShell } from "../shell";
import {
  C,
  CARD_SHADOW,
  EASE_IN_OUT,
  EASE_OUT,
  FONT,
  SAFE,
  ramp,
} from "../theme";
import { Sfx, type Cue } from "../sfx";
import {
  IcBot,
  IcDocStamp,
  IcLedgerShield,
  IcMoneyCheck,
  IcPhoneAlert,
  IcWrench,
  IconDisc,
  type IconComponent,
} from "../icons";

/**
 * SCENE 7 — Cơ chế hoạt động & workflow (spec f0 = 720, 660f nội dung).
 * Frame cục bộ bên trong SceneShell (pre-roll 12f) khớp đúng mốc spec.
 */

const LINE_Y = 640;
const LINE_X0 = 160;
const LINE_X1 = 1760;
const NODE_X = [250, 540, 830, 1120, 1410, 1700] as const;
/** Mốc kích hoạt node k (ting 0.65 trùng mốc). */
const ACT = [150, 222, 294, 366, 438, 510] as const;
const CARD_W = 260;
/** Đáy card cách tâm đường 48px (y=592) → CSS bottom = 1080 − 592. */
const CARD_BOTTOM = 488;

const CLAMP = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

type Stage = {
  readonly name: string;
  readonly desc: string;
  /** Đoạn cuối không xuống dòng giữa chừng (desc hiển thị = desc + descTail). */
  readonly descTail?: string;
  readonly icon: IconComponent;
};

// Nội dung 6 giai đoạn — VERBATIM spec (bảng SCENE 7)
const STAGES: readonly Stage[] = [
  {
    name: "Báo cáo",
    desc: "Cư dân gửi phản ánh ",
    descTail: "kèm ảnh",
    icon: IcPhoneAlert,
  },
  { name: "Phân loại", desc: "AI gợi ý — người duyệt", icon: IcBot },
  { name: "Công việc", desc: "Cập nhật ảnh trước/sau", icon: IcWrench },
  {
    name: "Công bố đề xuất",
    desc: "Khoản chi công khai, ",
    descTail: "bất biến",
    icon: IcDocStamp,
  },
  { name: "Thanh toán", desc: "Chứng từ chuyển khoản", icon: IcMoneyCheck },
  {
    name: "Công bố",
    desc: "Sổ Minh Bạch — ",
    descTail: "neo blockchain",
    icon: IcLedgerShield,
  },
];

// Audio cue spec (KHÔNG whoosh — whoosh chuyển cảnh đặt ở cấp composition)
const CUES: readonly Cue[] = [
  ["ting", 10, 0.5],
  ["ting", 150, 0.65],
  ["ting", 222, 0.65],
  ["ting", 294, 0.65],
  ["ting", 366, 0.65],
  ["ting", 438, 0.65],
  ["ting", 510, 0.65],
];

/** Vòng ring nở quanh node (đặt trong wrapper 44×44, nở từ tâm). */
const ringStyle = (
  scale: number,
  opacity: number,
  borderWidth: number,
): React.CSSProperties => ({
  position: "absolute",
  inset: 0,
  borderRadius: "50%",
  border: `${borderWidth}px solid ${C.orange}`,
  transform: `scale(${scale})`,
  opacity,
});

const Workflow: React.FC = () => {
  const frame = useCurrentFrame();

  // Tiêu đề (0–30) + kicker (24–48)
  const tTitle = ramp(frame, 0, 30);
  const tKicker = ramp(frame, 24, 48);

  // Đường thẳng y=640 draw scaleX 0→1 (60–96, easeInOut, gốc trái)
  const lineT = ramp(frame, 60, 96, EASE_IN_OUT);
  const edgeX = LINE_X0 + (LINE_X1 - LINE_X0) * lineT;

  // Tia sáng: f120 tại x=160 → f522 tại x=1700, TUYẾN TÍNH theo x
  const beamX = interpolate(frame, [120, 522], [160, 1700], CLAMP);
  const beamOpacity = interpolate(
    frame,
    [120, 124, 522, 526],
    [0, 1, 1, 0],
    CLAMP,
  );
  const tailW = Math.max(0, Math.min(120, beamX - LINE_X0));

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {/* Tiêu đề H2 48/800 navy, tâm y=130 */}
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
        CƠ CHẾ HOẠT ĐỘNG
      </div>
      {/* Kicker 26px muted */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 178,
          textAlign: "center",
          fontSize: 26,
          fontWeight: 600,
          lineHeight: 1.25,
          color: C.muted,
          opacity: tKicker,
          transform: `translateY(${-12 * (1 - tKicker)}px)`,
        }}
      >
        Chuỗi trách nhiệm
      </div>

      {/* Đường trục ngang */}
      <div
        style={{
          position: "absolute",
          left: LINE_X0,
          top: LINE_Y - 3,
          width: LINE_X1 - LINE_X0,
          height: 6,
          borderRadius: 3,
          backgroundColor: C.border,
          transform: `scaleX(${lineT})`,
          transformOrigin: "left center",
        }}
      />

      {/* 6 node Ø44 trên đường */}
      {NODE_X.map((x, k) => {
        const a = ACT[k];
        const active = frame >= a;
        // Node hiện dần khi mép draw của đường chạm tới ([GIẢ ĐỊNH] spec
        // không ghi entrance riêng cho node)
        const reveal = interpolate(edgeX, [x - 46, x + 8], [0, 1], CLAMP);
        // Pulse kích hoạt 1→1.35→1 (12f)
        const actPulse = interpolate(
          frame,
          [a, a + 6, a + 12],
          [1, 1.35, 1],
          CLAMP,
        );
        // Pulse lan cuối scene (560–600): node k trễ +6f, 10f/pulse
        // → node cuối 590–600, trọn cửa sổ spec
        const w = 560 + 6 * k;
        const wavePulse = interpolate(
          frame,
          [w, w + 5, w + 10],
          [1, 1.25, 1],
          CLAMP,
        );
        const scale = reveal * actPulse * wavePulse;
        return (
          <div
            key={x}
            style={{
              position: "absolute",
              left: x - 22,
              top: LINE_Y - 22,
              width: 44,
              height: 44,
            }}
          >
            {/* Ring nở khi kích hoạt: scale 1→2.2, opacity 0.5→0 (18f) */}
            {frame >= a && frame < a + 18 && (
              <div
                style={ringStyle(
                  interpolate(frame, [a, a + 18], [1, 2.2], {
                    ...CLAMP,
                    easing: EASE_OUT,
                  }),
                  interpolate(frame, [a, a + 18], [0.5, 0], CLAMP),
                  4,
                )}
              />
            )}
            {/* Burst ring cam tại node 6 (522–546) */}
            {k === 5 && frame >= 522 && frame < 546 && (
              <div
                style={ringStyle(
                  interpolate(frame, [522, 546], [1, 3.1], {
                    ...CLAMP,
                    easing: EASE_OUT,
                  }),
                  interpolate(frame, [522, 546], [0.6, 0], CLAMP),
                  5,
                )}
              />
            )}
            {k === 5 && frame >= 530 && frame < 546 && (
              <div
                style={ringStyle(
                  interpolate(frame, [530, 546], [1, 2.3], {
                    ...CLAMP,
                    easing: EASE_OUT,
                  }),
                  interpolate(frame, [530, 546], [0.5, 0], CLAMP),
                  3,
                )}
              />
            )}
            {/* Hình tròn node */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                backgroundColor: active ? C.orange : C.surface,
                border: `5px solid ${active ? C.orange : C.nodeIdle}`,
                transform: `scale(${scale})`,
              }}
            />
          </div>
        );
      })}

      {/* Tia sáng: vệt đuôi 120px + chấm glow Ø26 (biến mất sau f522) */}
      {frame >= 120 && frame <= 528 && (
        <>
          <div
            style={{
              position: "absolute",
              left: beamX - tailW,
              top: LINE_Y - 4,
              width: tailW,
              height: 8,
              borderRadius: 999,
              background:
                "linear-gradient(90deg, rgba(255,124,0,0) 0%, rgba(255,124,0,0.85) 100%)",
              opacity: beamOpacity,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: beamX - 13,
              top: LINE_Y - 13,
              width: 26,
              height: 26,
              borderRadius: "50%",
              backgroundColor: C.orange,
              boxShadow:
                "0 0 24px 10px rgba(255,124,0,0.5), 0 0 64px 28px rgba(255,124,0,0.22)",
              opacity: beamOpacity,
            }}
          />
        </>
      )}

      {/* Card giai đoạn — hiện ngay phía trên node khi kích hoạt */}
      {STAGES.map((st, k) => {
        const a = ACT[k];
        if (frame < a) {
          return null;
        }
        const t = ramp(frame, a, a + 15); // 15f easeOut
        // Kẹp trong lề an toàn 96px (card 6 lệch trái 6px)
        const left = Math.min(
          Math.max(NODE_X[k] - CARD_W / 2, SAFE),
          1920 - SAFE - CARD_W,
        );
        return (
          <div
            key={st.name}
            style={{
              position: "absolute",
              left,
              bottom: CARD_BOTTOM,
              width: CARD_W,
              boxSizing: "border-box",
              borderRadius: 16,
              backgroundColor: C.surface,
              boxShadow: CARD_SHADOW,
              padding: "16px 18px",
              opacity: t,
              transform: `translateY(${30 * (1 - t)}px) scale(${0.9 + 0.1 * t})`,
              transformOrigin: "50% 100%",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <IconDisc size={44} icon={st.icon} iconRatio={0.6} sw={2.2} />
              {/* Chip số thứ tự nền cam chữ trắng */}
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  backgroundColor: C.orange,
                  color: "#ffffff",
                  fontSize: 17,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {k + 1}
              </div>
            </div>
            <div
              style={{
                marginTop: 10,
                fontSize: 24,
                fontWeight: 700,
                color: C.ink,
                lineHeight: 1.2,
              }}
            >
              {st.name}
            </div>
            <div
              style={{
                marginTop: 4,
                fontSize: 18,
                fontWeight: 500,
                color: C.muted,
                lineHeight: 1.35,
              }}
            >
              {st.desc}
              {st.descTail ? (
                <span style={{ whiteSpace: "nowrap" }}>{st.descTail}</span>
              ) : null}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const Scene07: React.FC = () => (
  <SceneShell bg={C.surface}>
    <Workflow />
    <Sfx cues={CUES} />
  </SceneShell>
);
