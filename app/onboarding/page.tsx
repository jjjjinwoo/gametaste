import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import OnboardingClient from "./OnboardingClient";

export default async function OnboardingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // 온보딩 완료 여부 확인
  const { data: prefs } = await supabase
    .from("user_preferences")
    .select("onboarding_completed")
    .eq("user_id", user.id)
    .single();

  if (prefs?.onboarding_completed) redirect("/");

  return (
    <div className="min-h-screen bg-slate-950">
      <OnboardingClient userId={user.id} />
    </div>
  );
}
