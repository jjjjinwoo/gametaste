"use server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { redirect } from "next/navigation";

export async function loginAction(
  username: string,
  password: string,
): Promise<{ error: string } | void> {
  const supabase = await createClient();
  const admin = createAdminClient();

  // username으로 profile id 조회
  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("username", username)
    .single();

  if (!profile) {
    return { error: "존재하지 않는 아이디입니다." };
  }

  // admin API로 auth.users 이메일 조회
  const {
    data: { user: authUser },
  } = await admin.auth.admin.getUserById(profile.id);

  if (!authUser?.email) {
    return { error: "계정 정보를 찾을 수 없습니다." };
  }

  const { error: authError } = await supabase.auth.signInWithPassword({
    email: authUser.email,
    password,
  });

  if (authError) {
    return { error: "비밀번호가 올바르지 않습니다." };
  }

  redirect("/");
}
