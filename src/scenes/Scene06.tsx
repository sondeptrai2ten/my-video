import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { SceneShell } from "../shell";
import { Sfx, type Cue } from "../sfx";
import { C, FONT, ramp, rampV } from "../theme";
import {
  IcBarChart,
  IcBot,
  IcCameraPlate,
  IcCubeLink,
  IcFunnel,
  IconDisc,
  IcPenDoc,
  IcPeopleBell,
  IcShieldCheck,
  IcWrench,
  type IconComponent,
} from "../icons";

/**
 * SCENE 6 — Giới thiệu app "Làm tổ" (720f | spec/animation-spec.md dòng 319–345).
 * Scene ĐẦU của Phan2 → preroll={false}, useCurrentFrame() = frame spec.
 * Whoosh chuyển cảnh f708 do Phan2 phát tập trung — scene KHÔNG tự phát.
 *
 * Ngân sách dọc (chống tràn đáy, khung 1080):
 *  - Phone 300×600 tâm y=400 (spec ≈430 — nâng lên 400) → đáy 700.
 *  - Nhãn top 702 (chữ 34/1.15 ≈39px + gạch 5px) → đáy ≈751.
 *  - 4 dòng: top 760, pitch TRÁI 66 (spec 72 — nén, được phép), chữ 24px/1.3
 *    → dòng 2 dòng cao ≈62px; dòng cuối trái: 760+3×66+62 ≈ 1020 ✓.
 *    Pitch PHẢI giữ 72 (dòng cuối 1 dòng: 760+3×72+~54 ≈ 1014 ✓).
 */

/* ---------- Hằng layout ---------- */
const PHONE_CX = 430;
const PHONE_CY = 400; // spec ghi ≈430 — hạ tâm lên 400 để cột trái không tràn đáy
const PHONE_W = 300;
const PHONE_H = 600;

const DESK_CX = 1490;
const DESK_CY = 400; // tâm MÀN 560×350 (chân trụ + đế nối tiếp bên dưới)
const DESK_W = 560;
const DESK_H = 350;

const LABEL_TOP = 702;
const ROWS_TOP = 760;
const PITCH_LEFT = 66; // spec 72 — nén còn 66 để né đáy (spec cho phép ~66)
const PITCH_RIGHT = 72; // đúng spec — cột phải đủ chỗ
const COL_LEFT_X = 180; // cột chữ trái x 180–880
const COL_RIGHT_X = 1060; // cột chữ phải x 1060–1760
const COL_W = 700;
const DISC = 44;
const ROW_GAP = 20;
const FEAT_FS = 24;
const FEAT_LH = 1.3; // body chuẩn 1.45 — nén trong danh sách để chống tràn đáy

type Feat = { at: number; icon: IconComponent; text: string };

// Nguyên văn kịch bản — KHÔNG sửa chữ
const LEFT_FEATS: readonly Feat[] = [
  {
    at: 120,
    icon: IcPenDoc,
    text: "Khiếu nại/tạo yêu cầu qua app, theo dõi trực tiếp trạng thái",
  },
  {
    at: 186,
    icon: IcBot,
    text: "AI trả lời các báo cáo/khiếu nại đơn giản, có câu trả lời sẵn",
  },
  {
    at: 252,
    icon: IcBarChart,
    text: "Minh bạch hóa thu chi bằng biểu đồ trực quan",
  },
  {
    at: 318,
    icon: IcCubeLink,
    text: "Tự theo dõi các chứng từ/đơn giá được neo trên blockchain",
  },
];

const RIGHT_FEATS: readonly Feat[] = [
  { at: 420, icon: IcFunnel, text: "Lọc các khiếu nại/yêu cầu trùng lặp" },
  {
    at: 486,
    icon: IcShieldCheck,
    text: "Cơ sở bằng chứng tạo niềm tin cho cư dân",
  },
  {
    at: 552,
    icon: IcPeopleBell,
    text: "Tiết kiệm nhân lực trong giải quyết khiếu nại/gửi thông báo tới cư dân",
  },
  {
    at: 618,
    icon: IcCameraPlate,
    text: "Quét biển số xe thông minh, nâng chuẩn an ninh",
  },
];

