import React from "react";
import {
  AbsoluteFill,
  Img,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  IcBellAlert,
  IcBuilding,
  IcCalendar,
  IcDiamond,
  IconDisc,
  IcPeopleCheck,
  type IconComponent,
} from "../icons";
import { SceneShell } from "../shell";
import { Sfx, type Cue } from "../sfx";
import {
  C,
  EASE_IN_OUT,
  EASE_OUT,
  FONT,
  POP_SPRING,
  ramp,
  rampV,
  SAFE,
} from "../theme";

/**
 * SCENE 5 — Thị trường mục tiêu + bản đồ Hà Nội (420f).
 * Pha A (f0–240): tiêu đề + 5 chip tiêu chí.
 * Pha B (f240–420, 6s): ẢNH BẢN ĐỒ THẬT (assets/scene05_1.jpg) phóng vào khu
 * nội thành; sóng cam lan từ Hoàn Kiếm; MỖI quận trong danh sách (12 quận nội
 * thành) mọc 1 marker Làm Tổ khi sóng quét qua — không chỉ 1 đại diện.
 * Kết Phần 1: zoom-out nhẹ + fade-qua-trắng (405–420).
 */

const LINEAR = (t: number): number => t;

/* ================= Pha A — chip tiêu chí ================= */

type Chip = {
  text: string;
  icon: IconComponent;
  at: number;
  priority?: boolean;
};

const CHIPS_ROW1: Chip[] = [
  { text: "Quy mô 300–700 căn hộ", icon: IcBuilding, at: 45 },
  { text: "Tuổi dưới 10 năm từ bàn giao", icon: IcCalendar, at: 85 },
  { text: "Đã có ban quản trị/đại diện cư dân", icon: IcPeopleCheck, at: 125 },
];
const CHIPS_ROW2: Chip[] = [
  { text: "Trung cấp — cao cấp", icon: IcDiamond, at: 165 },
  {
    text: "Đang bức xúc quỹ bảo trì/phí quản lý chung",
    icon: IcBellAlert,
    at: 205,
    priority: true,
  },
];

/* ================= Pha B — ảnh bản đồ thật + marker từng quận ================= */

// Ảnh scene05_1.jpg gốc 1448×1086. Hiển thị cao 820px, căn giữa, tâm y=580.
const IMG_H = 820;
const IMG_W = Math.round((IMG_H * 1448) / 1086); // ≈1093
const IMG_LEFT = (1920 - IMG_W) / 2; // ≈413
const IMG_TOP = 580 - IMG_H / 2; // =170

// Toạ độ PIXEL trên ảnh gốc (đo trực tiếp trên scene05_1.jpg) → toạ độ màn hình.
const toSX = (nx: number): number => IMG_LEFT + (nx / 1448) * IMG_W;
const toSY = (ny: number): number => IMG_TOP + (ny / 1086) * IMG_H;

// 12 quận nội thành trong danh sách. nx/ny = tâm quận trên ảnh gốc; `at` =
// frame mọc marker, xếp theo khoảng cách sóng từ Hoàn Kiếm.
const DISTRICTS: readonly {
  name: string;
  nx: number;
  ny: number;
  at: number;
}[] = [
  { name: "Hoàn Kiếm", nx: 920, ny: 468, at: 300 },
  { name: "Tây Hồ", nx: 902, ny: 432, at: 314 },
  { name: "Ba Đình", nx: 854, ny: 466, at: 324 },
  { name: "Hai Bà Trưng", nx: 944, ny: 532, at: 325 },
  { name: "Đống Đa", nx: 871, ny: 528, at: 328 },
  { name: "Long Biên", nx: 1000, ny: 466, at: 330 },
  { name: "Hoàng Mai", nx: 949, ny: 590, at: 345 },
  { name: "Thanh Xuân", nx: 860, ny: 584, at: 347 },
  { name: "Cầu Giấy", nx: 777, ny: 475, at: 352 },
  { name: "Nam Từ Liêm", nx: 784, ny: 542, at: 356 },
  { name: "Bắc Từ Liêm", nx: 770, ny: 428, at: 358 },
  { name: "Hà Đông", nx: 786, ny: 658, at: 384 },
];

