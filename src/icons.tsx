import React from "react";
import { C } from "./theme";

/**
 * Bộ icon stroke dùng chung — quy ước spec §2: stroke 2.5–3px round-cap màu
 * `indigo` trong đĩa tròn `surfaceMuted`. Icon vẽ trên viewBox 24×24; đặt
 * trong <IconDisc> icon chiếm ~55% đĩa → nét ~2.6–3px với đĩa 56–64px.
 */
export type IconProps = { size?: number; color?: string; sw?: number };
export type IconComponent = React.FC<IconProps>;

const Svg: React.FC<IconProps & { children: React.ReactNode }> = ({
  size = 24,
  color = C.indigo,
  sw = 2,
  children,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={sw}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ display: "block" }}
  >
    {children}
  </svg>
);

/** Đĩa tròn nền surfaceMuted chứa icon (chuẩn spec). */
export const IconDisc: React.FC<{
  size: number;
  icon: IconComponent;
  bg?: string;
  color?: string;
  iconRatio?: number;
  sw?: number;
}> = ({
  size,
  icon: Icon,
  bg = C.surfaceMuted,
  color = C.indigo,
  iconRatio = 0.55,
  sw = 2,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      backgroundColor: bg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flex: "none",
    }}
  >
    <Icon size={size * iconRatio} color={color} sw={sw} />
  </div>
);

/* ---------- Scene 3 ---------- */

/** Mắt gạch chéo — "Thiếu minh bạch trong quản lý thu — chi" */
export const IcEyeOff: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M3 12c2.2-4 5.2-6 9-6s6.8 2 9 6c-2.2 4-5.2 6-9 6s-6.8-2-9-6Z" />
    <circle cx="12" cy="12" r="2.6" />
    <path d="M4.5 20 19.5 4" />
  </Svg>
);

/** Đồng hồ cát — "Vận hành chưa tốt…" */
export const IcHourglass: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M6.5 3h11M6.5 21h11" />
    <path d="M8 3v3.2c0 2.6 4 3.2 4 5.8 0 2.6-4 3.2-4 5.8V21" />
    <path d="M16 3v3.2c0 2.6-4 3.2-4 5.8 0 2.6 4 3.2 4 5.8V21" />
  </Svg>
);

/** Loa + mũi tên một chiều — "Cơ chế phản ánh một chiều…" */
export const IcMegaphoneOneWay: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M2.5 10v4h2.8l5.7 3.8V6.2L5.3 10H2.5Z" />
    <path d="M14.5 12h6" />
    <path d="M18 9.5 20.5 12 18 14.5" />
  </Svg>
);

/** Chồng giấy tờ — "Thủ tục và dịch vụ rườm rà…" */
export const IcPapers: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M8 6V4.5A1.5 1.5 0 0 1 9.5 3h9A1.5 1.5 0 0 1 20 4.5V16" />
    <rect x="4" y="6" width="12.5" height="15" rx="1.5" />
    <path d="M7 10.5h6.5M7 14h6.5M7 17.5h4" />
  </Svg>
);

/* ---------- Scene 5 — chip tiêu chí ---------- */

/** Tòa nhà */
export const IcBuilding: IconComponent = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="9" width="7" height="12" rx="0.8" />
    <rect x="13" y="3" width="7.5" height="18" rx="0.8" />
    <path d="M6 12.5h2M6 16h2M15.5 6.5h2.5M15.5 10h2.5M15.5 13.5h2.5M15.5 17h2.5" />
  </Svg>
);

/** Lịch */
export const IcCalendar: IconComponent = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
    <path d="M3.5 10h17M8 2.8V7M16 2.8V7" />
    <path d="M8 14.5h3M13 14.5h3M8 17.5h3" />
  </Svg>
);

/** Nhóm người + check — "Đã có ban quản trị/đại diện cư dân" */
export const IcPeopleCheck: IconComponent = (p) => (
  <Svg {...p}>
    <circle cx="9" cy="7.5" r="3.2" />
    <path d="M3.5 20c.6-3.6 2.7-5.5 5.5-5.5 1.3 0 2.5.4 3.4 1.2" />
    <circle cx="17.5" cy="16.5" r="4" />
    <path d="m15.8 16.6 1.3 1.3 2.4-2.7" />
  </Svg>
);

