import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import { Game, Genre, Platform } from "@/types";

export type SortOption = "avg_rating" | "review_count" | "release_date" | "title";

interface UseGamesOptions {
  genre?: Genre | null;
  platform?: Platform | null;
  search?: string;
  page?: number;
  pageSize?: number;
  sort?: SortOption;
}

export function useGames({
  genre,
  platform,
  search,
  page = 0,
  pageSize = 20,
  sort = "avg_rating",
}: UseGamesOptions = {}) {
  const supabase = createClient();

  return useQuery({
    queryKey: ["games", { genre, platform, search, page, pageSize, sort }],
    queryFn: async () => {
      const ascending = sort === "title";
      let query = supabase
        .from("games")
        .select("*", { count: "exact" })
        .range(page * pageSize, (page + 1) * pageSize - 1)
        .order(sort, { ascending });

      if (genre) {
        query = query.contains("genres", [genre]);
      }
      if (platform) {
        query = query.contains("platforms", [platform]);
      }
      if (search) {
        query = query.ilike("title", `%${search}%`);
      }

      const { data, error, count } = await query;
      if (error) throw error;

      return { games: data as Game[], total: count ?? 0 };
    },
  });
}

export function useGame(id: string) {
  const supabase = createClient();

  return useQuery({
    queryKey: ["game", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("games")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;
      return data as Game;
    },
    enabled: !!id,
  });
}