// Tâm cụm nội thành (điểm phóng camera) + tâm sóng (Hoàn Kiếm)
const CLUSTER_CX = 1068;
const CLUSTER_CY = 558;
const WAVE_CX = toSX(920);
const WAVE_CY = toSY(468);
const ZOOM_B = 1.5; // phóng vào khu nội thành để marker từng quận đọc rõ

const CUES: readonly Cue[] = [
  ["popwhine", 45, 0.5],
  ["popwhine", 85, 0.5],
  ["popwhine", 125, 0.5],
  ["popwhine", 165, 0.5],
  ["popwhine", 205, 0.5],
  ["riser", 300, 0.5],
  ...DISTRICTS.map((d): Cue => ["popwhine", d.at, 0.4]),
];

/** Marker 1 quận: logo Làm Tổ + nền tròn trắng, pop khi sóng quét qua, lơ lửng. */
const DistrictMarker: React.FC<{ sx: number; sy: number; at: number }> = ({
  sx,
  sy,
  at,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) {
    return null;
  }
  const grow = spring({ frame: f - at, fps, config: POP_SPRING });
  const inn = ramp(f, at, at + 12);
  const float = Math.sin(((f - at) / 40) * Math.PI * 2) * 3 * inn;
  const D = 44;
  return (
    <div
      style={{
        position: "absolute",
        left: sx - D / 2,
        top: sy - D / 2,
        width: D,
        height: D,
        borderRadius: "50%",
        backgroundColor: "#ffffff",
        boxShadow: "0 4px 14px rgba(0,48,129,0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${float}px) scale(${grow})`,
        transformOrigin: "50% 100%",
      }}
    >
      <Img
        src={staticFile("assets/brand/lamto-mark.png")}
        style={{ width: D - 12, height: D - 12 }}
      />
    </div>
  );
};

export const Scene05: React.FC = () => (
  <SceneShell bg={C.surface}>
    <Content />
    <Sfx cues={CUES} />
  </SceneShell>
);

