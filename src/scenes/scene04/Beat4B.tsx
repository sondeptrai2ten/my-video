import React from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  C,
  CARD_SHADOW,
  EASE_IN,
  FONT,
  POP_SPRING,
  ramp,
  rampV,
} from "../../theme";
import { IcCheckCircle, IcWrench, IconDisc } from "../../icons";

/**
 * NHỊP 4B — AI (spec/animation-spec.md §Scene 4, f870–f1470).
 * Component nội dung thuần: không SceneShell, không Audio (âm thanh đặt ở
 * Scene04.tsx). Mọi mốc trong code = frame spec − OFF, viết bằng L(frameSpec)
 * để đối chiếu 1:1 với spec.
 */
const OFF = 870;
const L = (specF: number): number => specF - OFF;

const LINEAR = (t: number): number => t;

/* ---------- Dữ liệu bullets trái (chữ NGUYÊN VĂN spec) ---------- */

type Bullet = {
  top: number;
  headAt: number;
  head: string;
  subAt: number;
  subs: readonly string[];
};

const BULLETS: readonly Bullet[] = [
  {
    top: 330,
    headAt: L(900),
    head: "App cư dân tiếng Việt — mỗi màn hình một hành động",
    subAt: L(928),
    subs: [
      "Báo sự cố · theo dõi tiến độ · đóng phí · xem & thanh toán hóa đơn",
      "ngay tại hành lang, 24/7 — không cần xuống gặp ban quản lý giờ hành chính",
    ],
  },
  {
    top: 505,
    headAt: L(1065),
    head: "AI gợi ý phân loại",
    subAt: L(1093),
    subs: [
      "Nhóm sự cố · mức khẩn · bộ phận phụ trách · thời hạn —",
      "lọc báo cáo trùng lặp → giảm khiếu nại rác, định tuyến nhanh;",
      "con người quyết định cuối, quyết định gắn tên người thực hiện",
    ],
  },
  {
    top: 715,
    headAt: L(1230),
    head: "Đóng vòng & thông báo đẩy",
    subAt: L(1258),
    subs: [
      "Thấy ai đang xử lý, tiến độ đến đâu — nhận báo cắt điện/nước,",
      "họp hội nghị nhà chung cư, thay thông báo giấy và việc đi lại — tạo tâm lý yên tâm",
    ],
  },
];

/* ---------- Phone phân loại (cột phải, tâm x≈1430) ---------- */

// Khung 300×620 đặt left 1280 → tâm x = 1430 đúng spec.
const PHONE = { left: 1280, top: 190, w: 300, h: 620 } as const;

// 4 chip AI trong màn hình phone — pop f990/1010/1030/1050 (tọa độ theo
// padding-box màn hình, zigzag "quanh/dưới card").
const AI_CHIPS = [
  { label: "Nhóm sự cố", at: L(990), left: 18, top: 186 },
  { label: "Mức khẩn", at: L(1010), left: 64, top: 232 },
  { label: "Bộ phận", at: L(1030), left: 22, top: 278 },
  { label: "Thời hạn", at: L(1050), left: 68, top: 324 },
] as const;

// Chip surfaceMuted viền indigo 1.5px, chữ indigo 20px/600 (spec 4B).
const CHIP: React.CSSProperties = {
  display: "inline-flex",
  padding: "5px 14px",
  borderRadius: 999,
  backgroundColor: C.surfaceMuted,
  border: `1.5px solid ${C.indigo}`,
  color: C.indigo,
  fontSize: 20,
  fontWeight: 600,
  whiteSpace: "nowrap",
};

// Biến thể xám cho chip "Báo cáo trùng".
const CHIP_DUP: React.CSSProperties = {
  ...CHIP,
  position: "relative",
  border: `1.5px solid ${C.border}`,
  color: C.muted,
};

/* ---------- Mini-scene giấy tờ vơi + đồng hồ (f1320–1470) ---------- */

type StackItem = { kind: "book" | "paper"; color: string; dx: number };

// 9 items xen kẽ sách (indigo/navy/orange) và giấy trắng viền border;
// k=0 dưới cùng → k=8 trên cùng; dx lệch nhẹ cho tự nhiên (tất định).
const STACK: readonly StackItem[] = [
  { kind: "book", color: C.indigo, dx: 0 },
  { kind: "paper", color: C.surface, dx: 8 },
  { kind: "book", color: C.navy, dx: -6 },
  { kind: "paper", color: C.surface, dx: 10 },
  { kind: "book", color: C.orange, dx: -8 },
  { kind: "paper", color: C.surface, dx: 6 },
  { kind: "book", color: C.indigo, dx: -10 },
  { kind: "paper", color: C.surface, dx: 9 },
  { kind: "book", color: C.navy, dx: -5 },
];

// 12 vạch giờ trên mặt đồng hồ 300px (tâm 150, bán kính 120→132).
const TICKS = Array.from({ length: 12 }, (_, i) => {
  const a = (i * Math.PI) / 6;
  return {
    x1: 150 + Math.sin(a) * 120,
    y1: 150 - Math.cos(a) * 120,
    x2: 150 + Math.sin(a) * 132,
    y2: 150 - Math.cos(a) * 132,
  };
});

