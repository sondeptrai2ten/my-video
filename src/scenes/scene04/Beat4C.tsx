import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  C,
  CARD_SHADOW,
  EASE_IN_OUT,
  EASE_OUT,
  FONT,
  POP_SPRING,
  ramp,
  rampV,
} from "../../theme";

/**
 * Nhịp 4C — CHẤM ĐIỂM + KHIẾU NẠI TỪNG KHOẢN (spec f1470–2100).
 * Component nội dung thuần: nền + toàn bộ audio do Scene04.tsx đảm nhiệm.
 * Mọi mốc thời gian viết bằng frame spec qua L(): local = spec − 1470.
 */
const OFF = 1470;
const L = (specF: number) => specF - OFF;

/* ================= Beat 1 — 3 ngôi sao & khuôn mặt ================= */

// 3 sao 150px, gap 120, căn giữa x=960 → tâm sao; hàng ngang tâm y=620
const STAR_CXS = [690, 960, 1230] as const;
const STAR_CY = 620;
// Dải vàng quét: từ mép trái sao 1 (615) tới phủ hết sao 3 (1305 + 60 mép mềm)
const SWEEP_FROM = 615;
const SWEEP_TO = 1365;
const LABELS = ["Không Hài Lòng", "Ổn", "Hài Lòng"] as const;

/** Path sao 5 cánh, đỉnh hướng lên, trong hệ local 170×170 (tâm 85,85). */
const starPath = (cx: number, cy: number, R: number, r: number): string => {
  const pts: string[] = [];
  for (let k = 0; k < 10; k++) {
    const ang = ((-90 + k * 36) * Math.PI) / 180;
    const rad = k % 2 === 0 ? R : r;
    pts.push(
      `${(cx + rad * Math.cos(ang)).toFixed(2)} ${(cy + rad * Math.sin(ang)).toFixed(2)}`,
    );
  }
  return `M ${pts.join(" L ")} Z`;
};
const STAR_D = starPath(85, 85, 75, 36);

/**
 * Một ngôi sao: lớp trắng dưới, lớp vàng trên bị mask bởi rect cao 170px có
 * cạnh dẫn gradient 60px. SVG local 170×170 đặt tại (cx−85, 535): dải y
 * [535, 705] toàn cục = rect [0, 170] local, nên mask local ≡ dải của spec và
 * vẫn đúng khi sao pop (pop chỉ xảy ra khi sao đã được phủ kín).
 */
const Star: React.FC<{
  i: number;
  cx: number;
  sweepX: number;
  pop: number;
}> = ({ i, cx, sweepX, pop }) => {
  const localSweep = sweepX - (cx - 85);
  const maskW = Math.max(0, localSweep + 12);
  // popSpring tới đích 1.15, khuếch đại phần overshoot để đỉnh ≈1.3 (spec 1→~1.3→1.15)
  const scale = 1 + 0.15 * pop + 0.8 * Math.max(0, pop - 1);
  const ty = -36 * pop; // "to lên + đẩy lên trên tới mặt người", giữ luôn
  return (
    <div
      style={{
        position: "absolute",
        left: cx - 85,
        top: STAR_CY - 85,
        width: 170,
        height: 170,
        transform: `translateY(${ty}px) scale(${scale})`,
      }}
    >
      <svg
        width={170}
        height={170}
        viewBox="0 0 170 170"
        style={{ display: "block", overflow: "visible" }}
      >
        <defs>
          <linearGradient
            id={`b4c-g${i}`}
            gradientUnits="userSpaceOnUse"
            x1={localSweep - 60}
            y1={0}
            x2={localSweep}
            y2={0}
          >
            <stop offset={0} stopColor="#ffffff" />
            <stop offset={1} stopColor="#ffffff" stopOpacity={0} />
          </linearGradient>
          <mask
            id={`b4c-m${i}`}
            maskUnits="userSpaceOnUse"
            x={-12}
            y={0}
            width={194}
            height={170}
          >
            <rect x={-12} y={0} width={maskW} height={170} fill={`url(#b4c-g${i})`} />
          </mask>
        </defs>
        <path
          d={STAR_D}
          fill="#ffffff"
          stroke={C.starStroke}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path
          d={STAR_D}
          fill={C.starYellow}
          stroke={C.starStroke}
          strokeWidth={4}
          strokeLinejoin="round"
          mask={`url(#b4c-m${i})`}
        />
      </svg>
    </div>
  );
};

