import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "피엘 테라퓨틱스 | PL Therapeutics",
  description:
    "피엘 테라퓨틱스는 혈소판을 대량의 표준화된 조직재생 신호로 전환하는 플랫폼을 기반으로, 임상·연구용 재생 소재와 창상치료 의약품·의료기기를 개발하는 바이오 기업입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
