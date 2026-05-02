"use client";

import { useRecommendations } from "@/hooks/useRecommendations";
import GameCard from "@/components/games/GameCard";

interface RecommendationsClientProps {
  userId: string | null;
}

export default function RecommendationsClient({
  userId,
}: RecommendationsClientProps) {
  const {
    data: recommendations,
    isLoading,
    refetch,
  } = useRecommendations(userId);

  if (!userId) {
    return (
      <div className="text-center py-16 space-y-4">
        <div className="text-5xl">🔐</div>
        <h2 className="text-xl font-semibold text-white">
          로그인이 필요합니다
        </h2>
        <p className="text-slate-400 text-sm">
          개인화 추천을 받으려면 로그인 후 취향을 설정해주세요.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">
          취향 + 행동 데이터 기반 점수: 유사 유저(50%) + 게임 유사도(30%) + 행동
          데이터(20%)
        </p>
        <button
          onClick={() => refetch()}
          className="text-sm text-violet-400 hover:text-violet-300 transition-colors"
        >
          새로고침
        </button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="bg-slate-800 rounded-xl aspect-[3/4] animate-pulse"
            />
          ))}
        </div>
      ) : (recommendations?.length ?? 0) > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {recommendations!.map(({ game, reason }) => (
            <GameCard key={game.id} game={game} recommendReason={reason} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 space-y-3">
          <div className="text-5xl">🎮</div>
          <h3 className="text-lg font-semibold text-white">
            추천할 게임이 없습니다
          </h3>
          <p className="text-slate-400 text-sm">
            더 많은 게임과 상호작용하면 더 정확한 추천을 받을 수 있습니다.
          </p>
        </div>
      )}
    </div>
  );
}