/** Viên kim cương — "Trung cấp — cao cấp" */
export const IcDiamond: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M7.5 4h9l4 5.5L12 20.5 3.5 9.5 7.5 4Z" />
    <path d="M3.5 9.5h17M9.5 4l2.5 5.5L14.5 4M12 20.5 9.5 9.5M12 20.5l2.5-11" />
  </Svg>
);

/** Chuông cảnh báo — "Đang bức xúc quỹ bảo trì/phí quản lý chung" */
export const IcBellAlert: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M12 3.5a5.5 5.5 0 0 1 5.5 5.5v3.6l1.7 2.9H4.8l1.7-2.9V9A5.5 5.5 0 0 1 12 3.5Z" />
    <path d="M10 18.5a2 2 0 0 0 4 0" />
    <path d="m19.8 4.6 1.6-1.1M20.9 7.3l1.9-.4" />
  </Svg>
);

/* ---------- Scene 6 — tính năng ---------- */

/** Bút + tài liệu — khiếu nại/tạo yêu cầu */
export const IcPenDoc: IconComponent = (p) => (
  <Svg {...p}>
    <rect x="4" y="3" width="12" height="18" rx="2" />
    <path d="M7.5 8h5M7.5 12h5M7.5 16h2.5" />
    <path d="m13.5 17.8 6.2-6.2 2 2-6.2 6.2-2.7.7.7-2.7Z" />
  </Svg>
);

/** Bot chat — AI trả lời */
export const IcBot: IconComponent = (p) => (
  <Svg {...p}>
    <rect x="4.5" y="8" width="15" height="10.5" rx="3" />
    <path d="M12 8V5.4" />
    <circle cx="12" cy="4.2" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="9" cy="13.2" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="15" cy="13.2" r="1.3" fill="currentColor" stroke="none" />
    <path d="M2.5 12v3M21.5 12v3" />
  </Svg>
);

/** Biểu đồ cột — minh bạch thu chi */
export const IcBarChart: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M4 20.5h16" />
    <rect x="6" y="12" width="3.4" height="8.5" rx="0.7" />
    <rect x="10.8" y="8" width="3.4" height="12.5" rx="0.7" />
    <rect x="15.6" y="4.5" width="3.4" height="16" rx="0.7" />
  </Svg>
);

/** Khối lập phương + mắt xích — chứng từ neo blockchain */
export const IcCubeLink: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M8 3 12.5 5.5v5L8 13 3.5 10.5v-5L8 3Z" />
    <path d="M3.5 5.5 8 8l4.5-2.5M8 8v5" />
    <ellipse cx="14.8" cy="17.4" rx="3" ry="2.1" transform="rotate(-35 14.8 17.4)" />
    <ellipse cx="18.6" cy="14.7" rx="3" ry="2.1" transform="rotate(-35 18.6 14.7)" />
  </Svg>
);

/** Phễu — lọc khiếu nại trùng lặp */
export const IcFunnel: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M4 4.5h16l-6.2 7.4v6.3l-3.6 2v-8.3L4 4.5Z" />
  </Svg>
);

/** Khiên + check — cơ sở bằng chứng */
export const IcShieldCheck: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M12 3l7 2.8v5.4c0 4.6-3 7.6-7 9.3-4-1.7-7-4.7-7-9.3V5.8L12 3Z" />
    <path d="m9 11.8 2.2 2.2 3.8-4.4" />
  </Svg>
);

/** Nhóm người + chuông — tiết kiệm nhân lực/gửi thông báo */
export const IcPeopleBell: IconComponent = (p) => (
  <Svg {...p}>
    <circle cx="9" cy="7.5" r="3.2" />
    <path d="M3 20c.6-3.6 2.8-5.5 6-5.5 1.4 0 2.6.4 3.6 1.1" />
    <path d="M17.5 12.5a3.2 3.2 0 0 1 3.2 3.2v1.8l1 1.6h-8.4l1-1.6v-1.8a3.2 3.2 0 0 1 3.2-3.2Z" />
    <path d="M16.4 20.3a1.2 1.2 0 0 0 2.2 0" />
  </Svg>
);

/** Camera + biển số — quét biển số xe */
export const IcCameraPlate: IconComponent = (p) => (
  <Svg {...p}>
    <rect x="3" y="6.5" width="18" height="11" rx="2" />
    <path d="M8.5 6.5 10 4.5h4l1.5 2" />
    <circle cx="12" cy="12" r="3.2" />
    <rect x="7.5" y="19" width="9" height="2.8" rx="0.8" />
    <path d="M9.6 20.4h1.6M12.8 20.4h1.6" />
  </Svg>
);

