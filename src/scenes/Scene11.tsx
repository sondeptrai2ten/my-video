import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneShell } from "../shell";
import { Sfx } from "../sfx";
import { C, POP_SPRING, ramp } from "../theme";

/**
 * SCENE 11 — Đội ngũ (spec dòng 432–451).
 * f0 cục bộ = 3180 tuyệt đối · 192f · nền `surface`.
 * Whoosh chuyển cảnh (f180) do composition đảm nhiệm.
 */

const CARD_W = 280;
const CARD_H = 330;
const CARD_CY = 600;

const MEMBERS: readonly {
  initials: string;
  name: string;
  role: string;
  cx: number;
  at: number;
}[] = [
  { initials: "TS", name: "Nguyễn Thái Sơn", role: "Programmer", cx: 450, at: 36 },
  { initials: "TH", name: "Nguyễn Văn Thái Hưng", role: "HR Executive", cx: 790, at: 54 },
  { initials: "HS", name: "Nguyễn Hoàng Sơn", role: "Business Development", cx: 1130, at: 72 },
  { initials: "TA", name: "Nguyễn Trường An", role: "Finance Executive", cx: 1470, at: 90 },
];

const Content: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = ramp(f, 0, 24);

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 0,
          width: 1920,
          top: 170,
          textAlign: "center",
          color: C.navy,
          fontSize: 48,
          fontWeight: 800,
          letterSpacing: "0.04em",
          opacity: titleOpacity,
          transform: "translateY(-50%)",
        }}
      >
        ĐỘI NGŨ
      </div>

      {MEMBERS.map((m) => {
        // Reveal: scale 0.7→1 + opacity, POP_SPRING
        const s =
          f < m.at ? 0 : spring({ frame: f - m.at, fps, config: POP_SPRING });
        return (
          <div
            key={m.initials}
            style={{
              position: "absolute",
              left: m.cx - CARD_W / 2,
              top: CARD_CY - CARD_H / 2,
              width: CARD_W,
              height: CARD_H,
              backgroundColor: C.surface,
              border: `1.5px solid ${C.border}`,
              borderRadius: 16,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              paddingTop: 34,
              opacity: Math.min(1, s),
              transform: `scale(${0.7 + 0.3 * s})`,
            }}
          >
            <div
              style={{
                width: 130,
                height: 130,
                borderRadius: "50%",
                backgroundColor: C.surfaceMuted,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: C.indigo,
                fontSize: 44,
                fontWeight: 800,
              }}
            >
              {m.initials}
            </div>
            <div
              style={{
                marginTop: 22,
                padding: "0 18px",
                minHeight: 64,
                display: "flex",
                alignItems: "center",
                color: C.ink,
                fontSize: 24,
                fontWeight: 700,
                lineHeight: 1.3,
                textAlign: "center",
              }}
            >
              {m.name}
            </div>
            <div
              style={{
                marginTop: 8,
                padding: "0 12px",
                color: C.muted,
                fontSize: 19,
                fontWeight: 500,
                textAlign: "center",
              }}
            >
              {m.role}
            </div>
          </div>
        );
      })}
    </>
  );
};

export const Scene11: React.FC = () => (
  <SceneShell bg={C.surface}>
    <Content />
    <Sfx
      cues={[
        ["ting", 8, 0.5],
        ["pop", 36, 0.45],
        ["pop", 54, 0.45],
        ["pop", 72, 0.45],
        ["pop", 90, 0.45],
      ]}
    />
  </SceneShell>
);
