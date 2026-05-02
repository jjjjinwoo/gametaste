import { createAdminClient } from "@/lib/supabase/admin";
import AdminDeleteButton from "@/app/admin/_components/AdminDeleteButton";
import { deleteReview } from "@/app/admin/actions";
import Link from "next/link";

export default async function AdminReviewsPage() {
  const admin = createAdminClient();
  const { data: reviews } = await admin
    .from("reviews")
    .select(
      `
      id, rating, recommend, created_at,
      body,
      game:games(id, title),
      user:profiles(id, username)
    `,
    )
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <div className="p-8 space-y-8">
      {/* 헤더 */}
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
          REVIEWS
        </h1>
        <p
          className="font-retro text-lg mt-1"
          style={{ color: "rgba(0,224,255,0.5)" }}
        >
          총 {(reviews ?? []).length}개 (최근 100개)
        </p>
      </div>

      {/* 리뷰 테이블 */}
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
                {["GAME", "USER", "RATING", "RECOMMEND", "DATE", ""].map(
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
              {(reviews ?? []).map((review) => {
                const game = review.game as unknown as {
                  id: string;
                  title: string;
                } | null;
                const user = review.user as unknown as {
                  id: string;
                  username: string;
                } | null;
                return (
                  <tr
                    key={review.id}
                    style={{ borderBottom: "1px solid rgba(0,224,255,0.07)" }}
                  >
                    <td className="px-4 py-3">
                      {game ? (
                        <Link
                          href={`/games/${game.id}`}
                          className="font-retro text-lg transition-all"
                          style={{ color: "#00e0ff" }}
                        >
                          {game.title}
                        </Link>
                      ) : (
                        <span
                          className="font-retro text-base"
                          style={{ color: "rgba(255,255,255,0.3)" }}
                        >
                          -
                        </span>
                      )}
                    </td>
                    <td
                      className="px-4 py-3 font-retro text-base"
                      style={{ color: "rgba(255,255,255,0.55)" }}
                    >
                      {user?.username ?? "-"}
                    </td>
                    <td
                      className="px-4 py-3 font-pixel text-sm"
                      style={{ color: "#ffbb00" }}
                    >
                      {(review.rating as number).toFixed(1)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className="font-pixel text-[8px] px-2 py-1"
                        style={
                          review.recommend
                            ? {
                                color: "#00ff88",
                                border: "1px solid rgba(0,255,136,0.4)",
                              }
                            : {
                                color: "#ff4d4d",
                                border: "1px solid rgba(255,77,77,0.4)",
                              }
                        }
                      >
                        {review.recommend ? "YES" : "NO"}
                      </span>
                    </td>
                    <td
                      className="px-4 py-3 font-retro text-base"
                      style={{ color: "rgba(255,255,255,0.3)" }}
                    >
                      {new Date(review.created_at as string).toLocaleDateString(
                        "ko-KR",
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <AdminDeleteButton
                        action={deleteReview.bind(null, review.id)}
                        confirmMessage="이 리뷰를 삭제하실 건가요?"
                      />
                    </td>
                  </tr>
                );
              })}
              {(reviews ?? []).length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-12 text-center font-pixel text-sm"
                    style={{ color: "rgba(0,224,255,0.3)" }}
                  >
                    NO REVIEWS FOUND
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
