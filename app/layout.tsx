import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GemOPTIC 감사 대응 개선안",
  description: "이젬코 사전 과제: 감사 대응 화면 개선 시안 (예시 데이터로 동작)",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="h-full">{children}</body>
    </html>
  );
}
