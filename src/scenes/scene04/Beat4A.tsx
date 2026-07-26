import React from "react";
import {
  AbsoluteFill,
  interpolateColors,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  C,
  EASE_IN,
  FONT,
  MONO,
  POP_SPRING,
  ramp,
  rampV,
} from "../../theme";
import { IcCheckCircle } from "../../icons";

/**
 * Nhịp 4A — BLOCKCHAIN (spec SCENE 4 §4A, frame spec 150–870).
 * OFFSET cục bộ = 150: useCurrentFrame() trả về (frame spec − 150) — mọi mốc
 * trong file viết theo frame spec rồi quy đổi qua L().
 *
 * Component nội dung thuần: nền `bg`, audio và fade chuyển nhịp do
 * Scene04.tsx đảm nhiệm.
 */
const OFF = 150;
const L = (specF: number): number => specF - OFF;
const LINEAR = (t: number): number => t;

/* ------------------------------------------------------------------ */
/* Art dùng chung                                                      */
/* ------------------------------------------------------------------ */

/**
 * Lập phương isometric [TỰ THIẾT KẾ theo assets/scene04_2.jpg]: fill `orange`,
 * mặt phải tối `orangeDark`, viền `navy` 4px. `a` = cạnh hình học → bbox
 * √3·a × 2a (chain a=98 → ngang ≈170px; tường a=80 → cao đúng 160px để 3
 * khối xếp khít các mốc y 810/650/490 của spec).
 */
const CUBE_PAD = 3; // đệm quanh viewBox cho nét viền 4px
const IsoCube: React.FC<{ a: number }> = ({ a }) => {
  const w = Math.sqrt(3) * a;
  const h = 2 * a;
  return (
    <svg
      width={w + 2 * CUBE_PAD}
      height={h + 2 * CUBE_PAD}
      viewBox={`${-CUBE_PAD} ${-CUBE_PAD} ${w + 2 * CUBE_PAD} ${h + 2 * CUBE_PAD}`}
      style={{ display: "block" }}
    >
      <g stroke={C.navy} strokeWidth={4} strokeLinejoin="round">
        <path d={`M${w / 2} 0 L${w} ${a / 2} L${w / 2} ${a} L0 ${a / 2} Z`} fill={C.orange} />
        <path d={`M0 ${a / 2} L${w / 2} ${a} L${w / 2} ${h} L0 ${1.5 * a} Z`} fill={C.orange} />
        <path d={`M${w} ${a / 2} L${w / 2} ${a} L${w / 2} ${h} L${w} ${1.5 * a} Z`} fill={C.orangeDark} />
      </g>
    </svg>
  );
};

/**
 * Mắt xích nối khối: 2 ellipse lồng nhau, stroke 8px.
 * `draw` 0→1 = trim path (pathLength + dashoffset); `gap` = tách hở (px);
 * `color` = màu stroke (navy → red khi giả mạo).
 */
const ChainLink: React.FC<{ draw: number; gap: number; color: string }> = ({
  draw,
  gap,
  color,
}) => (
  <svg width={92} height={52} viewBox="0 0 92 52" style={{ display: "block" }}>
    {[-1, 1].map((side) => (
      <ellipse
        key={side}
        cx={46 + side * 18}
        cy={26}
        rx={20}
        ry={13}
        transform={`translate(${(side * gap) / 2} 0)`}
        pathLength={1}
        fill="none"
        stroke={color}
        strokeWidth={8}
        strokeLinecap="round"
        strokeDasharray={1}
        strokeDashoffset={1 - draw}
      />
    ))}
  </svg>
);

/* ------------------------------------------------------------------ */
/* Cột phải — chuỗi khối (tâm cụm ≈ x1430, y480)                        */
/* ------------------------------------------------------------------ */

const CHAIN_CX = 1430;
const CUBE_CY = 460; // tâm lập phương; cộng nhãn bên dưới → tâm cụm ≈ y480
const SPACING = 235; // khoảng cách tâm 2 khối kề nhau

