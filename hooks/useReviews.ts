import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import { Review } from "@/types";

export function useReviews(gameId: string) {
  const supabase = createClient();

  return useQuery({
    queryKey: ["reviews", gameId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("reviews")
        .select(
          `
          *,
          user:profiles(id, username, avatar_url)
        `,
        )
        .eq("game_id", gameId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as Review[];
    },
    enabled: !!gameId,
  });
}

interface CreateReviewPayload {
  game_id: string;
  rating: number;
  pros?: string | null;
  cons?: string | null;
  body?: string | null;
  play_hours?: number | null;
  recommend: boolean;
}

export function useCreateReview() {
  const supabase = createClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreateReviewPayload) => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("로그인이 필요합니다.");

      const { data, error } = await supabase
        .from("reviews")
        .insert({ ...payload, user_id: user.id })
        .select()
        .single();

      if (error) throw error;
      return data as Review;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["reviews", data.game_id] });
      queryClient.invalidateQueries({ queryKey: ["game", data.game_id] });
    },
  });
}

interface UpdateReviewPayload extends Partial<CreateReviewPayload> {
  id: string;
}

export function useUpdateReview() {
  const supabase = createClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...payload }: UpdateReviewPayload) => {
      const { data, error } = await supabase
        .from("reviews")
        .update(payload)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data as Review;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["reviews", data.game_id] });
      queryClient.invalidateQueries({ queryKey: ["game", data.game_id] });
    },
  });
}

export function useDeleteReview() {
  const supabase = createClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, gameId }: { id: string; gameId: string }) => {
      const { error } = await supabase.from("reviews").delete().eq("id", id);
      if (error) throw error;
      return gameId;
    },
    onSuccess: (gameId) => {
      queryClient.invalidateQueries({ queryKey: ["reviews", gameId] });
      queryClient.invalidateQueries({ queryKey: ["game", gameId] });
    },
  });
}
