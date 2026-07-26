import React from "react";
import { interpolate, interpolateColors, useCurrentFrame } from "remotion";
import {
  IcEyeOff,
  IcHourglass,
  IcMegaphoneOneWay,
  IcPapers,
  IconDisc,
  type IconComponent,
} from "../icons";
import { SceneShell } from "../shell";
import { Sfx } from "../sfx";
import { C, EASE_IN_OUT, EASE_OUT, QUART_OUT, ramp } from "../theme";

/**
 * SCENE 3 — "Vậy… vì đâu nên nỗi?" + 4 vấn đề (spec dòng 176–195).
 * f0 cục bộ · 420f (14s) · nền `surface #ffffff`. Nhịp thẻ NHANH: 4 thẻ hiện
 * cách nhau 60f (2s). Whoosh chuyển cảnh do composition đảm nhiệm.
 */

const CARD_W = 1050;
const CARD_H = 108;
const CARD_GAP = 24;
const CARD_TOP0 = 320;

const CARDS: readonly { text: string; icon: IconComponent; at: number }[] = [
  {
    text: "Thiếu minh bạch trong quản lý thu — chi",
    icon: IcEyeOff,
    at: 165,
  },
  {
    text: "Vận hành chưa tốt — cư dân mất nhiều thời gian cho thủ tục",
    icon: IcHourglass,
    at: 225,
  },
  {
    text: "Cơ chế phản ánh một chiều, ý kiến của người dân chưa được tiếp thu",
    icon: IcMegaphoneOneWay,
    at: 285,
  },
  {
    text: "Thủ tục và dịch vụ rườm rà, thiếu thuận tiện",
    icon: IcPapers,
    at: 345,
  },
];

const Content: React.FC = () => {
  const f = useCurrentFrame();

  // Pha A (f0–150): chữ đỏ vào chiếm chú ý — opacity 0→1 + scale 1.3→1.0
  // (0–25, QUART_OUT); sau đó pulse scale 1↔1.02 chu kỳ 60f (sin).
  const inT = ramp(f, 0, 25, QUART_OUT);
  const entranceScale = interpolate(inT, [0, 1], [1.3, 1]);
  const pulse = 1 + 0.01 * (1 - Math.cos((2 * Math.PI * (f - 25)) / 60));
  const baseScale = f < 25 ? entranceScale : pulse;

  // Pha B (f120–150): thu thành kicker — scale →0.42, tâm bay y 540→130
  // (EASE_IN_OUT). Điểm đậu y=130 làm chuẩn (spec "đậu ở y=130").
  const shrinkT = ramp(f, 120, 150, EASE_IN_OUT);
  const qScale = interpolate(shrinkT, [0, 1], [baseScale, 0.42]);
  const qY = interpolate(shrinkT, [0, 1], [540, 130]);

  // Tiêu đề mục: fade 135–165
  const titleOpacity = ramp(f, 135, 165);

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 0,
          width: 1920,
          top: qY,
          textAlign: "center",
          color: C.red,
          fontSize: 92,
          fontWeight: 800,
          lineHeight: 1.15,
          opacity: inT,
          transform: `translateY(-50%) scale(${qScale})`,
        }}
      >
        Vậy… vì đâu nên nỗi?
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          width: 1920,
          top: 220,
          textAlign: "center",
          color: C.ink,
          fontSize: 40,
          fontWeight: 700,
          lineHeight: 1.3,
          opacity: titleOpacity,
          transform: "translateY(-50%)",
        }}
      >
        4 vấn đề nổi cộm trong khâu quản lý
      </div>

      {CARDS.map((card, i) => {
        // Reveal: x +60→0 + opacity 0→1 (18f, EASE_OUT)
        const t = ramp(f, card.at, card.at + 18, EASE_OUT);
        const tx = interpolate(t, [0, 1], [60, 0]);
        // 24f đầu viền chuyển `orange` rồi trả về `border`
        const borderColor = interpolateColors(
          f,
          [card.at, card.at + 24],
          [C.orange, C.border],
        );
        return (
          <div
            key={card.at}
            style={{
              position: "absolute",
              left: (1920 - CARD_W) / 2,
              top: CARD_TOP0 + i * (CARD_H + CARD_GAP),
              width: CARD_W,
              height: CARD_H,
              backgroundColor: C.surface,
              border: `1.5px solid ${borderColor}`,
              borderRadius: 16,
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              gap: 24,
              paddingLeft: 34,
              paddingRight: 30,
              opacity: t,
              transform: `translateX(${tx}px)`,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: 6,
                backgroundColor: C.indigo,
              }}
            />
            <IconDisc size={64} icon={card.icon} />
            <div
              style={{
                color: C.ink,
                fontSize: 27,
                fontWeight: 600,
                lineHeight: 1.3,
              }}
            >
              {card.text}
            </div>
          </div>
        );
      })}
    </>
  );
};

export const Scene03: React.FC = () => (
  <SceneShell bg={C.surface}>
    <Content />
    <Sfx
      cues={[
        ["stamp", 8, 0.6],
        ["popwhine", 165, 0.5],
        ["popwhine", 225, 0.5],
        ["popwhine", 285, 0.5],
        ["popwhine", 345, 0.5],
      ]}
    />
  </SceneShell>
);
