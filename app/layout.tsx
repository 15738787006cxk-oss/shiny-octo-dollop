import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Marketing Content Manager MVP",
  description: "Starter MVP for managing marketing content ideas, scripts, creators, and publishing status.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="text-slate-900">
        <div className="grid min-h-screen grid-cols-[280px_1fr]">
          <Sidebar />
          <main className="px-8 py-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