// Audio cue spec (KHÔNG whoosh — Phan2 phát whoosh f708)
const CUES: readonly Cue[] = [
  ["ting", 10, 0.5],
  ["pop", 120, 0.45],
  ["pop", 186, 0.45],
  ["pop", 252, 0.45],
  ["pop", 318, 0.45],
  ["pop", 420, 0.45],
  ["pop", 486, 0.45],
  ["pop", 552, 0.45],
  ["pop", 618, 0.45],
];

/* ---------- Mảnh UI giả (thanh chữ, chấm) ---------- */

const FakeBar: React.FC<{
  w: number;
  h: number;
  color: string;
  opacity?: number;
}> = ({ w, h, color, opacity = 1 }) => (
  <div
    style={{
      width: w,
      height: h,
      borderRadius: h / 2,
      backgroundColor: color,
      opacity,
    }}
  />
);

/* ---------- Điện thoại mockup [TỰ THIẾT KẾ] ---------- */

const PhoneMock: React.FC = () => (
  <div
    style={{
      width: PHONE_W,
      height: PHONE_H,
      boxSizing: "border-box",
      border: `10px solid ${C.ink}`,
      borderRadius: 44,
      backgroundColor: C.ink,
    }}
  >
    {/* Màn hình app — token repo */}
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        borderRadius: 34,
        overflow: "hidden",
        backgroundColor: C.surfaceMuted,
      }}
    >
      {/* Header indigo 56px: chấm avatar + 2 vạch chữ trắng giả */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 56,
          backgroundColor: C.indigo,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 16,
            top: 26,
            width: 20,
            height: 20,
            borderRadius: "50%",
            backgroundColor: "#ffffff",
            opacity: 0.92,
          }}
        />
        <div style={{ position: "absolute", left: 46, top: 28 }}>
          <FakeBar w={76} h={8} color="#ffffff" opacity={0.95} />
        </div>
        <div style={{ position: "absolute", left: 46, top: 41 }}>
          <FakeBar w={46} h={5} color="#ffffff" opacity={0.55} />
        </div>
      </div>
      {/* Notch */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: 96,
          height: 20,
          backgroundColor: C.ink,
          borderRadius: "0 0 12px 12px",
        }}
      />
      {/* Card trắng "báo sự cố": cờ-lê + 2 thanh chữ giả C.border */}
      <div
        style={{
          position: "absolute",
          left: 16,
          right: 16,
          top: 76,
          height: 88,
          boxSizing: "border-box",
          backgroundColor: C.surface,
          borderRadius: 12,
          border: `1px solid ${C.border}`,
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "0 16px",
        }}
      >
        <IconDisc size={44} icon={IcWrench} />
        <div>
          <FakeBar w={122} h={10} color={C.border} />
          <div style={{ marginTop: 9 }}>
            <FakeBar w={84} h={8} color={C.border} opacity={0.8} />
          </div>
        </div>
      </div>
      {/* Card mini bar chart: 3 cột indigo + 1 cột orange */}
      <div
        style={{
          position: "absolute",
          left: 16,
          right: 16,
          top: 180,
          height: 290,
          boxSizing: "border-box",
          backgroundColor: C.surface,
          borderRadius: 12,
          border: `1px solid ${C.border}`,
        }}
      >
        <div style={{ position: "absolute", left: 18, top: 18 }}>
          <FakeBar w={110} h={9} color={C.border} />
        </div>
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 24,
            bottom: 24,
            height: 186,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          {[
            { h: 100, color: C.indigo },
            { h: 148, color: C.indigo },
            { h: 122, color: C.indigo },
            { h: 186, color: C.orange },
          ].map((b, i) => (
            <div
              key={i}
              style={{
                width: 32,
                height: b.h,
                backgroundColor: b.color,
                borderRadius: "6px 6px 0 0",
              }}
            />
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            left: 20,
            right: 20,
            bottom: 18,
            height: 2,
            backgroundColor: C.border,
          }}
        />
      </div>
      {/* Bottom bar 3 chấm */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 44,
          backgroundColor: C.surface,
          borderTop: `1px solid ${C.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 30,
        }}
      >
        {[C.border, C.indigo, C.border].map((color, i) => (
          <div
            key={i}
            style={{
              width: 9,
              height: 9,
              borderRadius: "50%",
              backgroundColor: color,
            }}
          />
        ))}
      </div>
    </div>
  </div>
);

/* ---------- Máy tính bàn mockup [TỰ THIẾT KẾ] ---------- */

const DesktopMock: React.FC = () => (
  <div
    style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
  >
    {/* Màn 560×350 */}
    <div
      style={{
        width: DESK_W,
        height: DESK_H,
        boxSizing: "border-box",
        border: `10px solid ${C.ink}`,
        borderRadius: 16,
        backgroundColor: C.ink,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: 6,
          overflow: "hidden",
          backgroundColor: C.surface,
        }}
      >
        {/* Sidebar indigo 110px — 3 icon vạch trắng */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 110,
            backgroundColor: C.indigo,
          }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 18,
                top: 26 + i * 36,
                display: "flex",
                alignItems: "center",
                gap: 8,
                opacity: i === 0 ? 1 : 0.55,
              }}
            >
              <div
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  backgroundColor: "#ffffff",
                }}
              />
              <FakeBar w={52} h={8} color="#ffffff" />
            </div>
          ))}
        </div>
        {/* Vùng bảng 3 hàng: thanh chữ giả + chip trạng thái */}
        {[
          { chipBg: C.successBg, chipFg: C.success },
          { chipBg: C.warningBg, chipFg: C.warning },
          { chipBg: C.surfaceMuted, chipFg: C.muted },
        ].map((r, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 134,
              right: 26,
              top: 22 + i * 52,
              height: 46,
              borderBottom: `1px solid ${C.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <FakeBar w={132} h={10} color={C.border} />
            <div
              style={{
                width: 66,
                height: 22,
                borderRadius: 999,
                backgroundColor: r.chipBg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FakeBar w={34} h={6} color={r.chipFg} opacity={0.75} />
            </div>
          </div>
        ))}
        {/* Donut chart mini góc phải: vòng indigo + cung orange */}
        <svg
          width={96}
          height={96}
          style={{ position: "absolute", right: 26, bottom: 22 }}
        >
          <circle
            cx={48}
            cy={48}
            r={32}
            fill="none"
            stroke={C.indigo}
            strokeWidth={16}
          />
          <circle
            cx={48}
            cy={48}
            r={32}
            fill="none"
            stroke={C.orange}
            strokeWidth={16}
            strokeDasharray={`${2 * Math.PI * 32 * 0.32} ${2 * Math.PI * 32}`}
            transform="rotate(-90 48 48)"
          />
        </svg>
      </div>
    </div>
    {/* Chân trụ + đế hình thang */}
    <div style={{ width: 46, height: 40, backgroundColor: C.ink }} />
    <div
      style={{
        width: 250,
        height: 22,
        backgroundColor: C.ink,
        clipPath: "polygon(20% 0, 80% 0, 100% 100%, 0 100%)",
      }}
    />
  </div>
);

/* ---------- Nhãn cột + gạch chân orange ---------- */

const SideLabel: React.FC<{
  cx: number;
  at: number; // fade at → at+24 (spec 60–84 / 360–384)
  text: string;
  lineW: number;
}> = ({ cx, at, text, lineW }) => {
  const frame = useCurrentFrame();
  const t = ramp(frame, at, at + 24);
  return (
    <div
      style={{
        position: "absolute",
        left: cx - 200,
        width: 400,
        top: LABEL_TOP,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: t,
      }}
    >
      <div
        style={{
          fontSize: 34,
          fontWeight: 700,
          color: C.ink,
          lineHeight: 1.15,
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
      <div
        style={{
          width: lineW,
          height: 5,
          borderRadius: 999,
          backgroundColor: C.orange,
          marginTop: 5,
          transform: `scaleX(${t})`,
        }}
      />
    </div>
  );
};

/* ---------- Dòng tính năng: IconDisc 44 + chữ 24/500, x −30→0 + fade 15f ---------- */

const FeatureRow: React.FC<{ x: number; y: number; feat: Feat }> = ({
  x,
  y,
  feat,
}) => {
  const frame = useCurrentFrame();
  const t = ramp(frame, feat.at, feat.at + 15);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: COL_W,
        display: "flex",
        alignItems: "flex-start",
        gap: ROW_GAP,
        opacity: t,
        transform: `translateX(${(t - 1) * 30}px)`,
      }}
    >
      {/* Đĩa căn giữa theo dòng chữ đầu */}
      <div style={{ marginTop: (FEAT_FS * FEAT_LH - DISC) / 2, flex: "none" }}>
        <IconDisc size={DISC} icon={feat.icon} />
      </div>
      <div
        style={{
          fontSize: FEAT_FS,
          fontWeight: 500,
          lineHeight: FEAT_LH,
          color: C.ink,
        }}
      >
        {feat.text}
      </div>
    </div>
  );
};

