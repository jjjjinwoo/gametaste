import { createAdminClient } from "@/lib/supabase/admin";
import { updateGame } from "@/app/admin/actions";
import GameForm from "../../_components/GameForm";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Game } from "@/types";

interface EditGamePageProps {
  params: Promise<{ id: string }>;
}

export default async function EditGamePage({ params }: EditGamePageProps) {
  const { id } = await params;
  const admin = createAdminClient();
  const { data: game } = await admin
    .from("games")
    .select("*")
    .eq("id", id)
    .single();

  if (!game) notFound();

  const updateGameWithId = updateGame.bind(null, id);

  return (
    <div className="p-8 space-y-8 max-w-3xl">
      {/* 헤더 */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Link
            href="/admin/games"
            className="font-pixel text-[8px] transition-all"
            style={{ color: "rgba(0,224,255,0.5)" }}
          >
            ← GAMES
          </Link>
        </div>
        <h1
          className="font-pixel text-xl"
          style={{
            color: "#ffbb00",
            textShadow: "0 0 12px rgba(255,187,0,0.6)",
          }}
        >
          EDIT GAME
        </h1>
        <p
          className="font-retro text-xl mt-2"
          style={{ color: "rgba(0,224,255,0.5)" }}
        >
          {(game as Game).title}
        </p>
      </div>

      <GameForm action={updateGameWithId} initialData={game as Game} />
    </div>
  );
}