/* ---------- Scene 7 — workflow ---------- */

/** Điện thoại + dấu chấm than — Báo cáo */
export const IcPhoneAlert: IconComponent = (p) => (
  <Svg {...p}>
    <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
    <path d="M10.5 5h3" />
    <path d="M12 9v4.2" />
    <circle cx="12" cy="16.3" r="1.1" fill="currentColor" stroke="none" />
  </Svg>
);

/** Cờ-lê — Công việc (cũng dùng cho card "báo sự cố" trong mockup phone) */
export const IcWrench: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </Svg>
);

/** Tài liệu + dấu mộc — Công bố đề xuất */
export const IcDocStamp: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M6.5 3H15l3.5 3.5V19a1.5 1.5 0 0 1-1.5 1.5h-5.5" />
    <path d="M15 3v3.5h3.5" />
    <path d="M10 8.5h5M12 12h3" />
    <circle cx="7" cy="15.8" r="2.8" />
    <path d="M4 21.5h6" />
  </Svg>
);

/** Tờ tiền + check — Thanh toán */
export const IcMoneyCheck: IconComponent = (p) => (
  <Svg {...p}>
    <rect x="2.5" y="6" width="16" height="11" rx="2" />
    <circle cx="10.5" cy="11.5" r="2.6" />
    <circle cx="17.8" cy="17.2" r="3.6" />
    <path d="m16.3 17.3 1.1 1.1 2-2.3" />
  </Svg>
);

/** Sổ + khiên check — Công bố (Sổ Minh Bạch) */
export const IcLedgerShield: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h8v13H7a2.5 2.5 0 0 0-2.5 2.5V5.5Z" />
    <path d="M4.5 18.5A2.5 2.5 0 0 1 7 16h8" />
    <path d="M18.2 10.5l3.3 1.3v2.1c0 2.2-1.4 3.7-3.3 4.5-1.9-.8-3.3-2.3-3.3-4.5v-2.1l3.3-1.3Z" />
    <path d="m17 13.9.9.9 1.6-1.9" />
  </Svg>
);

/* ---------- Scene 8 / 9 ---------- */

/** Đồng hồ — chip thời gian lộ trình */
export const IcClock: IconComponent = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Svg>
);

/** Cúp + mũ tốt nghiệp — kênh cuộc thi/trường đại học */
export const IcTrophyGrad: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M8 5.5h8v4.5a4 4 0 0 1-8 0V5.5Z" />
    <path d="M8 6.5H5.5a2.6 2.6 0 0 0 2.7 3.4M16 6.5h2.5a2.6 2.6 0 0 1-2.7 3.4" />
    <path d="M12 14v3M9 20.5h6M10.2 17h3.6" />
    <path d="m14.5 3 3.7-1.2L21.9 3l-3.7 1.2L14.5 3Z" />
    <path d="M21 3.4v1.8" />
  </Svg>
);

/** Màn hình thang máy (khung + người) */
export const IcElevatorScreen: IconComponent = (p) => (
  <Svg {...p}>
    <rect x="5" y="3" width="14" height="17.5" rx="2" />
    <circle cx="12" cy="9.2" r="2" />
    <path d="M8.8 16.5c.4-2.2 1.6-3.3 3.2-3.3s2.8 1.1 3.2 3.3" />
  </Svg>
);

/** Bong bóng chat nhóm (FB/Zalo) */
export const IcChatGroup: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M13.5 3.5h-8a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2H6v3l3.4-3h4.1a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2Z" />
    <path d="M17 8.5h1.5a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H18v3l-3.4-3h-4.2" />
    <path d="M7.5 7.5h4" />
  </Svg>
);

/* ---------- Dùng chung 4A/4B ---------- */

/** Check tròn đặc màu indigo — đầu dòng bullet giải pháp */
export const IcCheckCircle: React.FC<IconProps> = ({
  size = 24,
  color = C.indigo,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block" }}>
    <circle cx="12" cy="12" r="10" fill={color} />
    <path
      d="m7.4 12.3 3 3 6.2-7"
      fill="none"
      stroke="#ffffff"
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
