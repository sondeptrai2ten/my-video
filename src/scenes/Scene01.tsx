import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SceneShell } from "../shell";
import { Sfx, type Cue } from "../sfx";
import {
  C,
  CARD_SHADOW_DARK,
  EASE_OUT,
  QUART_OUT,
  ramp,
  rampV,
  SOFT_SPRING,
  TITLE_FONT,
} from "../theme";

/**
 * SCENE 1 — Montage phóng sự tranh chấp (frames 0–420 | 0s–14s).
 * Nhịp NHANH & MẠNH: 12 ảnh đập vào trong ~4s, ảnh chốt ở f150 (5s), rồi 2
 * dòng chữ. Scene đầu Phan1 → preroll={false}, useCurrentFrame() = frame cục
 * bộ (f0 = 0). Whoosh chuyển cảnh cuối do composition Phan1 đảm nhiệm.
 */

// Độ nét: KHÔNG phóng ảnh quá 1.5× kích thước gốc (ảnh nguồn nhỏ → mờ).
// h = min(target, nativeH × 1.5). target lớn 776 / nhỏ 560 như cũ.
const H_BIG = 776;
const H_SMALL = 560;
const MAX_UP = 1.5;
const capH = (target: number, nativeH: number): number =>
  Math.round(Math.min(target, nativeH * MAX_UP));

// Trình tự 12 card — nhịp NHANH DẦN (khoảng cách thu 16→6f), kết ~f121.
// nativeH = chiều cao ảnh gốc (px) để chặn phóng ảnh gây mờ.
const CARDS = [
  { file: "scene01_1.jpg", at: 0, h: capH(H_BIG, 559) },
  { file: "scene01_2.jpg", at: 16, h: capH(H_BIG, 388) },
  { file: "scene01_3.jpg", at: 31, h: capH(H_SMALL, 168) },
  { file: "scene01_4.jpg", at: 45, h: capH(H_SMALL, 223) },
  { file: "scene01_5.jpg", at: 58, h: capH(H_BIG, 451) },
  { file: "scene01_6.jpg", at: 70, h: capH(H_BIG, 932) },
  { file: "scene01_7.jpg", at: 81, h: capH(H_BIG, 355) },
  { file: "scene01_8.jpg", at: 91, h: capH(H_BIG, 387) },
  { file: "scene01_9.jpg", at: 100, h: capH(H_SMALL, 177) },
  { file: "scene01_10.jpg", at: 108, h: capH(H_SMALL, 288) },
  { file: "scene01_11.jpg", at: 115, h: capH(H_BIG, 365) },
  { file: "scene01_13.jpg", at: 121, h: capH(H_SMALL, 300) },
] as const;

// Ảnh chốt scene01_12 (full-bleed) vào f150 = 5s; zoom rất nhẹ tới hết scene.
const FINAL_AT = 150;
const SCENE_END = 420;

// Audio cue: stamp ×12 @0.5 đúng frame vào từng card (cú đập ảnh phóng sự) +
// stamp @0.65 f150 (ảnh chốt). whoosh chuyển cảnh do Phan1 phát.
const CUES: readonly Cue[] = [
  ...CARDS.map((c): Cue => ["stamp", c.at, 0.5]),
  ["stamp", FINAL_AT, 0.65],
];

/**
 * Card ảnh: KHÔNG viền trắng (để không tạo vệt/gạch trắng khi các ảnh chồng
 * nhau), radius 8, bóng đậm, nghiêng cố định. Vào: scale 1.1→1.0 (7f,
 * Easing.out(quart)) + opacity 0→1 (4f). Frame local (mount qua <Sequence>).
 */
const PolaroidCard: React.FC<{ file: string; h: number; tilt: number }> = ({
  file,
  h,
  tilt,
}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div
        style={{
          borderRadius: 8,
          overflow: "hidden",
          boxShadow: CARD_SHADOW_DARK,
          opacity: ramp(f, 0, 4),
          scale: rampV(f, 0, 7, 1.1, 1, QUART_OUT),
          rotate: `${tilt}deg`,
        }}
      >
        <Img
          src={staticFile(`assets/${file}`)}
          style={{ height: h, width: "auto", display: "block" }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Scene01: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <SceneShell bg={C.darkBg} preroll={false}>
      {/* Vignette góc trên nền darkBg */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.35) 100%)",
        }}
      />

      {/* 12 card chồng lớp giữa màn — card mới render sau nên đè card cũ,
          nghiêng xen kẽ −2.5°/+2.5° */}
      {CARDS.map((c, i) => (
        <Sequence key={c.file} from={c.at} name={`card ${c.file}`}>
          <PolaroidCard file={c.file} h={c.h} tilt={i % 2 === 0 ? -2.5 : 2.5} />
        </Sequence>
      ))}

      {/* Ảnh chốt scene01_12 full-bleed: opacity 0→1 (150–160),
          zoom rất nhẹ 1.0→1.03 (150→420, linear) để giữ nét */}
      <AbsoluteFill
        style={{
          opacity: ramp(f, FINAL_AT, FINAL_AT + 10),
          scale: interpolate(f, [FINAL_AT, SCENE_END], [1, 1.03], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <Img
          src={staticFile("assets/scene01_12.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* Lớp phủ tối gradient từ dưới lên: opacity 0→1 (150–185, easeOut) */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to top, rgba(6,10,24,0.78), rgba(6,10,24,0))",
          opacity: ramp(f, 150, 185, EASE_OUT),
        }}
      />

      {/* Dòng 1 (font Paytone One — mềm mại): opacity 0→1 + y 20→0 (165–215) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 440,
          textAlign: "center",
          color: "#ffffff",
          fontFamily: TITLE_FONT,
          fontSize: 52,
          fontWeight: 400,
          letterSpacing: "0.01em",
          lineHeight: 1.25,
          padding: "0 120px",
          opacity: ramp(f, 165, 215, EASE_OUT),
          translate: `0 ${rampV(f, 165, 215, 20, 0, EASE_OUT)}px`,
        }}
      >
        1 VẤN ĐỀ NHỨC NHỐI TẠI CHUNG CƯ HIỆN NAY…
      </div>

      {/* Dòng 2: opacity 0→1 (245–300) + scale 0.94→1.0 (softSpring từ f245) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 580,
          textAlign: "center",
          color: C.orange,
          fontFamily: TITLE_FONT,
          fontSize: 82,
          fontWeight: 400,
          opacity: ramp(f, 245, 300),
          scale:
            0.94 + 0.06 * spring({ frame: f - 245, fps, config: SOFT_SPRING }),
        }}
      >
        TRANH CHẤP - THIẾU MINH BẠCH
      </div>

      <Sfx cues={CUES} />
    </SceneShell>
  );
};
