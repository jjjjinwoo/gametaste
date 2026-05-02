import { createAdminClient } from "@/lib/supabase/admin";

export default async function AdminUsersPage() {
  const admin = createAdminClient();

  const {
    data: { users },
  } = await admin.auth.admin.listUsers({ perPage: 100 });

  // profiles도 함께 조회
  const { data: profiles } = await admin
    .from("profiles")
    .select("id, username, created_at, bio");

  const profileMap = new Map((profiles ?? []).map((p) => [p.id, p]));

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
          USERS
        </h1>
        <p
          className="font-retro text-lg mt-1"
          style={{ color: "rgba(0,224,255,0.5)" }}
        >
          총 {users.length}명
        </p>
      </div>

      {/* 유저 테이블 */}
      <div
        style={{
          background: "#0f0f2e",
          border: "1px solid rgba(0,224,255,0.2)",
          overflow: "hidden",
        }}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px]">
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(0,224,255,0.15)" }}>
                {["USERNAME", "EMAIL", "JOINED", "STATUS"].map((h) => (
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
              {users.map((user) => {
                const profile = profileMap.get(user.id);
                const isAdmin =
                  user.app_metadata?.is_admin === true ||
                  user.user_metadata?.is_admin === true;
                return (
                  <tr
                    key={user.id}
                    style={{ borderBottom: "1px solid rgba(0,224,255,0.07)" }}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-7 h-7 flex items-center justify-center font-pixel text-sm shrink-0"
                          style={{
                            background: "rgba(138,43,226,0.2)",
                            border: "1px solid rgba(138,43,226,0.4)",
                            color: "#8a2be2",
                          }}
                        >
                          {(
                            profile?.username?.[0] ??
                            user.email?.[0] ??
                            "?"
                          ).toUpperCase()}
                        </div>
                        <span
                          className="font-retro text-lg"
                          style={{ color: "#ffffff" }}
                        >
                          {profile?.username ?? "(no username)"}
                        </span>
                      </div>
                    </td>
                    <td
                      className="px-4 py-3 font-retro text-base"
                      style={{ color: "rgba(255,255,255,0.45)" }}
                    >
                      {user.email}
                    </td>
                    <td
                      className="px-4 py-3 font-retro text-base"
                      style={{ color: "rgba(255,255,255,0.3)" }}
                    >
                      {new Date(user.created_at).toLocaleDateString("ko-KR")}
                    </td>
                    <td className="px-4 py-3">
                      {isAdmin ? (
                        <span
                          className="font-pixel text-[8px] px-2 py-1"
                          style={{
                            color: "#ff4d4d",
                            border: "1px solid rgba(255,77,77,0.4)",
                          }}
                        >
                          ADMIN
                        </span>
                      ) : (
                        <span
                          className="font-pixel text-[8px] px-2 py-1"
                          style={{
                            color: "rgba(0,224,255,0.5)",
                            border: "1px solid rgba(0,224,255,0.2)",
                          }}
                        >
                          PLAYER
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
              {users.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-12 text-center font-pixel text-sm"
                    style={{ color: "rgba(0,224,255,0.3)" }}
                  >
                    NO USERS FOUND
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 안내 메시지 */}
      <div
        className="p-4 font-retro text-lg"
        style={{
          background: "rgba(255,187,0,0.05)",
          border: "1px solid rgba(255,187,0,0.2)",
          color: "rgba(255,187,0,0.7)",
        }}
      >
        ▶ 관리자 권한 부여: Supabase 대시보드 → Authentication → Users → 유저
        선택 → User Metadata에{" "}
        <code
          className="font-pixel text-sm px-1"
          style={{ background: "rgba(255,187,0,0.1)" }}
        >
          {`{"is_admin": true}`}
        </code>{" "}
        추가
      </div>
    </div>
  );
}