/* --- Khuôn mặt tự thiết kế theo assets/scene04_5.jpg --- */
const SKIN = "#F9DCC8";
const HAIR = "#C0552B";

// Vector 18 số: browL [x1,y1,qx,qy,x2,y2] · browR [...] · mouth [...]
// (hệ local mặt, viewBox "0 -12 260 252", tâm đầu x=130)
const FACE_ANGRY = [
  79, 100, 100, 105, 118, 115, 142, 115, 160, 105, 181, 100, 107, 192, 130, 174,
  153, 192,
] as const;
const FACE_NEUTRAL = [
  77, 97, 96, 96, 115, 97, 145, 97, 164, 96, 183, 97, 110, 184, 130, 184, 150,
  184,
] as const;
const FACE_HAPPY = [
  75, 93, 95, 80, 116, 88, 144, 88, 165, 80, 185, 93, 103, 175, 130, 202, 157,
  175,
] as const;

/**
 * Khuôn mặt flat (tâm ≈ x960/y356, đầu cao ~240px): da/ tóc theo spec; lông
 * mày + miệng là path stroke ink 10px round-cap, morph 18f easeInOut tại
 * f1680 (bực bội→ổn) và f1740 (ổn→hài lòng); lắc đầu ±5° @f1620, gật @f1740.
 */
