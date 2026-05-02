import { createClient } from "@/lib/supabase/server";
import GameDetailClient from "./GameDetailClient";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function GamePage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return <GameDetailClient id={id} userId={user?.id ?? null} />;
}
