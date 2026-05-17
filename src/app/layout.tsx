import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MeetingFlow | 视频会议助手",
  description: "轻量级视频会议助手，覆盖会前准备、会后纪要和待办跟进。"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}

