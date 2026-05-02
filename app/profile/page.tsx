import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import TasteProfileChart from "@/components/profile/TasteProfileChart";
import Link from "next/link";

export const metadata: Metadata = {
  title: "내 프로필 - GameTaste",
};

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const [{ data: profile }, { data: prefs }] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).single(),
    supabase
      .from("user_preferences")
      .select("*")
      .eq("user_id", user.id)
      .single(),
  ]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* 프로필 헤더 */}
      <div
        className="p-6"
        style={{
          background: "#0f0f2e",
          border: "1px solid rgba(0,224,255,0.25)",
        }}
      >
        <div className="flex items-center gap-4">
          <div
            className="w-16 h-16 flex items-center justify-center font-pixel text-2xl"
            style={{
              background: "rgba(138,43,226,0.2)",
              border: "2px solid #8a2be2",
              boxShadow: "0 0 15px rgba(138,43,226,0.4)",
              color: "#ffffff",
            }}
          >
            {profile?.username?.[0]?.toUpperCase() ?? "?"}
          </div>
          <div>
            <h1
              className="font-pixel text-sm"
              style={{
                color: "#ffbb00",
                textShadow: "0 0 10px rgba(255,187,0,0.6)",
              }}
            >
              {profile?.username ?? "PLAYER"}
            </h1>
            <p
              className="font-retro text-lg mt-1"
              style={{ color: "rgba(0,224,255,0.5)" }}
            >
              {user.email}
            </p>
            {profile?.bio && (
              <p
                className="font-retro text-lg mt-1"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                {profile.bio}
              </p>
            )}
          </div>
        </div>

        {/* 취향 설정 요약 */}
        {prefs?.onboarding_completed && (
          <div
            className="mt-4 pt-4 space-y-2"
            style={{ borderTop: "1px solid rgba(0,224,255,0.15)" }}
          >
            {prefs.preferred_genres?.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {prefs.preferred_genres.map((g: string) => (
                  <span
                    key={g}
                    className="font-pixel text-[8px] px-2 py-0.5"
                    style={{
                      background: "rgba(138,43,226,0.15)",
                      color: "#8a2be2",
                      border: "1px solid rgba(138,43,226,0.4)",
                    }}
                  >
                    {g}
                  </span>
                ))}
              </div>
            )}
            <div
              className="flex gap-4 font-retro text-lg"
              style={{ color: "rgba(0,224,255,0.45)" }}
            >
              {prefs.play_style && (
                <span>
                  플레이 스타일:{" "}
                  <span style={{ color: "rgba(0,224,255,0.8)" }}>
                    {
                      { casual: "캐주얼", hardcore: "하드코어", mixed: "혼합" }[
                        prefs.play_style as "casual" | "hardcore" | "mixed"
                      ]
                    }
                  </span>
                </span>
              )}
              {prefs.weekly_play_hours && (
                <span>
                  주간 플레이:{" "}
                  <span style={{ color: "rgba(0,224,255,0.8)" }}>
                    {prefs.weekly_play_hours}시간
                  </span>
                </span>
              )}
            </div>
          </div>
        )}

        {!prefs?.onboarding_completed && (
          <div
            className="mt-4 pt-4"
            style={{ borderTop: "1px solid rgba(0,224,255,0.15)" }}
          >
            <Link
              href="/onboarding"
              className="font-pixel text-sm transition-all"
              style={{ color: "#00e0ff" }}
            >
              → 취향 설정 완료하기
            </Link>
          </div>
        )}
      </div>

      {/* 취향 분석 */}
      <div className="space-y-4">
        <h2
          className="font-pixel text-sm"
          style={{
            color: "#ffbb00",
            textShadow: "0 0 10px rgba(255,187,0,0.5)",
          }}
        >
          TASTE PROFILE
        </h2>
        <TasteProfileChart userId={user.id} />
      </div>
    </div>
  );
}
