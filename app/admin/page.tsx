import { createAdminClient } from "@/lib/supabase/admin";
import Link from "next/link";
import StatCards from "./_components/StatCards";

async function getStats() {
  const admin = createAdminClient();
  const [
    { count: gamesCount },
    { count: reviewsCount },
    { count: interactionsCount },
    { data: recentGames },
    { data: usersData },
  ] = await Promise.all([
    admin.from("games").select("*", { count: "exact", head: true }),
    admin.from("reviews").select("*", { count: "exact", head: true }),
    admin.from("interactions").select("*", { count: "exact", head: true }),
    admin
      .from("games")
      .select("id, title, avg_rating, review_count, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
    admin.auth.admin.listUsers({ perPage: 1 }),
  ]);
  return {
    gamesCount: gamesCount ?? 0,
    usersCount: (usersData as { total?: number } | undefined)?.total ?? 0,
    reviewsCount: reviewsCount ?? 0,
    interactionsCount: interactionsCount ?? 0,
    recentGames: recentGames ?? [],
  };
}

export default async function AdminDashboard() {
  const stats = await getStats();

  return (
    <div className="p-8 space-y-10">
      {/* 헤더 */}
      <div>
        <p
          className="font-pixel text-sm"
          style={{ color: "rgba(255,77,77,0.7)" }}
        >
          ▶ SYSTEM STATUS
        </p>
        <h1
          className="font-pixel text-xl mt-2"
          style={{
            color: "#ffbb00",
            textShadow: "0 0 15px rgba(255,187,0,0.6)",
          }}
        >
          DASHBOARD
        </h1>
      </div>

      {/* 통계 카드 */}
      <StatCards
        gamesCount={stats.gamesCount}
        usersCount={stats.usersCount}
        reviewsCount={stats.reviewsCount}
        interactionsCount={stats.interactionsCount}
      />

      {/* 최근 추가 게임 */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2
            className="font-pixel text-sm"
            style={{
              color: "#00e0ff",
              textShadow: "0 0 8px rgba(0,224,255,0.5)",
            }}
          >
            RECENT GAMES
          </h2>
          <Link
            href="/admin/games/new"
            className="font-pixel text-sm px-4 py-2 transition-all"
            style={{
              background: "#ffbb00",
              color: "#0d0d1a",
              border: "2px solid #ffbb00",
            }}
          >
            + ADD GAME
          </Link>
        </div>

        <div
          className="overflow-hidden"
          style={{
            background: "#0f0f2e",
            border: "1px solid rgba(0,224,255,0.2)",
          }}
        >
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(0,224,255,0.15)" }}>
                {["TITLE", "RATING", "REVIEWS", "ADDED"].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left font-pixel text-[8px]"
                    style={{ color: "rgba(0,224,255,0.5)" }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stats.recentGames.map((game) => (
                <tr
                  key={game.id}
                  style={{ borderBottom: "1px solid rgba(0,224,255,0.07)" }}
                >
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/games/${game.id}/edit`}
                      className="font-retro text-lg transition-all"
                      style={{ color: "#ffffff" }}
                    >
                      {game.title}
                    </Link>
                  </td>
                  <td
                    className="px-4 py-3 font-pixel text-sm"
                    style={{ color: "#ffbb00" }}
                  >
                    {(game.avg_rating as number).toFixed(1)}
                  </td>
                  <td
                    className="px-4 py-3 font-retro text-lg"
                    style={{ color: "rgba(0,224,255,0.6)" }}
                  >
                    {game.review_count}
                  </td>
                  <td
                    className="px-4 py-3 font-retro text-base"
                    style={{ color: "rgba(255,255,255,0.3)" }}
                  >
                    {new Date(game.created_at as string).toLocaleDateString(
                      "ko-KR",
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
