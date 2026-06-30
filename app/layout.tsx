import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "营销内容管理 MVP",
  description: "用于管理内容选题、脚本、达人和发布计划的本地浏览器 MVP。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body className="text-slate-900"><div className="grid min-h-screen grid-cols-[280px_1fr]"><Sidebar /><main className="px-8 py-8">{children}</main></div></body></html>;
}
