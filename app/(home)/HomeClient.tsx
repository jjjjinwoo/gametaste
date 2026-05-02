"use client";

import { useRecommendations } from "@/hooks/useRecommendations";
import GameCard from "@/components/games/GameCard";
import Link from "next/link";

interface HomeClientProps {
  userId: string | null;
}

export default function HomeClient({ userId }: HomeClientProps) {
  const { data: recommendations, isLoading } = useRecommendations(userId);

  return (
    <div className="space-y-6">
      {/* 섹션 헤더 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span
            className="blink font-pixel text-xs"
            style={{ color: "#ff4d4d" }}
          >
            ▶
          </span>
          <div>
            <h2
              className="font-pixel text-sm"
              style={{
                color: "#ffbb00",
                textShadow: "0 0 10px rgba(255,187,0,0.5)",
              }}
            >
              {userId ? "맞춤 추천" : "인기 게임"}
            </h2>
            <p
              className="font-retro text-lg mt-1"
              style={{ color: "rgba(0,224,255,0.55)" }}
            >
              {userId
                ? "취향과 플레이 패턴을 분석한 개인화 추천"
                : "지금 가장 핫한 게임들"}
            </p>
          </div>
        </div>
        <Link
          href="/recommendations"
          className="font-pixel text-sm transition-all"
          style={{ color: "#00e0ff" }}
        >
          전체 보기 →
        </Link>
      </div>

      {/* 게임 그리드 */}
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[3/4] animate-pulse"
              style={{
                background: "#0f0f2e",
                border: "1px solid rgba(0,224,255,0.1)",
              }}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {(recommendations ?? []).map(({ game, reason }) => (
            <GameCard key={game.id} game={game} recommendReason={reason} />
          ))}
        </div>
      )}
    </div>
  );
}
