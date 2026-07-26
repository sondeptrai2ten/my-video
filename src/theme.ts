import { loadFont } from "@remotion/google-fonts/BeVietnamPro";
import { loadFont as loadPaytone } from "@remotion/google-fonts/PaytoneOne";
import { Easing, interpolate } from "remotion";

// Font đủ dấu tiếng Việt (spec: Be Vietnam Pro, weights 500/600/700/800)
export const { fontFamily: FONT } = loadFont("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin", "latin-ext", "vietnamese"],
});

// Font tiêu đề mềm mại, bo tròn (Paytone One — có subset tiếng Việt).
// Dùng cho các dòng chữ tiêu đề lớn muốn cảm giác "mềm" hơn Be Vietnam Pro.
export const { fontFamily: TITLE_FONT } = loadPaytone("normal", {
  weights: ["400"],
  subsets: ["latin", "latin-ext", "vietnamese"],
});

// Mono cho mã băm (khớp DESIGN.md repo gốc)
export const MONO = "ui-monospace, Menlo, monospace";

// Design tokens — spec/animation-spec.md §2
export const C = {
  navy: "#003081",
  indigo: "#2f3a8f",
  indigoHover: "#273178",
  orange: "#FF7C00",
  orangeDark: "#E06900", // mặt tối khối isometric 4A
  red: "#b42318",
  starYellow: "#FFC42E",
  folderYellow: "#FFC94D",
  folderYellowDark: "#F4B400",
  ink: "#1c2434",
  muted: "#5b6577",
  bg: "#f6f7fb",
  surface: "#ffffff",
  surfaceMuted: "#eef1f8",
  border: "#d7dce8",
  success: "#0f7a45",
  successBg: "#e7f6ee",
  warning: "#8a5c00",
  warningBg: "#fff6dd",
  darkBg: "#12141c",
  mapBase: "#e9edf6",
  starStroke: "#C9CFDE",
  nodeIdle: "#a3aec6",
} as const;

// Easing chuẩn (spec §2 "Phong cách & quy ước chung")
export type EasingFn = (input: number) => number;
export const EASE_OUT: EasingFn = Easing.out(Easing.cubic);
export const EASE_IN: EasingFn = Easing.in(Easing.cubic);
export const EASE_IN_OUT: EasingFn = Easing.inOut(Easing.cubic);
export const QUART_OUT: EasingFn = Easing.out(Easing.poly(4));
export const QUINT_OUT: EasingFn = Easing.out(Easing.poly(5));

// popSpring = spring({damping: 10, stiffness: 160, mass: 0.6})
export const POP_SPRING = { damping: 10, stiffness: 160, mass: 0.6 } as const;
// softSpring = spring({damping: 14, stiffness: 120})
export const SOFT_SPRING = { damping: 14, stiffness: 120 } as const;

// Đổ bóng duy nhất cho card nổi
export const CARD_SHADOW = "0 12px 40px rgba(28,36,52,0.10)";
export const CARD_SHADOW_DARK = "0 12px 40px rgba(0,0,0,0.45)";

// Vùng an toàn: lề 96px mỗi cạnh; khối chữ rộng tối đa 1500px
export const SAFE = 96;
export const MAX_TEXT_W = 1500;

/** 0→1 clamped theo [start, end] với easing (mặc định easeOut). */
export const ramp = (
  frame: number,
  start: number,
  end: number,
  easing: EasingFn = EASE_OUT,
): number =>
  interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** interpolate 1 đoạn có clamp 2 đầu — tiện cho giá trị ≠ 0..1. */
export const rampV = (
  frame: number,
  start: number,
  end: number,
  from: number,
  to: number,
  easing: EasingFn = EASE_OUT,
): number =>
  interpolate(frame, [start, end], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });
