import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "匿名聊 | 真实有趣的匿名社交平台",
  description: "匿名随机聊天、漂流瓶、盲盒交友、寻人区 - 安全匿名的社交平台",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