const CHAIN_BLOCKS = [
  { hash: "Hash: 9f2c…", prev: "Prev: 0000…", at: L(195) },
  { hash: "Hash: 4b81…", prev: "Prev: 9f2c…", at: L(225) },
  { hash: "Hash: c7d3…", prev: "Prev: 4b81…", at: L(255) },
] as const;

const Chain: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Demo giả mạo (spec f405–495, hồi phục 12f từ f495)
  const tamper = ramp(f, L(405), L(405) + 8) * (1 - ramp(f, L(495), L(495) + 12));
  // Khối 2 rung x ±6px — 6 chu kỳ 12f (spec f405–477)
  const quakeX =
    f >= L(405) && f <= L(477)
      ? 6 * Math.sin((2 * Math.PI * (f - L(405))) / 12)
      : 0;
  const chipPop = spring({ frame: f - L(435), fps, config: POP_SPRING });

  return (
    <>
      {/* Mắt xích (vẽ dưới khối) — draw 12f ngay khi khối kế tiếp pop */}
      <div style={{ position: "absolute", left: CHAIN_CX - SPACING / 2 - 46, top: CUBE_CY - 26 }}>
        <ChainLink draw={ramp(f, L(225), L(225) + 12)} gap={0} color={C.navy} />
      </div>
      <div style={{ position: "absolute", left: CHAIN_CX + SPACING / 2 - 46, top: CUBE_CY - 26 }}>
        <ChainLink
          draw={ramp(f, L(255), L(255) + 12)}
          gap={20 * tamper}
          color={interpolateColors(tamper, [0, 1], [C.navy, C.red])}
        />
      </div>

      {/* 3 khối + nhãn mono — pop tại spec f195/225/255 */}
      {CHAIN_BLOCKS.map((b, i) => {
        const pop = spring({ frame: f - b.at, fps, config: POP_SPRING });
        const tampered = i === 1;
        return (
          <div
            key={b.hash}
            style={{
              position: "absolute",
              left: CHAIN_CX + (i - 1) * SPACING - 100,
              top: CUBE_CY - 98 - CUBE_PAD,
              width: 200,
              translate: `${tampered ? quakeX : 0}px 0px`,
              scale: String(pop),
            }}
          >
            <div style={{ display: "flex", justifyContent: "center" }}>
              <IsoCube a={98} />
            </div>
            <div
              style={{
                marginTop: 10,
                textAlign: "center",
                fontFamily: MONO,
                fontSize: 20,
                color: tampered
                  ? interpolateColors(tamper, [0, 1], [C.ink, C.red])
                  : C.ink,
                textDecoration: tampered && tamper > 0.3 ? "line-through" : "none",
              }}
            >
              {b.hash}
            </div>
            <div
              style={{
                marginTop: 2,
                textAlign: "center",
                fontFamily: MONO,
                fontSize: 16,
                color: C.muted,
              }}
            >
              {b.prev}
            </div>
          </div>
        );
      })}

      {/* Chip đỏ "SAI LỆCH — BỊ PHÁT HIỆN" pop trên khối 3 (spec f435) */}
      <div
        style={{
          position: "absolute",
          left: CHAIN_CX + SPACING - 160,
          top: 296,
          width: 320,
          textAlign: "center",
          scale: String(chipPop),
          opacity: 1 - ramp(f, L(495), L(495) + 12),
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: C.red,
            color: C.surface,
            fontSize: 18,
            fontWeight: 700,
            padding: "7px 18px",
            borderRadius: 999,
            whiteSpace: "nowrap",
          }}
        >
          SAI LỆCH — BỊ PHÁT HIỆN
        </div>
      </div>
    </>
  );
};

/* ------------------------------------------------------------------ */
/* Cột trái — header + bullets                                         */
/* ------------------------------------------------------------------ */

const Header: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: 96,
        top: 96,
        opacity: ramp(f, L(150), L(150) + 18),
        translate: `0px ${rampV(f, L(150), L(150) + 18, 40, 0)}px`,
      }}
    >
      <div
        style={{
          display: "inline-block",
          backgroundColor: C.indigo,
          color: C.surface,
          fontSize: 22,
          fontWeight: 700,
          padding: "8px 22px",
          borderRadius: 999,
        }}
      >
        GIẢI PHÁP 1
      </div>
      <div style={{ fontSize: 64, fontWeight: 800, color: C.navy, lineHeight: 1.1, marginTop: 14 }}>
        BLOCKCHAIN
      </div>
      <div style={{ fontSize: 30, fontWeight: 500, color: C.muted, marginTop: 8 }}>
        Sổ dữ liệu minh bạch mọi thu/chi
      </div>
    </div>
  );
};

