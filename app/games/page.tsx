import type { Metadata } from "next";
import GameList from "@/components/games/GameList";

export const metadata: Metadata = {
  title: "게임 탐색 - GameTaste",
  description: "장르, 플랫폼으로 필터링하며 게임을 탐색하세요.",
};

export default function GamesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <span
            className="font-pixel text-xs blink"
            style={{ color: "#ff4d4d" }}
          >
            ▶
          </span>
          <h1
            className="font-pixel text-lg"
            style={{
              color: "#ffbb00",
              textShadow: "0 0 12px rgba(255,187,0,0.6)",
            }}
          >
            GAME SELECT
          </h1>
        </div>
        <p
          className="font-retro text-xl ml-6"
          style={{ color: "rgba(0,224,255,0.55)" }}
        >
          장르, 플랫폼, 검색으로 게임을 찾아보세요
        </p>
      </div>
      <GameList />
    </div>
  );
}
