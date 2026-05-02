"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Genre, Platform } from "@/types";

export type ActionState = string | null;

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const isAdmin =
    user.app_metadata?.is_admin === true ||
    user.user_metadata?.is_admin === true;
  if (!isAdmin) redirect("/");
  return user;
}

async function uploadCoverImage(
  admin: ReturnType<typeof createAdminClient>,
  file: File,
): Promise<{ url: string } | string> {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const path = `${crypto.randomUUID()}.${ext}`;
  const bytes = await file.arrayBuffer();
  const { error } = await admin.storage
    .from("game-covers")
    .upload(path, bytes, { contentType: file.type, upsert: false });
  if (error) return error.message;
  const { data } = admin.storage.from("game-covers").getPublicUrl(path);
  return { url: data.publicUrl };
}

export async function createGame(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();
  const admin = createAdminClient();

  let coverImageUrl: string | null = null;
  const file = formData.get("cover_image_file") as File;
  if (file && file.size > 0) {
    const result = await uploadCoverImage(admin, file);
    if (typeof result === "string") return result;
    coverImageUrl = result.url;
  }

  const releaseDateVal = formData.get("release_date") as string;
  const { error } = await admin.from("games").insert({
    title: formData.get("title") as string,
    description: (formData.get("description") as string) || null,
    cover_image_url: coverImageUrl,
    genres: formData.getAll("genres") as Genre[],
    platforms: formData.getAll("platforms") as Platform[],
    release_date: releaseDateVal || null,
    developer: (formData.get("developer") as string) || null,
    publisher: (formData.get("publisher") as string) || null,
    affiliate_url: (formData.get("affiliate_url") as string) || null,
  });

  if (error) return error.message;
  revalidatePath("/admin/games");
  revalidatePath("/games");
  redirect("/admin/games");
}

export async function updateGame(
  id: string,
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();
  const admin = createAdminClient();

  let coverImageUrl: string | null =
    (formData.get("existing_cover_image_url") as string) || null;
  const file = formData.get("cover_image_file") as File;
  if (file && file.size > 0) {
    const result = await uploadCoverImage(admin, file);
    if (typeof result === "string") return result;
    coverImageUrl = result.url;
  }

  const releaseDateVal = formData.get("release_date") as string;
  const { error } = await admin
    .from("games")
    .update({
      title: formData.get("title") as string,
      description: (formData.get("description") as string) || null,
      cover_image_url: coverImageUrl,
      genres: formData.getAll("genres") as Genre[],
      platforms: formData.getAll("platforms") as Platform[],
      release_date: releaseDateVal || null,
      developer: (formData.get("developer") as string) || null,
      publisher: (formData.get("publisher") as string) || null,
      affiliate_url: (formData.get("affiliate_url") as string) || null,
    })
    .eq("id", id);

  if (error) return error.message;
  revalidatePath("/admin/games");
  revalidatePath("/games");
  revalidatePath(`/games/${id}`);
  redirect("/admin/games");
}

export async function deleteGame(id: string): Promise<ActionState> {
  await requireAdmin();
  const admin = createAdminClient();
  const { error } = await admin.from("games").delete().eq("id", id);
  if (error) return error.message;
  revalidatePath("/admin/games");
  revalidatePath("/games");
  return null;
}

export async function deleteReview(id: string): Promise<ActionState> {
  await requireAdmin();
  const admin = createAdminClient();
  const { error } = await admin.from("reviews").delete().eq("id", id);
  if (error) return error.message;
  revalidatePath("/admin/reviews");
  return null;
}
