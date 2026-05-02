"use client";

import { useState } from "react";
import { useGames, SortOption } from "@/hooks/useGames";
import GameCard from "./GameCard";
import Button from "@/components/ui/Button";
import { Genre, Platform } from "@/types";

const GENRES: Genre[] = [
  "RPG",
  "FPS",
  "MOBA",
  "전략",
  "스포츠",
  "어드벤처",
  "퍼즐",
  "시뮬레이션",
  "인디",
  "공포",
  "액션",
  "플랫포머",
];

const PLATFORMS: Platform[] = ["PC", "PS5", "XBOX", "닌텐도", "모바일"];

export default function GameList() {
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(
    null,
  );
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState<SortOption>("avg_rating");

  const PAGE_SIZE = 20;

  const { data, isLoading } = useGames({
    genre: selectedGenre,
    platform: selectedPlatform,
    search,
    page,
    pageSize: PAGE_SIZE,
    sort,
  });

  const games = data?.games ?? [];
  const total = data?.total ?? 0;

  function handleFilter(type: "genre" | "platform", value: string) {
    if (type === "genre") {
      setSelectedGenre((prev) => (prev === value ? null : (value as Genre)));
    } else {
      setSelectedPlatform((prev) =>
        prev === value ? null : (value as Platform),
      );
    }
    setPage(0);
  }

  return (
    <div className="space-y-6">
      {/* 검색 */}
      <input
        type="search"
        placeholder="SEARCH GAMES..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(0);
        }}
        className="retro-input w-full px-4 py-3 font-retro text-xl"
      />

      {/* 장르 필터 */}
      <div className="space-y-3">
        <p
          className="font-pixel text-sm"
          style={{ color: "rgba(0,224,255,0.5)" }}
        >
          GENRE
        </p>
        <div className="flex flex-wrap gap-2">
          {GENRES.map((genre) => (
            <button
              key={genre}
              onClick={() => handleFilter("genre", genre)}
              className="font-pixel text-sm px-3 py-1.5 transition-all"
              style={
                selectedGenre === genre
                  ? {
                      background: "#8a2be2",
                      color: "#ffffff",
                      border: "1px solid #8a2be2",
                      boxShadow: "0 0 10px rgba(138,43,226,0.5)",
                    }
                  : {
                      background: "transparent",
                      color: "rgba(138,43,226,0.7)",
                      border: "1px solid rgba(138,43,226,0.35)",
                    }
              }
            >
              {genre}
            </button>
          ))}
        </div>

        <p
          className="font-pixel text-sm"
          style={{ color: "rgba(0,224,255,0.5)" }}
        >
          PLATFORM
        </p>
        <div className="flex flex-wrap gap-2">
          {PLATFORMS.map((platform) => (
            <button
              key={platform}
              onClick={() => handleFilter("platform", platform)}
              className="font-pixel text-sm px-3 py-1.5 transition-all"
              style={
                selectedPlatform === platform
                  ? {
                      background: "#00e0ff",
                      color: "#0d0d1a",
                      border: "1px solid #00e0ff",
                      boxShadow: "0 0 10px rgba(0,224,255,0.5)",
                    }
                  : {
                      background: "transparent",
                      color: "rgba(0,224,255,0.6)",
                      border: "1px solid rgba(0,224,255,0.3)",
                    }
              }
            >
              {platform}
            </button>
          ))}
        </div>
      </div>

      {/* 정렬 + 결과 수 */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {!isLoading && (
          <p
            className="font-retro text-lg"
            style={{ color: "rgba(0,224,255,0.45)" }}
          >
            총 {total}개의 게임
          </p>
        )}
        <div className="flex gap-1.5 ml-auto">
          {(
            [
              { value: "avg_rating", label: "평점순" },
              { value: "review_count", label: "리뷰많은순" },
              // { value: "release_date", label: "최신순" },
              { value: "title", label: "가나다순" },
            ] as { value: SortOption; label: string }[]
          ).map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                setSort(opt.value);
                setPage(0);
              }}
              className="font-pixel text-xs px-2.5 py-1 transition-all"
              style={
                sort === opt.value
                  ? {
                      background: "#ffbb00",
                      color: "#0d0d1a",
                      border: "1px solid #ffbb00",
                      boxShadow: "0 0 8px rgba(255,187,0,0.5)",
                    }
                  : {
                      background: "transparent",
                      color: "rgba(255,187,0,0.6)",
                      border: "1px solid rgba(255,187,0,0.3)",
                    }
              }
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 게임 그리드 */}
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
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
      ) : games.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <span className="text-4xl">🔍</span>
          <p
            className="font-pixel text-sm mt-4"
            style={{ color: "rgba(0,224,255,0.4)" }}
          >
            NO RESULTS FOUND
          </p>
        </div>
      )}

      {/* 페이지네이션 */}
      {total > PAGE_SIZE && (
        <div className="flex justify-center items-center gap-4">
          <Button
            variant="secondary"
            size="sm"
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
          >
            ◄ 이전
          </Button>
          <span
            className="font-pixel text-sm"
            style={{ color: "rgba(0,224,255,0.6)" }}
          >
            {page + 1} / {Math.ceil(total / PAGE_SIZE)}
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={(page + 1) * PAGE_SIZE >= total}
            onClick={() => setPage((p) => p + 1)}
          >
            다음 ►
          </Button>
        </div>
      )}
    </div>
  );
}
