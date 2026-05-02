import { createGame } from "@/app/admin/actions";
import GameForm from "../_components/GameForm";
import Link from "next/link";

export default function NewGamePage() {
  return (
    <div className="p-8 space-y-8 max-w-3xl">
      {/* 헤더 */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Link
            href="/admin/games"
            className="font-pixel text-[8px] transition-all"
            style={{ color: "rgba(0,224,255,0.5)" }}
          >
            ← GAMES
          </Link>
        </div>
        <h1
          className="font-pixel text-xl"
          style={{
            color: "#ffbb00",
            textShadow: "0 0 12px rgba(255,187,0,0.6)",
          }}
        >
          ADD GAME
        </h1>
      </div>

      <GameForm action={createGame} />
    </div>
  );
}
