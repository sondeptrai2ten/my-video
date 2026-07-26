import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SceneShell } from "../shell";
import { Sfx } from "../sfx";
import { C, EASE_OUT, QUINT_OUT, ramp, rampV } from "../theme";

/**
 * SCENE 12 — Kết (spec dòng 453–462).
 * f0 cục bộ = 3372 tuyệt đối · 168f · nền trắng tinh `#ffffff`.
 * Giữ nguyên khung hình tới hết f168 — KHÔNG fade out (kết video).
 */

// Logo vuông (1024×1024) cao 640px, tâm (960, 470)
const LOGO = 640;
const LOGO_CX = 960;
const LOGO_CY = 470;

const Content: React.FC = () => {
  const f = useCurrentFrame();

  // Logo "từ từ hiện lên": opacity 0→1 (0–45, EASE_OUT) + scale 0.92→1.0
  // (0–60, QUINT_OUT)
  const logoOpacity = ramp(f, 0, 45, EASE_OUT);
  const logoScale = rampV(f, 0, 60, 0.92, 1, QUINT_OUT);

  // Vòng ring `orange` mảnh sau logo: scale 0.6→1.15 + opacity 0.35→0 (20–70)
  const ringScale = rampV(f, 20, 70, 0.6, 1.15, EASE_OUT);
  const ringOpacity = f < 20 ? 0 : rampV(f, 20, 70, 0.35, 0, EASE_OUT);

  // "A project by Fenikong": opacity 0→1 + y 12→0 (84–120)
  const creditT = ramp(f, 84, 120, EASE_OUT);
  const creditDy = interpolate(creditT, [0, 1], [12, 0]);

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: LOGO_CX - LOGO / 2,
          top: LOGO_CY - LOGO / 2,
          width: LOGO,
          height: LOGO,
          borderRadius: "50%",
          border: `2px solid ${C.orange}`,
          opacity: ringOpacity,
          transform: `scale(${ringScale})`,
        }}
      />

      <Img
        src={staticFile("assets/brand/lamto-logo.png")}
        style={{
          position: "absolute",
          left: LOGO_CX - LOGO / 2,
          top: LOGO_CY - LOGO / 2,
          width: LOGO,
          height: LOGO,
          opacity: logoOpacity,
          transform: `scale(${logoScale})`,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 0,
          width: 1920,
          top: 880,
          textAlign: "center",
          color: C.muted,
          fontSize: 30,
          fontWeight: 500,
          opacity: creditT,
          transform: `translateY(-50%) translateY(${creditDy}px)`,
        }}
      >
        A project by Fenikong
      </div>
    </>
  );
};

export const Scene12: React.FC = () => (
  <SceneShell bg={C.surface}>
    <Content />
    <Sfx cues={[["chime", 12, 0.7]]} />
  </SceneShell>
);
