import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { EASE_IN_OUT, ramp } from "../../theme";

/**
 * Nhịp 4.0 — Logo mở (spec SCENE 4 §4.0, frame spec 0–150; OFFSET cục bộ = 0
 * nên frame local trùng frame spec).
 *
 * Component nội dung thuần: nền `surface` và audio (`ting` f12, `whoosh`
 * f138) do Scene04.tsx đảm nhiệm.
 */
export const Beat40: React.FC = () => {
  const f = useCurrentFrame();

  // Vào: opacity 0→1 + scale 0.9→1.0 (0–36, easeOut); giữ nguyên 36–96.
  const enter = ramp(f, 0, 36);
  // "Hình ảnh dần dần biến mất": opacity →0 + scale →0.85 (96–144, easeInOut).
  const exit = ramp(f, 96, 144, EASE_IN_OUT);

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <Img
        src={staticFile("assets/brand/lamto-logo.png")}
        style={{
          height: 560,
          opacity: enter * (1 - exit),
          scale: String(0.9 + 0.1 * enter - 0.15 * exit),
        }}
      />
    </AbsoluteFill>
  );
};
