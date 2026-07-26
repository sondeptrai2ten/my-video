import React from "react";
import { AbsoluteFill, Sequence } from "remotion";

/**
 * Mỗi chuyển cảnh fade-qua-nền dài 12f. Scene đứng sau một transition được
 * cộng thêm 12f "pre-roll" ở đầu sequence (chỉ hiện màu nền) để:
 *  - fade nằm đúng khoảng [điểm cắt − 12, điểm cắt] như spec;
 *  - f0 của nội dung scene rơi đúng frame tuyệt đối spec ghi;
 *  - tổng thời lượng composition giữ nguyên 4500f / 3540f.
 */
export const PREROLL = 12;

export const SceneShell: React.FC<{
  bg: string;
  /** false cho scene đầu tiên của composition / nhịp đầu của chuỗi lồng nhau */
  preroll?: boolean;
  children?: React.ReactNode;
}> = ({ bg, preroll = true, children }) => (
  <AbsoluteFill style={{ backgroundColor: bg }}>
    {preroll ? (
      <Sequence from={PREROLL} name="content">
        {children}
      </Sequence>
    ) : (
      children
    )}
  </AbsoluteFill>
);