const Face: React.FC<{ f: number }> = ({ f }) => {
  const p1 = ramp(f, L(1680), L(1698), EASE_IN_OUT);
  const p2 = ramp(f, L(1740), L(1758), EASE_IN_OUT);
  const v = FACE_ANGRY.map((a, i) => {
    const mid = a + ((FACE_NEUTRAL[i] ?? a) - a) * p1;
    return mid + ((FACE_HAPPY[i] ?? mid) - mid) * p2;
  });
  // f1620: giữ bực bội + lắc đầu nhẹ ±5° (sin tắt dần, chu kỳ 12f)
  const ts = f - L(1620);
  const shake =
    ts >= 0 && ts <= 36 ? 5 * Math.sin((2 * Math.PI * ts) / 12) * (1 - ts / 36) : 0;
  // f1740: hài lòng + gật nhẹ (translateY sin tắt dần)
  const tn = f - L(1740);
  const nod =
    tn >= 0 && tn <= 36 ? 9 * Math.sin((2 * Math.PI * tn) / 18) * (1 - tn / 36) : 0;
  return (
    <div
      style={{
        position: "absolute",
        left: 830,
        top: 224,
        width: 260,
        height: 252,
        transform: `translateY(${nod}px) rotate(${shake}deg)`,
        transformOrigin: "130px 150px",
      }}
    >
      <svg
        width={260}
        height={252}
        viewBox="0 -12 260 252"
        style={{ display: "block", overflow: "visible" }}
      >
        {/* tai 2 bên (dưới lớp đầu) */}
        <circle cx={30} cy={132} r={20} fill={SKIN} />
        <circle cx={230} cy={132} r={20} fill={SKIN} />
        {/* đầu flat màu da */}
        <path
          d="M 46 96 C 46 40 82 14 130 14 C 178 14 214 40 214 96 L 214 130 C 214 186 180 226 130 226 C 80 226 46 186 46 130 Z"
          fill={SKIN}
        />
        {/* tóc nâu vắt chéo trán + mảng rủ trước tai phải */}
        <path
          d="M 43 100 C 43 40 82 8 132 8 C 186 8 216 46 216 96 L 216 118 C 197 130 178 122 166 106 C 148 82 116 94 90 100 C 74 104 57 104 43 100 Z"
          fill={HAIR}
        />
        {/* lọn tóc vểnh chéo lên trái (hòa vào mảng tóc) */}
        <path
          d="M 80 26 C 62 20 52 6 60 -9 C 68 2 82 9 102 11 C 93 16 86 20 80 26 Z"
          fill={HAIR}
        />
        {/* mắt */}
        <circle cx={96} cy={120} r={8} fill={C.ink} />
        <circle cx={164} cy={120} r={8} fill={C.ink} />
        {/* mũi (nét da sậm, chi tiết phụ) */}
        <path
          d="M 133 120 C 133 138 133 148 129 154 C 126 158 120 159 115 157"
          fill="none"
          stroke="#EBC0A2"
          strokeWidth={7}
          strokeLinecap="round"
        />
        {/* lông mày + miệng — morph control points */}
        <path
          d={`M ${v[0]} ${v[1]} Q ${v[2]} ${v[3]} ${v[4]} ${v[5]}`}
          fill="none"
          stroke={C.ink}
          strokeWidth={10}
          strokeLinecap="round"
        />
        <path
          d={`M ${v[6]} ${v[7]} Q ${v[8]} ${v[9]} ${v[10]} ${v[11]}`}
          fill="none"
          stroke={C.ink}
          strokeWidth={10}
          strokeLinecap="round"
        />
        <path
          d={`M ${v[12]} ${v[13]} Q ${v[14]} ${v[15]} ${v[16]} ${v[17]}`}
          fill="none"
          stroke={C.ink}
          strokeWidth={10}
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

/* ============ Beat 2 — kính lúp trên Sổ Minh Bạch ============ */

const CARD_X = 580; // card 760×560 căn giữa-dưới (960±380)
const CARD_Y = 414;
const CARD_W = 760;
const CARD_H = 560;
// 5 dòng: vùng dòng đệm 22, dòng cao 72, gap 21 → 72+22+5·72+4·21+22 = 560
const ROW_CY = [0, 1, 2, 3, 4].map((i) => CARD_Y + 130 + 93 * i);
const LAND = [0, 1, 2, 3, 4].map((i) => L(1890 + 42 * i)); // đáp dòng 1..5
const LENS_X = 860; // kính đứng yên theo x, chỉ chạy dọc các dòng
const ZOOM = 1.35;

// Thanh chữ giả 55–75% — "ngẫu nhiên cố định" (% của 620px)
const DOC_BARS = [65, 58, 73, 62, 55] as const;

const DocRow: React.FC<{ barPct: number; chip?: boolean; hi: number }> = ({
  barPct,
  chip,
  hi,
}) => (
  <div
    style={{
      width: 720,
      height: 72,
      borderRadius: 10,
      padding: "0 22px",
      display: "flex",
      alignItems: "center",
      backgroundColor: `rgba(255, 246, 221, ${hi})`, // highlight C.warningBg
    }}
  >
    <div
      style={{
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: C.indigo,
        flex: "none",
      }}
    />
    <div
      style={{
        marginLeft: 16,
        width: (barPct / 100) * 620,
        height: 18,
        borderRadius: 9,
        backgroundColor: C.border,
        flex: "none",
      }}
    />
    {chip ? (
      <div
        style={{
          marginLeft: 14,
          padding: "5px 12px",
          borderRadius: 999,
          backgroundColor: C.successBg,
          color: C.success,
          fontSize: 18,
          fontWeight: 600,
          whiteSpace: "nowrap",
          flex: "none",
        }}
      >
        Đã neo blockchain
      </div>
    ) : null}
    <div
      style={{
        marginLeft: "auto",
        width: 80,
        height: 18,
        borderRadius: 9,
        backgroundColor: C.nodeIdle, // #a3aec6 — thanh số giả ~12%
        flex: "none",
      }}
    />
  </div>
);

/** Thân tài liệu — dùng cho cả card gốc lẫn bản phóng to trong lòng kính. */
const CardBody: React.FC<{ his: readonly number[] }> = ({ his }) => (
  <div style={{ width: CARD_W, height: CARD_H, backgroundColor: C.surface }}>
    <div
      style={{
        height: 72,
        backgroundColor: C.indigo,
        color: "#ffffff",
        fontSize: 28,
        fontWeight: 700,
        letterSpacing: "0.04em",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      SỔ MINH BẠCH
    </div>
    <div
      style={{
        padding: "22px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 21,
      }}
    >
      {DOC_BARS.map((w, i) => (
        <DocRow key={i} barPct={w} chip={i === 4} hi={his[i] ?? 0} />
      ))}
    </div>
  </div>
);

/* ============================ Nhịp 4C ============================ */

export const Beat4C: React.FC = () => {
  const f = useCurrentFrame(); // = frame spec − 1470
  const { fps } = useVideoConfig();

  // Header (f1470–1515): cụm translateY +40→0 + fade 18f easeOut
  const hOp = ramp(f, L(1470), L(1488));
  const hY = rampV(f, L(1470), L(1488), 40, 0);

  // Beat 1 — vào 1530–1548, cả cụm (sao + mặt + caption) fade out 1830–1848
  const b1Op = ramp(f, L(1530), L(1548)) * (1 - ramp(f, L(1830), L(1848)));
  const b1Y = rampV(f, L(1530), L(1548), 30, 0);
  // Dải vàng quét trái→phải f1560–1740, LINEAR
  const sweepX = interpolate(f, [L(1560), L(1740)], [SWEEP_FROM, SWEEP_TO], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Sao "tô đầy" tại f1620/1680/1740 — popSpring
  const pops = [L(1620), L(1680), L(1740)].map((at) =>
    f < at ? 0 : spring({ frame: f - at, fps, config: POP_SPRING }),
  );

  // Beat 2 — card vào f1848 (fade + translateY)
  const cardOp = ramp(f, L(1848), L(1866));
  const cardY = rampV(f, L(1848), L(1866), 40, 0);
  // Highlight từng dòng khi kính đáp (giữ 30f; dòng cuối giữ tới hết nhịp)
  const his = LAND.map((at, i) => {
    const on = ramp(f, at - 2, at + 4);
    const off = i < 4 ? 1 - ramp(f, at + 30, at + 36) : 1;
    return on * off;
  });
  // Kính lúp: đáp dòng 1..5 tại f1890/1932/1974/2016/2058, đi 12f, dừng 30f
  const lensFrames: number[] = [(LAND[0] ?? 0) - 12];
  const lensVals: number[] = [(ROW_CY[0] ?? 0) - 76];
  for (let i = 0; i < 5; i++) {
    lensFrames.push(LAND[i] ?? 0);
    lensVals.push(ROW_CY[i] ?? 0);
    if (i < 4) {
      lensFrames.push((LAND[i] ?? 0) + 30);
      lensVals.push(ROW_CY[i] ?? 0);
    }
  }
  const lensY = interpolate(f, lensFrames, lensVals, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_IN_OUT,
  });
  const lensOp = ramp(f, L(1866), L(1878));
  const lensS = rampV(f, L(1866), L(1878), 0.7, 1, EASE_OUT);

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {/* ---- Header: chip + kicker + H1 (trên-trái, tránh khuôn mặt giữa) ---- */}
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 96,
          opacity: hOp,
          transform: `translateY(${hY}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              backgroundColor: C.indigo,
              color: "#ffffff",
              fontSize: 22,
              fontWeight: 700,
              padding: "8px 20px",
              borderRadius: 999,
              letterSpacing: "0.05em",
            }}
          >
            GIẢI PHÁP 3
          </div>
          <div style={{ fontSize: 26, fontWeight: 600, color: C.muted }}>
            Thiếu tiếng nói?
          </div>
        </div>
        <div
          style={{
            marginTop: 16,
            fontSize: 54,
            fontWeight: 800,
            color: C.navy,
            lineHeight: 1.15,
          }}
        >
          Chấm điểm + Khiếu nại từng khoản
        </div>
      </div>

      {/* ---- Beat 1 (f1530–1848): mặt + 3 sao + nhãn + caption ---- */}
      {f < L(1848) ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: b1Op,
            transform: `translateY(${b1Y}px)`,
          }}
        >
          <Face f={f} />
          {STAR_CXS.map((cx, i) => (
            <Star key={i} i={i} cx={cx} sweepX={sweepX} pop={pops[i] ?? 0} />
          ))}
          {LABELS.map((t, i) => (
            <div
              key={t}
              style={{
                position: "absolute",
                left: (STAR_CXS[i] ?? 960) - 110,
                top: 723,
                width: 220,
                textAlign: "center",
                fontSize: 24,
                fontWeight: 600,
                color: C.muted,
              }}
            >
              {t}
            </div>
          ))}
          {/* Caption: headline f1545, sub f1573 */}
          <div
            style={{
              position: "absolute",
              left: 460,
              top: 800,
              width: 1000,
              textAlign: "center",
              fontSize: 30,
              fontWeight: 700,
              color: C.ink,
              opacity: ramp(f, L(1545), L(1563)),
              transform: `translateY(${rampV(f, L(1545), L(1563), 24, 0)}px)`,
            }}
          >
            Chấm điểm chất lượng xử lý mỗi case khi hoàn tất
          </div>
          <div
            style={{
              position: "absolute",
              left: 460,
              top: 852,
              width: 1000,
              textAlign: "center",
              fontSize: 24,
              fontWeight: 500,
              color: C.muted,
              opacity: ramp(f, L(1573), L(1591)),
              transform: `translateY(${rampV(f, L(1573), L(1591), 24, 0)}px)`,
            }}
          >
            Tạo dữ liệu đánh giá — buộc ban quản lý có trách nhiệm
          </div>
        </div>
      ) : null}

      {/* ---- Beat 2 (f1848–2100): bullet + Sổ Minh Bạch + kính lúp ---- */}
      {f >= L(1848) ? (
        <>
          {/* Bullet trái trên, dưới header — headline f1848, sub f1878 */}
          <div
            style={{
              position: "absolute",
              left: 96,
              top: 240,
              width: 680,
              fontSize: 30,
              fontWeight: 700,
              color: C.ink,
              lineHeight: 1.35,
              opacity: ramp(f, L(1848), L(1866)),
              transform: `translateY(${rampV(f, L(1848), L(1866), 30, 0)}px)`,
            }}
          >
            Kênh khiếu nại chính thức gắn với từng khoản chi trên Sổ Minh Bạch
          </div>
          <div
            style={{
              position: "absolute",
              left: 96,
              top: 336,
              fontSize: 24,
              fontWeight: 500,
              color: C.muted,
              lineHeight: 1.5,
              opacity: ramp(f, L(1878), L(1896)),
              transform: `translateY(${rampV(f, L(1878), L(1896), 24, 0)}px)`,
            }}
          >
            <div style={{ whiteSpace: "nowrap" }}>
              Cư dân có căn cứ và tiếng nói rõ ràng với khoản phí, kế hoạch
            </div>
            <div style={{ whiteSpace: "nowrap" }}>
              của ban quản lý — thay vì bức xúc dồn thành đơn thư tập thể
            </div>
          </div>

          {/* Tài liệu "SỔ MINH BẠCH" — card gốc */}
          <div
            style={{
              position: "absolute",
              left: CARD_X,
              top: CARD_Y,
              width: CARD_W,
              height: CARD_H,
              borderRadius: 12,
              overflow: "hidden",
              boxShadow: CARD_SHADOW,
              opacity: cardOp,
              transform: `translateY(${cardY}px)`,
            }}
          >
            <CardBody his={his} />
          </div>

          {/* Kính lúp + bản phóng to 1.35 clip tròn trong lòng kính */}
          {f >= L(1866) ? (
            <div
              style={{
                position: "absolute",
                left: LENS_X,
                top: lensY,
                width: 0,
                height: 0,
                opacity: lensOp,
                transform: `scale(${lensS})`,
              }}
            >
              {/* lòng kính Ø178 (vòng Ø190 stroke 12) — render lại card với offset âm */}
              <div
                style={{
                  position: "absolute",
                  left: -89,
                  top: -89,
                  width: 178,
                  height: 178,
                  borderRadius: "50%",
                  overflow: "hidden",
                  backgroundColor: C.surface,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 89 - (LENS_X - CARD_X) * ZOOM,
                    top: 89 - (lensY - CARD_Y) * ZOOM,
                    transform: `scale(${ZOOM})`,
                    transformOrigin: "0 0",
                  }}
                >
                  <CardBody his={his} />
                </div>
              </div>
              {/* vành kính + tay cầm capsule 130px nghiêng 45° dưới-phải + arc phản sáng */}
              <svg
                width={420}
                height={420}
                viewBox="0 0 420 420"
                style={{
                  position: "absolute",
                  left: -210,
                  top: -210,
                  overflow: "visible",
                }}
              >
                <g transform="rotate(45 210 210)">
                  <rect x={193} y={305} width={34} height={130} rx={17} fill={C.ink} />
                </g>
                <circle
                  cx={210}
                  cy={210}
                  r={95}
                  fill="none"
                  stroke={C.ink}
                  strokeWidth={12}
                />
                <path
                  d="M 146.5 180.5 A 70 70 0 0 1 180.5 146.5"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={9}
                  strokeLinecap="round"
                  opacity={0.85}
                />
              </svg>
            </div>
          ) : null}
        </>
      ) : null}
    </AbsoluteFill>
  );
};