/* ---------- Nội dung scene ---------- */

const Content: React.FC = () => {
  const frame = useCurrentFrame();

  // Tiêu đề f0–30: y −30→0 + fade
  const titleT = ramp(frame, 0, 30);
  // Đường kẻ dọc mờ giữa màn: fade in từ f90
  const dividerT = ramp(frame, 90, 120);
  // Phone: tâm x −400→430 (f30–66, easeOut) → offset −830→0
  const phoneDx = rampV(frame, 30, 66, -(PHONE_CX + 400), 0);
  // Desktop: tâm x 2320→1490 (f330–366, easeOut, đối xứng phone) → offset +830→0
  const deskDx = rampV(frame, 330, 366, 1920 + 400 - DESK_CX, 0);

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {/* Đường kẻ dọc chia 2 nửa (x=960) */}
      <div
        style={{
          position: "absolute",
          left: 959,
          top: 180,
          width: 2,
          height: 840,
          backgroundColor: C.border,
          opacity: dividerT,
        }}
      />

      {/* Tiêu đề: mark 72px + chữ 44/800 navy, tâm hàng y≈110 */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 74,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 22,
          opacity: titleT,
          transform: `translateY(${(titleT - 1) * 30}px)`,
        }}
      >
        <Img
          src={staticFile("assets/brand/lamto-mark.png")}
          style={{ width: 72, height: 72 }}
        />
        <div
          style={{
            fontSize: 44,
            fontWeight: 800,
            color: C.navy,
            letterSpacing: "0.04em",
            whiteSpace: "nowrap",
          }}
        >
          {'GIỚI THIỆU APP "LÀM TỔ"'}
        </div>
      </div>

      {/* NỬA TRÁI — Cư dân */}
      <div
        style={{
          position: "absolute",
          left: PHONE_CX - PHONE_W / 2,
          top: PHONE_CY - PHONE_H / 2,
          transform: `translateX(${phoneDx}px)`,
        }}
      >
        <PhoneMock />
      </div>
      <SideLabel cx={PHONE_CX} at={60} text="Cư dân" lineW={96} />
      {LEFT_FEATS.map((feat, i) => (
        <FeatureRow
          key={feat.at}
          x={COL_LEFT_X}
          y={ROWS_TOP + i * PITCH_LEFT}
          feat={feat}
        />
      ))}

      {/* NỬA PHẢI — Ban quản lý */}
      <div
        style={{
          position: "absolute",
          left: DESK_CX - DESK_W / 2,
          top: DESK_CY - DESK_H / 2,
          transform: `translateX(${deskDx}px)`,
        }}
      >
        <DesktopMock />
      </div>
      <SideLabel cx={DESK_CX} at={360} text="Ban quản lý" lineW={150} />
      {RIGHT_FEATS.map((feat, i) => (
        <FeatureRow
          key={feat.at}
          x={COL_RIGHT_X}
          y={ROWS_TOP + i * PITCH_RIGHT}
          feat={feat}
        />
      ))}
    </AbsoluteFill>
  );
};

export const Scene06: React.FC = () => (
  <SceneShell bg={C.bg} preroll={false}>
    <Content />
    <Sfx cues={CUES} />
  </SceneShell>
);
