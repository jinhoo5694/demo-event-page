import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: "특별한 여행, 지금 시작하세요 | 20-30대 여행 특가",
  description: "20-30대를 위한 특별한 여행 상품 이벤트. 동남아, 유럽, 국내 여행 최대 할인 중!",
  keywords: ["여행", "여행 상품", "특가", "이벤트", "20대", "30대", "MZ세대"],
  openGraph: {
    title: "특별한 여행, 지금 시작하세요 | 20-30대 여행 특가",
    description: "20-30대를 위한 특별한 여행 상품 이벤트. 동남아, 유럽, 국내 여행 최대 할인 중!",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "여행 특가 이벤트",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "특별한 여행, 지금 시작하세요",
    description: "20-30대를 위한 특별한 여행 상품 이벤트",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