const Content: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Pha A vào (0–30) + fade out (240–258)
  const titleIn = ramp(frame, 0, 30);
  const phaseAOut = rampV(frame, 240, 258, 1, 0);

  // Pha B: ảnh vào (240–276) + nhãn HÀ NỘI (258–276)
  const mapIn = ramp(frame, 240, 276);
  const mapScaleEnter = rampV(frame, 240, 276, 0.96, 1);
  const hanoiIn = ramp(frame, 258, 276);

  // Sóng cam: bán kính 0→240 (300–400, easeOut) — quét qua cụm nội thành
  const waveR = rampV(frame, 300, 400, 0, 240, EASE_OUT);

  // Kết: zoom-out 1→0.97 (390–405) + phủ trắng 405–420
  const endZoom = rampV(frame, 390, 405, 1, 0.97, EASE_IN_OUT);
  const whiteOut = ramp(frame, 405, 420, LINEAR);

  const groupScale = ZOOM_B * mapScaleEnter * endZoom;

  const renderChip = (chip: Chip): React.ReactNode => {
    const sp = spring({ frame: frame - chip.at, fps, config: POP_SPRING });
    const op = ramp(frame, chip.at, chip.at + 10);
    return (
      <div
        key={chip.text}
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          gap: 18,
          padding: "14px 30px 14px 14px",
          backgroundColor: chip.priority ? C.warningBg : C.surface,
          border: `1.5px solid ${chip.priority ? C.orange : C.border}`,
          borderRadius: 999,
          opacity: op,
          transform: `scale(${0.6 + 0.4 * sp})`,
        }}
      >
        <IconDisc size={56} icon={chip.icon} color={C.indigo} />
        <span
          style={{
            fontSize: 28,
            fontWeight: 600,
            color: C.ink,
            whiteSpace: "nowrap",
          }}
        >
          {chip.text}
        </span>
        {chip.priority ? (
          <div
            style={{
              position: "absolute",
              top: -16,
              right: 26,
              backgroundColor: C.orange,
              color: "#ffffff",
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: "0.04em",
              padding: "3px 14px",
              borderRadius: 999,
            }}
          >
            ƯU TIÊN
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {/* ================= PHA A — tiêu chí thị trường ================= */}
      {frame < 262 ? (
        <AbsoluteFill style={{ opacity: phaseAOut }}>
          <div
            style={{
              position: "absolute",
              top: 150,
              left: SAFE,
              right: SAFE,
              textAlign: "center",
              fontSize: 48,
              fontWeight: 800,
              color: C.navy,
              letterSpacing: "0.04em",
              opacity: titleIn,
              transform: `translateY(${24 * (1 - titleIn)}px)`,
            }}
          >
            THỊ TRƯỜNG MỤC TIÊU
          </div>
          <div
            style={{
              position: "absolute",
              top: 380,
              left: SAFE,
              right: SAFE,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 44,
            }}
          >
            <div style={{ display: "flex", gap: 32 }}>
              {CHIPS_ROW1.map(renderChip)}
            </div>
            <div style={{ display: "flex", gap: 32 }}>
              {CHIPS_ROW2.map(renderChip)}
            </div>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* ================= PHA B — ẢNH bản đồ + marker từng quận ================= */}
      {frame >= 238 ? (
        <>
          {/* Nhãn HÀ NỘI góc trên trái (không phóng theo camera) */}
          <div
            style={{
              position: "absolute",
              top: SAFE,
              left: SAFE,
              opacity: hanoiIn,
              zIndex: 2,
            }}
          >
            <div
              style={{
                fontSize: 36,
                fontWeight: 800,
                color: C.navy,
                letterSpacing: "0.04em",
              }}
            >
              HÀ NỘI
            </div>
            <div
              style={{
                marginTop: 8,
                width: 132,
                height: 6,
                borderRadius: 3,
                backgroundColor: C.orange,
              }}
            />
          </div>

          {/* Nhóm phóng vào nội thành: ảnh + sóng + marker cùng scale */}
          <AbsoluteFill
            style={{
              opacity: mapIn,
              transform: `scale(${groupScale})`,
              transformOrigin: `${CLUSTER_CX}px ${CLUSTER_CY}px`,
            }}
          >
            <Img
              src={staticFile("assets/scene05_1.jpg")}
              style={{
                position: "absolute",
                left: IMG_LEFT,
                top: IMG_TOP,
                width: IMG_W,
                height: IMG_H,
                objectFit: "contain",
              }}
            />

            {/* Sóng cam lan từ Hoàn Kiếm */}
            {waveR > 0.5 ? (
              <svg
                width={1920}
                height={1080}
                viewBox="0 0 1920 1080"
                style={{ position: "absolute", inset: 0, display: "block" }}
              >
                <circle
                  cx={WAVE_CX}
                  cy={WAVE_CY}
                  r={waveR}
                  fill="rgba(255, 124, 0, 0.16)"
                  stroke={C.orange}
                  strokeWidth={4}
                  strokeOpacity={0.9}
                />
              </svg>
            ) : null}

            {/* Marker Làm Tổ trên TỪNG quận trong danh sách */}
            {DISTRICTS.map((d) => (
              <DistrictMarker
                key={d.name}
                sx={toSX(d.nx)}
                sy={toSY(d.ny)}
                at={d.at}
              />
            ))}
          </AbsoluteFill>
        </>
      ) : null}

      {/* Kết Phần 1 — tự fade-qua-trắng trong scene (405–420) */}
      {whiteOut > 0 ? (
        <AbsoluteFill
          style={{ backgroundColor: "#ffffff", opacity: whiteOut }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
