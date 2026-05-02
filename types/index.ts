export type Genre =
  | "RPG"
  | "FPS"
  | "MOBA"
  | "전략"
  | "스포츠"
  | "어드벤처"
  | "퍼즐"
  | "시뮬레이션"
  | "인디"
  | "공포"
  | "액션"
  | "플랫포머";

export type Platform = "PC" | "PS5" | "XBOX" | "닌텐도" | "모바일";

export interface Game {
  id: string;
  title: string;
  description: string;
  cover_image_url: string | null;
  genres: Genre[];
  platforms: Platform[];
  release_date: string | null;
  developer: string | null;
  publisher: string | null;
  avg_rating: number;
  review_count: number;
  affiliate_url: string | null;
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  username: string;
  avatar_url: string | null;
  bio: string | null;
  created_at: string;
}

export interface Review {
  id: string;
  user_id: string;
  game_id: string;
  rating: number;
  play_hours: number | null;
  pros: string | null;
  cons: string | null;
  body: string | null;
  recommend: boolean;
  created_at: string;
  updated_at: string;
  user?: Pick<User, "id" | "username" | "avatar_url">;
  game?: Pick<Game, "id" | "title" | "cover_image_url">;
}

export interface UserPreference {
  id: string;
  user_id: string;
  preferred_genres: Genre[];
  preferred_platforms: Platform[];
  play_style: "casual" | "hardcore" | "mixed" | null;
  weekly_play_hours: number | null;
  onboarding_completed: boolean;
  updated_at: string;
}

export interface GameTag {
  id: string;
  game_id: string;
  tag: string;
}

export interface Interaction {
  id: string;
  user_id: string;
  game_id: string;
  type: "view" | "wishlist" | "playing" | "completed" | "dropped";
  created_at: string;
}

export interface Recommendation {
  game: Game;
  score: number;
  reason: string;
}

export interface TasteProfile {
  genre_distribution: Record<string, number>;
  platform_distribution: Record<string, number>;
  avg_rating_given: number;
  total_reviews: number;
  total_interactions: number;
}
