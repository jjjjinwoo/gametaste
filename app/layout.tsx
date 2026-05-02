import type { Metadata } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import "./globals.css";
import QueryProvider from "@/components/providers/QueryProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { createClient } from "@/lib/supabase/server";

const pressStart2P = Press_Start_2P({
  weight: "400",
  variable: "--font-pixel",
  subsets: ["latin"],
});

const vt323 = VT323({
  weight: "400",
  variable: "--font-retro",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GameTaste - 나만의 게임 추천",
  description:
    "취향 기반 개인화 게임 추천 플랫폼. 내 취향과 플레이 패턴을 분석해 딱 맞는 게임을 추천해드립니다.",
  keywords: ["게임 추천", "개인화", "게임 리뷰", "취향 분석"],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const isAdmin =
    user?.app_metadata?.is_admin === true ||
    user?.user_metadata?.is_admin === true;

  return (
    <html lang="ko">
      <body
        className={`${pressStart2P.variable} ${vt323.variable} antialiased min-h-screen flex flex-col`}
        style={{ background: "#0d0d1a", color: "#ffffff" }}
      >
        <QueryProvider>
          <Navbar userId={user?.id ?? null} isAdmin={isAdmin} />
          <main className="flex-1 pixel-grid-bg">{children}</main>
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}