/** Dòng vào: translateX −40→0 + opacity 15f easeOut kể từ frame `at`. */
const Reveal: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        opacity: ramp(f, at, at + 15),
        translate: `${rampV(f, at, at + 15, -40, 0)}px 0px`,
      }}
    >
      {children}
    </div>
  );
};

type Bullet = {
  at: number;
  head: string;
  /** 30px chuẩn; B2 dài → thu 28px để không tràn cột (spec cho phép). */
  headSize: number;
  subAt: number;
  subs: readonly [string, string];
};

const BULLETS: readonly Bullet[] = [
  {
    at: L(210),
    head: "Công khai từng khoản thu — chi quỹ bảo trì",
    headSize: 30,
    subAt: L(238),
    subs: [
      "Số tiền · nhà thầu · mục đích — kèm chứng từ gốc thật",
      "cư dân tải về được, không dùng bản bôi/che",
    ],
  },
  {
    at: L(375),
    head: "Neo lên blockchain riêng — Hyperledger Besu, đồng thuận QBFT",
    headSize: 28,
    subAt: L(403),
    subs: [
      "Mỗi đề xuất chi & thanh toán ghi bằng mã băm liên kết chuỗi —",
      "sửa một mắt xích, cả chuỗi phía sau lệch và bị phát hiện",
    ],
  },
  {
    at: L(540),
    head: "Cư dân tự kiểm chứng",
    headSize: 30,
    subAt: L(568),
    subs: [
      "Tính lại mã băm SHA-256, đối chiếu số dư quỹ — sửa sai kiểu cộng dồn",
      "(đảo + thay thế bút toán, ghi rõ lý do), không bao giờ xóa bản gốc",
    ],
  },
];

const SUB_STYLE: React.CSSProperties = {
  fontSize: 24,
  fontWeight: 500,
  color: C.muted,
  lineHeight: 1.45,
};

const Bullets: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 44 }}>
    {BULLETS.map((b) => (
      <div key={b.at}>
        <Reveal at={b.at}>
          <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
            <div style={{ flex: "none", paddingTop: 3 }}>
              <IcCheckCircle size={34} />
            </div>
            <div style={{ fontSize: b.headSize, fontWeight: 700, color: C.ink, lineHeight: 1.3 }}>
              {b.head}
            </div>
          </div>
        </Reveal>
        {/* Sub tách 2 dòng thủ công — dòng 2 vào +15f sau dòng 1 */}
        <div style={{ marginLeft: 50, marginTop: 10 }}>
          <Reveal at={b.subAt}>
            <div style={SUB_STYLE}>{b.subs[0]}</div>
          </Reveal>
          <Reveal at={b.subAt + 15}>
            <div style={{ ...SUB_STYLE, marginTop: 4 }}>{b.subs[1]}</div>
          </Reveal>
        </div>
      </div>
    ))}
  </div>
);

/* ------------------------------------------------------------------ */
/* Mini-scene tên trộm (spec f660–870)                                 */
/* ------------------------------------------------------------------ */

/**
 * Folder "DỮ LIỆU CƯ DÂN" [TỰ THIẾT KẾ theo assets/scene04_4.jpg]: thân sau
 * `folderYellowDark` + tab trên trái, tờ giấy trắng ló ~12px, nắp trước
 * `folderYellow` bo ~20 hơi xòe. Cao 260px.
 */
