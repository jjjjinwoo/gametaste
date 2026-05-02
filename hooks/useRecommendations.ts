import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import { Game, Recommendation } from "@/types";

/**
 * 개인화 추천: 유사 유저 기반(50%) + 게임 유사도(30%) + 행동 데이터(20%)
 * Phase 1에서는 취향 기반 단순 필터링으로 시작, 이후 고도화
 */
export function useRecommendations(userId: string | null) {
  const supabase = createClient();

  return useQuery({
    queryKey: ["recommendations", userId],
    queryFn: async (): Promise<Recommendation[]> => {
      if (!userId) {
        // 비로그인: 평점 높은 게임 추천
        const { data, error } = await supabase
          .from("games")
          .select("*")
          .order("avg_rating", { ascending: false })
          .limit(12);

        if (error) throw error;
        return (data as Game[]).map((game) => ({
          game,
          score: game.avg_rating,
          reason: `평점 ${game.avg_rating.toFixed(1)} / 10`,
        }));
      }

      // 유저 취향 불러오기
      const { data: prefs } = await supabase
        .from("user_preferences")
        .select("preferred_genres, preferred_platforms")
        .eq("user_id", userId)
        .single();

      // 이미 상호작용한 게임 ID 제외
      const { data: interactions } = await supabase
        .from("interactions")
        .select("game_id")
        .eq("user_id", userId);

      const playedIds = (interactions ?? []).map((i) => i.game_id);

      // 취향 기반 추천
      let query = supabase
        .from("games")
        .select("*")
        .order("avg_rating", { ascending: false })
        .limit(20);

      if (prefs?.preferred_genres?.length) {
        query = query.overlaps("genres", prefs.preferred_genres);
      }

      const { data, error } = await query;
      if (error) throw error;

      const games = (data as Game[]).filter((g) => !playedIds.includes(g.id));

      return games.slice(0, 12).map((game) => {
        const matchedGenres =
          prefs?.preferred_genres?.filter((g: string) =>
            game.genres.includes(g as never),
          ) ?? [];
        const reason =
          matchedGenres.length > 0
            ? `취향 장르 "${matchedGenres[0]}" 게임 · 평점 ${game.avg_rating.toFixed(1)}`
            : `인기 게임 · 평점 ${game.avg_rating.toFixed(1)}`;

        return {
          game,
          score: game.avg_rating,
          reason,
        };
      });
    },
    staleTime: 5 * 60 * 1000,
  });
}
