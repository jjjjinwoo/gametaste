import Image from "next/image";
import Link from "next/link";
import { Game } from "@/types";
import Badge from "@/components/ui/Badge";
import StarRating from "@/components/ui/StarRating";

interface GameCardProps {
  game: Game;
  recommendReason?: string;
}

export default function GameCard({ game, recommendReason }: GameCardProps) {
  return (
    <Link href={`/games/${game.id}`} className="block h-full">
      <div
        className="h-full flex flex-col transition-all duration-200"
        style={{
          background: "#0f0f2e",
          border: "1px solid rgba(0,224,255,0.18)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.borderColor =
            "rgba(0,224,255,0.6)";
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            "0 0 20px rgba(0,224,255,0.15)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.borderColor =
            "rgba(0,224,255,0.18)";
          (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
        }}
      >
        {/* 커버 이미지 */}
        <div
          className="relative aspect-[3/4] overflow-hidden"
          style={{ background: "#0d0d1a" }}
        >
          {game.cover_image_url ? (
            <Image
              src={game.cover_image_url}
              alt={game.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl">
              🎮
            </div>
          )}
          {/* 평점 오버레이 */}
          <div
            className="absolute top-2 right-2 px-2 py-1"
            style={{
              background: "rgba(13,13,26,0.92)",
              border: "1px solid rgba(255,187,0,0.45)",
            }}
          >
            <span
              className="font-pixel text-sm"
              style={{
                color: "#ffbb00",
                textShadow: "0 0 6px rgba(255,187,0,0.8)",
              }}
            >
              {game.avg_rating.toFixed(1)}
            </span>
          </div>
        </div>

        {/* 게임 정보 */}
        <div className="p-3 flex flex-col gap-2 flex-1">
          <h3
            className="font-pixel text-sm line-clamp-2 leading-relaxed"
            style={{ color: "#ffffff" }}
          >
            {game.title}
          </h3>

          <div className="flex flex-wrap gap-1">
            {game.genres.slice(0, 2).map((genre) => (
              <Badge key={genre} variant="genre">
                {genre}
              </Badge>
            ))}
          </div>

          <StarRating rating={game.avg_rating} />

          <p
            className="font-retro text-base"
            style={{ color: "rgba(0,224,255,0.35)" }}
          >
            리뷰 {game.review_count.toLocaleString()}개
          </p>

          {/* 추천 이유 */}
          {recommendReason && (
            <div
              className="mt-auto pt-2"
              style={{ borderTop: "1px solid rgba(0,224,255,0.1)" }}
            >
              <p
                className="font-retro text-base line-clamp-2"
                style={{ color: "#00ff88" }}
              >
                ▶ {recommendReason}
              </p>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
