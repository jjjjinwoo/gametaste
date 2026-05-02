import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import { UserPreference, TasteProfile, Genre } from "@/types";

export function useProfile(userId: string | null) {
  const supabase = createClient();

  return useQuery({
    queryKey: ["profile", userId],
    queryFn: async () => {
      if (!userId) return null;

      const [profileRes, prefRes] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", userId).single(),
        supabase
          .from("user_preferences")
          .select("*")
          .eq("user_id", userId)
          .single(),
      ]);

      if (profileRes.error) throw profileRes.error;

      return {
        profile: profileRes.data,
        preferences: prefRes.data as UserPreference | null,
      };
    },
    enabled: !!userId,
  });
}

export function useTasteProfile(userId: string | null) {
  const supabase = createClient();

  return useQuery({
    queryKey: ["taste-profile", userId],
    queryFn: async (): Promise<TasteProfile | null> => {
      if (!userId) return null;

      const { data: reviews } = await supabase
        .from("reviews")
        .select("rating, game:games(genres, platforms)")
        .eq("user_id", userId);

      const { data: interactions } = await supabase
        .from("interactions")
        .select("game:games(genres)")
        .eq("user_id", userId);

      if (!reviews) return null;

      const genreCount: Record<string, number> = {};
      const platformCount: Record<string, number> = {};

      reviews.forEach((r) => {
        (
          r.game as unknown as { genres: string[]; platforms: string[] } | null
        )?.genres?.forEach((g: string) => {
          genreCount[g] = (genreCount[g] ?? 0) + 1;
        });
        (
          r.game as unknown as { genres: string[]; platforms: string[] } | null
        )?.platforms?.forEach((p: string) => {
          platformCount[p] = (platformCount[p] ?? 0) + 1;
        });
      });

      interactions?.forEach((i) => {
        (i.game as unknown as { genres: string[] } | null)?.genres?.forEach(
          (g: string) => {
            genreCount[g] = (genreCount[g] ?? 0) + 0.3;
          },
        );
      });

      const avgRating =
        reviews.length > 0
          ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
          : 0;

      return {
        genre_distribution: genreCount,
        platform_distribution: platformCount,
        avg_rating_given: avgRating,
        total_reviews: reviews.length,
        total_interactions: interactions?.length ?? 0,
      };
    },
    enabled: !!userId,
  });
}

export function useUpdatePreferences() {
  const supabase = createClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      userId,
      ...updates
    }: Partial<UserPreference> & { userId: string }) => {
      const { data, error } = await supabase
        .from("user_preferences")
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq("user_id", userId)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["profile", variables.userId],
      });
      queryClient.invalidateQueries({
        queryKey: ["recommendations", variables.userId],
      });
    },
  });
}
