"use client";

import { useTasteProfile } from "@/hooks/useProfile";

interface TasteProfileProps {
  userId: string;
}

export default function TasteProfileChart({ userId }: TasteProfileProps) {
  const { data: tasteProfile, isLoading } = useTasteProfile(userId);

  if (isLoading) {
    return <div className="h-48 bg-slate-800 rounded-xl animate-pulse" />;
  }

  if (!tasteProfile || tasteProfile.total_reviews === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-center text-slate-500">
        <p className="text-2xl mb-2">📊</p>
        <p className="text-sm">
          아직 리뷰가 없습니다. 게임을 플레이하고 리뷰를 작성해보세요!
        </p>
      </div>
    );
  }

  const genres = Object.entries(tasteProfile.genre_distribution)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6);

  const maxGenreCount = genres[0]?.[1] ?? 1;

  return (
    <div className="space-y-6">
      {/* 통계 요약 */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "총 리뷰", value: tasteProfile.total_reviews },
          {
            label: "평균 평점",
            value: tasteProfile.avg_rating_given.toFixed(1),
          },
          { label: "총 상호작용", value: tasteProfile.total_interactions },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center"
          >
            <div className="text-2xl font-bold text-white">{value}</div>
            <div className="text-xs text-slate-400 mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* 장르 분포 */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
        <h3 className="font-semibold text-white text-sm">좋아하는 장르</h3>
        <div className="space-y-3">
          {genres.map(([genre, count]) => (
            <div key={genre} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">{genre}</span>
                <span className="text-slate-500">{Math.round(count)}개</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-violet-500 rounded-full transition-all duration-500"
                  style={{ width: `${(count / maxGenreCount) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 플랫폼 분포 */}
      {Object.keys(tasteProfile.platform_distribution).length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <h3 className="font-semibold text-white text-sm">플랫폼 분포</h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(tasteProfile.platform_distribution)
              .sort(([, a], [, b]) => b - a)
              .map(([platform, count]) => (
                <div
                  key={platform}
                  className="bg-blue-900/30 border border-blue-700/40 rounded-lg px-3 py-1.5 text-xs"
                >
                  <span className="text-blue-300">{platform}</span>
                  <span className="text-slate-500 ml-1">
                    {Math.round(count)}
                  </span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
