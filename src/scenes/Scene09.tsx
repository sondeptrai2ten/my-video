import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneShell } from "../shell";
import { Sfx, type Cue } from "../sfx";
import {
  IcChatGroup,
  IcElevatorScreen,
  IcTrophyGrad,
  IconDisc,
  type IconComponent,
} from "../icons";
import { C, CARD_SHADOW, POP_SPRING, ramp, rampV } from "../theme";

/**
 * SCENE 9 — 3 kênh marketing (spec f0 = 2160 tuyệt đối | 600f | 72s–92s).
 * Spec: spec/animation-spec.md — SCENE 9. Nền `surface`. SceneShell cộng
 * pre-roll 12f → useCurrentFrame() trong children = frame cục bộ khớp spec.
 * Whoosh chuyển cảnh @f588 do composition Phan2 phát — scene KHÔNG thêm.
 */

type SubSeg = { t: string; b?: true };

type Panel = {
  at: number; // frame card vào (spec f60/210/360)
  cx: number; // tâm x card
  icon: IconComponent;
  kicker: string;
  headline: string;
  sub: readonly SubSeg[]; // đoạn b:true → in đậm màu indigo
  badge: string;
  badgeBg: string;
  badgeColor: string;
};

const PANELS: readonly Panel[] = [
  {
    at: 60,
    cx: 400,
    icon: IcTrophyGrad,
    kicker: "Chiến lược 1",
    headline: "Cuộc thi khởi nghiệp, kênh trường đại học & báo giáo dục",
    sub: [
      { t: "Gần như không tốn tiền media — đổi lại " },
      { t: "uy tín, PR báo chí, tiếp cận nhà đầu tư", b: true },
    ],
    badge: "MIỄN PHÍ",
    badgeBg: C.successBg,
    badgeColor: C.success,
  },
  {
    at: 210,
    cx: 960,
    icon: IcElevatorScreen,
    kicker: "Chiến lược 2",
    headline: "Màn hình quảng cáo hành lang & thang máy chung cư",
    sub: [
      { t: "Kênh " },
      { t: "đưa thông điệp thẳng tới cư dân", b: true },
      { t: " tại các tòa mục tiêu" },
    ],
    badge: "TRẢ PHÍ",
    badgeBg: C.warningBg,
    badgeColor: C.warning,
  },
  {
    at: 360,
    cx: 1520,
    icon: IcChatGroup,
    kicker: "Chiến lược 3",
    headline: "Hội nhóm cư dân trên Facebook & Zalo",
    sub: [
      { t: "Vừa là kênh " },
      { t: "tìm khách", b: true },
      { t: " — đúng chiến lược GTM trong Lộ trình, vừa " },
      { t: "lan tỏa miễn phí", b: true },
    ],
    badge: "MIỄN PHÍ",
    badgeBg: C.successBg,
    badgeColor: C.success,
  },
];

// Card 480×560, tâm y=610 → top 330 (đáy 890, trong lề an toàn 96px).
const CARD_W = 480;
const CARD_H = 560;
const CARD_TOP = 330;

// Audio cue spec: ting 0.5 f10 · pop ×3 0.55 (f114/264/414). Whoosh ở Phan2.
const CUES: readonly Cue[] = [
  ["ting", 10, 0.5],
  ["pop", 114, 0.55],
  ["pop", 264, 0.55],
  ["pop", 414, 0.55],
];

/** Tiêu đề H2 48px/800 CAPS, y=130, fade + y 24→0 (0–30, easeOut). */
const Title: React.FC = () => {
  const f = useCurrentFrame();
  return (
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
      3 KÊNH MARKETING
    </div>
  );
};

/**
 * Panel: card y +60→0 + opacity (15f easeOut) → headline fade (+12f)
 * → sub fade (+24f) → badge pop scale 0.5→1 popSpring tại at+54.
 */
const MarketingPanel: React.FC<{ p: Panel }> = ({ p }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = ramp(f, p.at, p.at + 15);
  const popAt = p.at + 54; // f114/264/414
  const badgeScale =
    0.5 +
    0.5 * spring({ frame: Math.max(0, f - popAt), fps, config: POP_SPRING });

  return (
    <div
      style={{
        position: "absolute",
        left: p.cx - CARD_W / 2,
        top: CARD_TOP,
        width: CARD_W,
        height: CARD_H,
        boxSizing: "border-box",
        backgroundColor: C.surface,
        borderRadius: 16,
        border: `1.5px solid ${C.border}`,
        boxShadow: CARD_SHADOW,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "44px 36px 40px",
        opacity: enter,
        translate: `0 ${(1 - enter) * 60}px`,
      }}
    >
      {/* Icon đĩa tròn 96px: icon 52.8px (ratio 0.55) → sw 1.4 ≈ nét 3px */}
      <IconDisc size={96} icon={p.icon} sw={1.4} />

      {/* Kicker 20px/700 muted — vào cùng card */}
      <div
        style={{ marginTop: 20, fontSize: 20, fontWeight: 700, color: C.muted }}
      >
        {p.kicker}
      </div>

      {/* Headline 27px/700 ink, 2–3 dòng căn giữa */}
      <div
        style={{
          marginTop: 12,
          fontSize: 27,
          fontWeight: 700,
          lineHeight: 1.35,
          color: C.ink,
          textAlign: "center",
          opacity: ramp(f, p.at + 12, p.at + 27),
        }}
      >
        {p.headline}
      </div>

      {/* Sub 21px/500 muted — từ khóa đậm đổi màu indigo */}
      <div
        style={{
          marginTop: 14,
          fontSize: 21,
          fontWeight: 500,
          lineHeight: 1.5,
          color: C.muted,
          textAlign: "center",
          opacity: ramp(f, p.at + 24, p.at + 39),
        }}
      >
        {p.sub.map((s, i) =>
          s.b ? (
            <span key={i} style={{ fontWeight: 700, color: C.indigo }}>
              {s.t}
            </span>
          ) : (
            <span key={i}>{s.t}</span>
          ),
        )}
      </div>

      {/* Badge pill 30px/800 dưới cùng — pop scale 0.5→1 popSpring */}
      <div
        style={{
          marginTop: "auto",
          padding: "12px 34px",
          borderRadius: 999,
          fontSize: 30,
          fontWeight: 800,
          backgroundColor: p.badgeBg,
          color: p.badgeColor,
          opacity: f >= popAt ? 1 : 0,
          scale: badgeScale,
        }}
      >
        {p.badge}
      </div>
    </div>
  );
};

export const Scene09: React.FC = () => (
  <SceneShell bg={C.surface}>
    <Title />
    {PANELS.map((p) => (
      <MarketingPanel key={p.at} p={p} />
    ))}
    <Sfx cues={CUES} />
  </SceneShell>
);
