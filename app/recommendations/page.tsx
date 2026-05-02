import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import RecommendationsClient from "./RecommendationsClient";

export const metadata: Metadata = {
  title: "맞춤 추천 - GameTaste",
  description: "취향과 플레이 패턴을 분석한 개인화 게임 추천",
};

export default async function RecommendationsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <span
            className="font-pixel text-xs blink"
            style={{ color: "#ff4d4d" }}
          >
            ▶
          </span>
          <h1
            className="font-pixel text-lg"
            style={{
              color: "#ffbb00",
              textShadow: "0 0 12px rgba(255,187,0,0.6)",
            }}
          >
            MY PICKS
          </h1>
        </div>
        <p
          className="font-retro text-xl ml-6"
          style={{ color: "rgba(0,224,255,0.55)" }}
        >
          나의 취향과 행동 데이터를 기반으로 선별한 게임
        </p>
      </div>
      <RecommendationsClient userId={user?.id ?? null} />
    </div>
  );
}
