import { createAdminClient } from "@/lib/supabase/admin";
import Link from "next/link";
import AdminDeleteButton from "@/app/admin/_components/AdminDeleteButton";
import { deleteGame } from "@/app/admin/actions";
import { Game } from "@/types";

export default async function AdminGamesPage() {
  const admin = createAdminClient();
  const { data: games } = await admin
    .from("games")
    .select(
      "id, title, developer, genres, avg_rating, review_count, created_at",
    )
    .order("created_at", { ascending: false });

  return (
    <div className="p-8 space-y-8">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <p
            className="font-pixel text-sm"
            style={{ color: "rgba(255,77,77,0.7)" }}
          >
            ▶ MANAGEMENT
          </p>
          <h1
            className="font-pixel text-xl mt-1"
            style={{
              color: "#ffbb00",
              textShadow: "0 0 12px rgba(255,187,0,0.6)",
            }}
          >
            GAMES
          </h1>
        </div>
        <Link
          href="/admin/games/new"
          className="font-pixel text-sm px-5 py-2.5 transition-all"
          style={{
            background: "#ffbb00",
            color: "#0d0d1a",
            border: "2px solid #ffbb00",
            boxShadow: "0 0 12px rgba(255,187,0,0.35)",
          }}
        >
          + ADD GAME
        </Link>
      </div>

      {/* 게임 테이블 */}
      <div
        style={{
          background: "#0f0f2e",
          border: "1px solid rgba(0,224,255,0.2)",
          overflow: "hidden",
        }}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(0,224,255,0.15)" }}>
                {["TITLE", "DEVELOPER", "GENRES", "RATING", "REVIEWS", ""].map(
                  (h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left font-pixel text-[8px]"
                      style={{ color: "rgba(0,224,255,0.5)" }}
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {(games ?? []).map((game) => (
                <tr
                  key={game.id}
                  style={{ borderBottom: "1px solid rgba(0,224,255,0.07)" }}
                >
                  <td className="px-4 py-3">
                    <span
                      className="font-retro text-lg"
                      style={{ color: "#ffffff" }}
                    >
                      {(game as Game).title}
                    </span>
                  </td>
                  <td
                    className="px-4 py-3 font-retro text-base"
                    style={{ color: "rgba(255,255,255,0.45)" }}
                  >
                    {(game as Game).developer ?? "-"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {((game as Game).genres ?? []).slice(0, 2).map((g) => (
                        <span
                          key={g}
                          className="font-pixel text-[7px] px-1.5 py-0.5"
                          style={{
                            color: "#8a2be2",
                            border: "1px solid rgba(138,43,226,0.4)",
                          }}
                        >
                          {g}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td
                    className="px-4 py-3 font-pixel text-sm"
                    style={{ color: "#ffbb00" }}
                  >
                    {(game as Game).avg_rating.toFixed(1)}
                  </td>
                  <td
                    className="px-4 py-3 font-retro text-lg"
                    style={{ color: "rgba(0,224,255,0.6)" }}
                  >
                    {(game as Game).review_count}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/admin/games/${game.id}/edit`}
                        className="font-pixel text-[8px] px-2 py-1"
                        style={{
                          color: "#00e0ff",
                          border: "1px solid rgba(0,224,255,0.4)",
                        }}
                      >
                        EDIT
                      </Link>
                      <AdminDeleteButton
                        action={deleteGame.bind(null, game.id)}
                        confirmMessage={`"${(game as Game).title}" 게임을 삭제하실 건가요?`}
                      />
                    </div>
                  </td>
                </tr>
              ))}
              {(games ?? []).length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-12 text-center font-pixel text-sm"
                    style={{ color: "rgba(0,224,255,0.3)" }}
                  >
                    NO GAMES FOUND
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div
          className="px-4 py-3 font-retro text-base"
          style={{
            color: "rgba(0,224,255,0.4)",
            borderTop: "1px solid rgba(0,224,255,0.1)",
          }}
        >
          총 {(games ?? []).length}개의 게임
        </div>
      </div>
    </div>
  );
}