/* ---------- Component ---------- */

export const Beat4B: React.FC = () => {
  const f = useCurrentFrame(); // = frame spec − 870
  const { fps } = useVideoConfig();

  // Pop scale 0→1 theo POP_SPRING kể từ mốc at.
  const pop = (at: number): number =>
    f < at ? 0 : spring({ frame: f - at, fps, config: POP_SPRING });

  // Dòng bullet: x −40→0 + opacity 0→1, 15f easeOut (định dạng như 4A).
  const line = (at: number): React.CSSProperties => {
    const t = ramp(f, at, at + 15);
    return { opacity: t, transform: `translateX(${-40 * (1 - t)}px)` };
  };

  // Header: cụm y +40→0 + fade 18f easeOut (spec 870–915).
  const hd = ramp(f, L(870), L(870) + 18);

  // Phone vào trước card f930 (fade + y +40→0, 885–915).
  const phoneIn = ramp(f, L(885), L(915));

  // Card yêu cầu vào f930 fade.
  const cardIn = ramp(f, L(930), L(945));

  // Chip "Báo cáo trùng": gạch chéo đỏ vẽ xong trước khi bay (1086–1095),
  // rồi bay ra khỏi phone + mờ dần 1095–1110 (easeIn).
  const strike = ramp(f, L(1086), L(1095));
  const flyT = rampV(f, L(1095), L(1110), 0, 1, EASE_IN);

  // Mini-scene: bullets + phone mờ còn 0.15 (1320–1338); nhóm mới fade vào.
  const dim = rampV(f, L(1320), L(1338), 1, 0.15);
  const mini = ramp(f, L(1320), L(1332));

  // Đồng hồ: kim phút quay 2 vòng (720°) 1332–1452 linear; kim giờ 60°.
  const clockT = rampV(f, L(1332), L(1452), 0, 1, LINEAR);
  const minuteDeg = 720 * clockT;
  const hourDeg = 60 + 60 * clockT;

  // Caption f1410, fade.
  const capIn = ramp(f, L(1410), L(1425));

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {/* ===== Header (spec 870–915) — không dim ở mini-scene ===== */}
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 96,
          opacity: hd,
          transform: `translateY(${40 * (1 - hd)}px)`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            backgroundColor: C.indigo,
            color: C.surface,
            fontSize: 22,
            fontWeight: 700,
            padding: "7px 22px",
            borderRadius: 999,
          }}
        >
          GIẢI PHÁP 2
        </div>
        <div
          style={{
            marginTop: 16,
            fontSize: 64,
            fontWeight: 800,
            color: C.navy,
            lineHeight: 1.05,
          }}
        >
          AI
        </div>
        <div
          style={{ marginTop: 10, fontSize: 30, fontWeight: 500, color: C.muted }}
        >
          Phân loại yêu cầu/khiếu nại thông minh
        </div>
      </div>

      {/* ===== Bullets trái (cột 58%, chữ tới x≈1110) ===== */}
      <div style={{ position: "absolute", inset: 0, opacity: dim }}>
        {BULLETS.map((b) => (
          <div key={b.head} style={{ position: "absolute", left: 96, top: b.top }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                whiteSpace: "nowrap",
                ...line(b.headAt),
              }}
            >
              <IcCheckCircle size={32} />
              <div
                style={{
                  fontSize: 30,
                  fontWeight: 700,
                  color: C.ink,
                  lineHeight: 1.25,
                }}
              >
                {b.head}
              </div>
            </div>
            <div style={{ marginLeft: 44, marginTop: 8 }}>
              {b.subs.map((s, i) => (
                <div
                  key={s}
                  style={{
                    fontSize: 24,
                    fontWeight: 500,
                    color: C.muted,
                    lineHeight: 1.45,
                    whiteSpace: "nowrap",
                    ...line(b.subAt + i * 15),
                  }}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ===== Visual phải — phone phân loại (tâm x≈1430) ===== */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: phoneIn * dim,
          transform: `translateY(${40 * (1 - phoneIn)}px)`,
        }}
      >
        {/* Khung phone 300×620, radius 40, viền ink 10px */}
        <div
          style={{
            position: "absolute",
            left: PHONE.left,
            top: PHONE.top,
            width: PHONE.w,
            height: PHONE.h,
            boxSizing: "border-box",
            border: `10px solid ${C.ink}`,
            borderRadius: 40,
            backgroundColor: C.surfaceMuted,
          }}
        >
          {/* Header màn hình indigo cao 56px */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              height: 56,
              backgroundColor: C.indigo,
              borderRadius: "30px 30px 0 0",
            }}
          />
          {/* Notch */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: 110,
              height: 24,
              backgroundColor: C.ink,
              borderRadius: "0 0 12px 12px",
            }}
          />
          {/* Card yêu cầu: cờ-lê + 2 thanh chữ giả 70%/45% — vào f930 fade */}
          <div
            style={{
              position: "absolute",
              left: 18,
              top: 76,
              width: 244,
              borderRadius: 12,
              backgroundColor: C.surface,
              boxShadow: CARD_SHADOW,
              padding: 14,
              display: "flex",
              alignItems: "center",
              gap: 12,
              opacity: cardIn,
            }}
          >
            <IconDisc size={44} icon={IcWrench} sw={2.4} />
            <div
              style={{ flex: 1, display: "flex", flexDirection: "column", gap: 9 }}
            >
              <div
                style={{
                  width: "70%",
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: C.border,
                }}
              />
              <div
                style={{
                  width: "45%",
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: C.border,
                }}
              />
            </div>
          </div>
          {/* 4 chip AI pop f990/1010/1030/1050 */}
          {AI_CHIPS.map((c) => (
            <div
              key={c.label}
              style={{
                position: "absolute",
                left: c.left,
                top: c.top,
                transform: `scale(${pop(c.at)})`,
                ...CHIP,
              }}
            >
              {c.label}
            </div>
          ))}
          {/* Chip "Báo cáo trùng" xám: pop f1080 → gạch chéo đỏ → bay ra + mờ */}
          <div
            style={{
              position: "absolute",
              left: 18,
              top: 376,
              opacity: 1 - flyT,
              transform: `translate(${280 * flyT}px, ${-30 * flyT}px) rotate(${
                14 * flyT
              }deg)`,
            }}
          >
            <div style={{ transform: `scale(${pop(L(1080))})`, ...CHIP_DUP }}>
              Báo cáo trùng
              <div
                style={{
                  position: "absolute",
                  left: -8,
                  right: -8,
                  top: "50%",
                  height: 4,
                  marginTop: -2,
                  backgroundColor: C.red,
                  borderRadius: 2,
                  transform: `rotate(-12deg) scaleX(${strike})`,
                  transformOrigin: "left center",
                }}
              />
            </div>
          </div>
        </div>
        {/* Badge "Con người quyết định cuối" pop dưới phone f1130 */}
        <div
          style={{
            position: "absolute",
            left: PHONE.left,
            top: 840,
            width: PHONE.w,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              transform: `scale(${pop(L(1130))})`,
              backgroundColor: C.successBg,
              color: C.success,
              fontSize: 22,
              fontWeight: 700,
              padding: "9px 24px",
              borderRadius: 999,
              whiteSpace: "nowrap",
            }}
          >
            Con người quyết định cuối
          </div>
        </div>
      </div>

      {/* ===== Mini-scene giấy tờ vơi + đồng hồ (spec 1320–1470) ===== */}
      <div style={{ position: "absolute", inset: 0, opacity: mini }}>
        {/* Chồng 9 items tại x≈640, xếp từ y=840 lên; 6 items trên cùng bay
            đi từ f1332, mỗi 12f một item (trên trước) */}
        {STACK.map((it, k) => {
          const flyAt = k >= 3 ? L(1332) + (8 - k) * 12 : null;
          const t =
            flyAt === null ? 0 : rampV(f, flyAt, flyAt + 20, 0, 1, EASE_IN);
          return (
            <div
              key={k}
              style={{
                position: "absolute",
                left: 490 + it.dx,
                top: 840 - k * 50,
                width: 300,
                height: 46,
                borderRadius: 10,
                boxSizing: "border-box",
                backgroundColor: it.color,
                border:
                  it.kind === "paper" ? `2px solid ${C.border}` : undefined,
                opacity: 1 - t,
                transform: `translate(${180 * t}px, ${-80 * t}px) rotate(${
                  15 * t
                }deg)`,
              }}
            />
          );
        })}
        {/* Đồng hồ tại x≈1280: mặt 300px surface viền navy 10px, 12 vạch giờ,
            kim phút 2 vòng 1332–1452 linear, kim giờ 60° */}
        <svg
          width={300}
          height={300}
          viewBox="0 0 300 300"
          style={{ position: "absolute", left: 1130, top: 490 }}
        >
          <circle
            cx={150}
            cy={150}
            r={145}
            fill={C.surface}
            stroke={C.navy}
            strokeWidth={10}
          />
          {TICKS.map((t, i) => (
            <line
              key={i}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={C.ink}
              strokeWidth={5}
              strokeLinecap="round"
            />
          ))}
          <line
            x1={150}
            y1={150}
            x2={150}
            y2={78}
            stroke={C.ink}
            strokeWidth={13}
            strokeLinecap="round"
            transform={`rotate(${hourDeg} 150 150)`}
          />
          <line
            x1={150}
            y1={150}
            x2={150}
            y2={46}
            stroke={C.ink}
            strokeWidth={9}
            strokeLinecap="round"
            transform={`rotate(${minuteDeg} 150 150)`}
          />
          <circle cx={150} cy={150} r={9} fill={C.ink} />
        </svg>
        {/* Caption giữa dưới f1410 */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 928,
            textAlign: "center",
            fontSize: 28,
            fontWeight: 700,
            color: C.navy,
            opacity: capIn,
          }}
        >
          Khối lượng công việc giảm rõ rệt — tiết kiệm thời gian
        </div>
      </div>
    </AbsoluteFill>
  );
};
