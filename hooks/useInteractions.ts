import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import { Interaction } from "@/types";

export function useInteraction(gameId: string, userId: string | null) {
  const supabase = createClient();

  return useQuery({
    queryKey: ["interaction", gameId, userId],
    queryFn: async () => {
      if (!userId) return null;
      const { data } = await supabase
        .from("interactions")
        .select("*")
        .eq("game_id", gameId)
        .eq("user_id", userId);

      return (data ?? []) as Interaction[];
    },
    enabled: !!userId,
  });
}

export function useUpsertInteraction() {
  const supabase = createClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      gameId,
      type,
    }: {
      gameId: string;
      type: Interaction["type"];
    }) => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("로그인이 필요합니다.");

      const { data, error } = await supabase
        .from("interactions")
        .upsert(
          { user_id: user.id, game_id: gameId, type },
          { onConflict: "user_id,game_id,type" },
        )
        .select()
        .single();

      if (error) throw error;
      return data as Interaction;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["interaction", data.game_id],
      });
      queryClient.invalidateQueries({ queryKey: ["recommendations"] });
    },
  });
}

export function useDeleteInteraction() {
  const supabase = createClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      gameId,
      type,
    }: {
      gameId: string;
      type: Interaction["type"];
    }) => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("로그인이 필요합니다.");

      const { error } = await supabase
        .from("interactions")
        .delete()
        .eq("user_id", user.id)
        .eq("game_id", gameId)
        .eq("type", type);

      if (error) throw error;
      return { gameId, type };
    },
    onSuccess: ({ gameId }) => {
      queryClient.invalidateQueries({ queryKey: ["interaction", gameId] });
      queryClient.invalidateQueries({ queryKey: ["recommendations"] });
    },
  });
}