const Folder: React.FC = () => (
  <svg width={312} height={260} viewBox="0 0 312 260" style={{ display: "block" }}>
    <path
      d="M20 258 V46 Q20 30 36 30 H98 Q110 30 116 40 L124 54 H266 Q282 54 282 70 V258 Z"
      fill={C.folderYellowDark}
    />
    <rect x={52} y={90} width={204} height={160} rx={10} fill={C.surface} stroke={C.border} strokeWidth={2} />
    {/* nắp trước: polygon + stroke cùng màu 36px (linejoin round) → bo góc ≈20 */}
    <path
      d="M58 240 L82 124 L282 116 L240 240 Z"
      fill={C.folderYellow}
      stroke={C.folderYellow}
      strokeWidth={36}
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Tên trộm [TỰ THIẾT KẾ theo assets/scene04_3.jpg]: silhouette `ink` cao
 * 300px — đầu tròn ~70px + mũ len tròn, băng che mắt `darkBg` + 2 mắt trắng
 * 12px, thân khom về trước ~15°, tay vươn về trước (hướng đi — bên trái),
 * chân capsule. `headShake` = góc lắc đầu (xoay quanh cổ).
 */
const Thief: React.FC<{ headShake: number }> = ({ headShake }) => (
  <svg width={200} height={300} viewBox="0 0 200 300" style={{ display: "block" }}>
    {/* thân khom ~15° */}
    <line x1={97} y1={104} x2={122} y2={192} stroke={C.ink} strokeWidth={62} strokeLinecap="round" />
    {/* 2 tay vươn về trước */}
    <line x1={92} y1={112} x2={22} y2={140} stroke={C.ink} strokeWidth={24} strokeLinecap="round" />
    <line x1={102} y1={124} x2={42} y2={176} stroke={C.ink} strokeWidth={24} strokeLinecap="round" />
    {/* chân capsule */}
    <path d="M116 190 L84 242 L66 282" stroke={C.ink} strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M128 190 L156 244 L146 284" stroke={C.ink} strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    {/* đầu (nhóm xoay quanh cổ khi lắc) */}
    <g transform={`rotate(${headShake} 98 94)`}>
      <circle cx={96} cy={56} r={35} fill={C.ink} />
      {/* mũ len tròn */}
      <path d="M60 52 A36 36 0 0 1 132 52 Z" fill={C.darkBg} />
      <line x1={58} y1={57} x2={134} y2={57} stroke={C.darkBg} strokeWidth={10} strokeLinecap="round" />
      {/* băng che mắt + 2 mắt trắng 12px (nhìn về bên trái) */}
      <line x1={62} y1={66} x2={131} y2={62} stroke={C.darkBg} strokeWidth={18} strokeLinecap="round" />
      <circle cx={74} cy={65} r={6} fill={C.surface} />
      <circle cx={95} cy={63} r={6} fill={C.surface} />
    </g>
  </svg>
);

/* ------------------------------------------------------------------ */
/* Nhịp 4A                                                             */
/* ------------------------------------------------------------------ */

/**
 * Tường khối: mốc y 810/650/490 của spec hiểu là TÂM mỗi khối (khối cao
 * 160px → xếp khít, chân tường y=890 ≈ ground-line chung của video; nếu
 * hiểu là đỉnh khối thì chân tường 970 sẽ đè caption "giữa dưới" f795).
 */
const WALL_X = 940; // tâm x tường khối
const WALL_A = 80; // cạnh hình học khối tường → cao 160px, xếp khít 3 mốc y
const WALL_GROUND = 890; // chân tường = 810 + 160/2
const WALL_DROPS = [
  { at: L(750), yEnd: 810 },
  { at: L(768), yEnd: 650 },
  { at: L(786), yEnd: 490 },
] as const;
const FALL_DUR = 8; // rơi nhanh kiểu trọng lực (easeIn)

export const Beat4A: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Bullets (và cụm chain — xem ghi chú sai lệch) mờ còn 0.15 (spec 660–678)
  const dim = rampV(f, L(660), L(678), 1, 0.15);

  // Rung camera y ±4px 6f tại thời điểm mỗi khối tường chạm đất
  const quake = (impactAt: number): number => {
    if (f < impactAt || f > impactAt + 6) {
      return 0;
    }
    const u = (f - impactAt) / 6;
    return 4 * Math.sin(2 * Math.PI * u) * (1 - u);
  };
  const shakeY = WALL_DROPS.reduce((acc, d) => acc + quake(d.at + FALL_DUR), 0);

  // Tên trộm: lẻn vào (linear + bob) → nhòm 10° → bật lùi + lắc đầu ±8°×2
  const thiefX =
    rampV(f, L(672), L(732), 850, 0, LINEAR) + rampV(f, L(798), L(822), 0, 170);
  const thiefBob =
    f >= L(672) && f <= L(732)
      ? 4 * Math.sin((2 * Math.PI * (f - L(672))) / 12)
      : 0;
  const thiefLean = -10 * (ramp(f, L(732), L(750)) - ramp(f, L(798), L(810)));
  const headShake =
    f >= L(798) && f <= L(822)
      ? 8 * Math.sin((2 * Math.PI * (f - L(798))) / 12)
      : 0;
  const xMarkPop = spring({ frame: f - L(816), fps, config: POP_SPRING });

  return (
    <AbsoluteFill style={{ fontFamily: FONT, translate: `0px ${shakeY}px` }}>
      <Header />

      {/* Cột trái 58% — bullets (tới x≈1110) */}
      <div style={{ position: "absolute", left: 96, top: 336, width: 1014, opacity: dim }}>
        <Bullets />
      </div>

      {/* Cột phải 42% — hình chain */}
      <div style={{ opacity: dim }}>
        <Chain />
      </div>

      {/* ---- Mini-scene tên trộm (spec f660–870) ---- */}

      {/* Folder dữ liệu cư dân: x −300→560 + fade (spec 660–690), đáy ≈610 */}
      <div
        style={{
          position: "absolute",
          left: 560 - 156,
          top: 350,
          opacity: ramp(f, L(660), L(690)),
          translate: `${rampV(f, L(660), L(690), -860, 0)}px 0px`,
        }}
      >
        <Folder />
        <div style={{ marginTop: 16, textAlign: "center" }}>
          <div
            style={{
              display: "inline-block",
              backgroundColor: C.navy,
              color: C.surface,
              fontSize: 24,
              fontWeight: 700,
              padding: "8px 24px",
              borderRadius: 999,
            }}
          >
            DỮ LIỆU CƯ DÂN
          </div>
        </div>
      </div>

      {/* Tường 3 khối cam rơi xếp chồng tại x≈940 (spec f750/768/786) */}
      {WALL_DROPS.map((d) => (
        <div
          key={d.yEnd}
          style={{
            position: "absolute",
            left: WALL_X - (Math.sqrt(3) * WALL_A) / 2 - CUBE_PAD,
            top: -(WALL_A + CUBE_PAD), // neo tâm khối vào giá trị y của spec
            translate: `0px ${rampV(f, d.at, d.at + FALL_DUR, -300, d.yEnd, EASE_IN)}px`,
          }}
        >
          <IsoCube a={WALL_A} />
        </div>
      ))}

      {/* Tên trộm: x 2100→1250 (672–732) → nhòm (732–750) → bật lùi →1420 */}
      <div
        style={{
          position: "absolute",
          left: 1250 - 100,
          top: WALL_GROUND - 300, // đứng cùng mặt đất với chân tường
          width: 200,
          height: 300,
          translate: `${thiefX}px ${thiefBob}px`,
          rotate: `${thiefLean}deg`,
          transformOrigin: "50% 100%",
        }}
      >
        <Thief headShake={headShake} />
        {/* Dấu ✕ đỏ 70px pop trên đầu (spec f816) */}
        <div style={{ position: "absolute", left: 62, top: -84, scale: String(xMarkPop) }}>
          <svg width={70} height={70} viewBox="0 0 70 70" style={{ display: "block" }}>
            <path d="M14 14 L56 56 M56 14 L14 56" stroke={C.red} strokeWidth={13} strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* Caption giữa dưới (spec f795, fade) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 930,
          textAlign: "center",
          fontSize: 28,
          fontWeight: 700,
          color: C.navy,
          opacity: ramp(f, L(795), L(795) + 18),
        }}
      >
        Chặn đứng bởi sự chắc chắn của chuỗi khối
      </div>
    </AbsoluteFill>
  );
};
