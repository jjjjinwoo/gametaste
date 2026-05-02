"use server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function forgotPasswordAction(
  username: string,
): Promise<{ error?: string; success?: boolean }> {
  const supabase = await createClient();
  const admin = createAdminClient();

  // username으로 profile id 조회
  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("username", username)
    .single();

  // 보안: 존재 여부에 관계없이 항상 성공 응답 (username 열거 공격 방지)
  if (!profile) {
    return { success: true };
  }

  const {
    data: { user: authUser },
  } = await admin.auth.admin.getUserById(profile.id);

  if (!authUser?.email) {
    return { success: true };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  await supabase.auth.resetPasswordForEmail(authUser.email, {
    redirectTo: `${siteUrl}/auth/callback?next=/reset-password`,
  });

  return { success: true };
}
