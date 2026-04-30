import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "3-Back | 찐 리뷰 품앗이 및 전략적 파트너십",
  description:
    "광고 대행사가 아닌 진짜 사장님 2명을 연결하는 1:2 전략적 파트너십 플랫폼입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
