"use client";

import { useState } from "react";
import { useGame } from "@/hooks/useGames";
import { useReviews, useDeleteReview } from "@/hooks/useReviews";
import {
  useUpsertInteraction,
  useDeleteInteraction,
  useInteraction,
} from "@/hooks/useInteractions";
import Image from "next/image";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ReviewList from "@/components/reviews/ReviewList";
import ReviewForm from "@/components/reviews/ReviewForm";
import StarRating from "@/components/ui/StarRating";
import { formatDate } from "@/lib/utils";
import { Review } from "@/types";

interface GameDetailClientProps {
  id: string;
  userId: string | null;
}

export default function GameDetailClient({
  id,
  userId,
}: GameDetailClientProps) {
  const { data: game, isLoading: gameLoading } = useGame(id);
  const { data: reviews, isLoading: reviewsLoading } = useReviews(id);
  const { data: interactions } = useInteraction(id, userId);
  const upsertInteraction = useUpsertInteraction();
  const deleteInteraction = useDeleteInteraction();
  const deleteReview = useDeleteReview();

  const [showReviewForm, setShowReviewForm] = useState(false);
  const [editingReview, setEditingReview] = useState<Review | null>(null);

  const isWishlisted =
    interactions?.some((i) => i.type === "wishlist") ?? false;
  const isPlaying = interactions?.some((i) => i.type === "playing") ?? false;
  const myReview = reviews?.find((r) => r.user_id === userId);

  async function toggleWishlist() {
    if (isWishlisted) {
      await deleteInteraction.mutateAsync({ gameId: id, type: "wishlist" });
    } else {
      await upsertInteraction.mutateAsync({ gameId: id, type: "wishlist" });
    }
  }

  async function togglePlaying() {
    if (isPlaying) {
      await deleteInteraction.mutateAsync({ gameId: id, type: "playing" });
    } else {
      await upsertInteraction.mutateAsync({ gameId: id, type: "playing" });
    }
  }

  async function handleDeleteReview(reviewId: string) {
    if (confirm("리뷰를 삭제하시겠습니까?")) {
      await deleteReview.mutateAsync({ id: reviewId, gameId: id });
    }
  }

  if (gameLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-slate-800 rounded w-1/3" />
          <div className="h-64 bg-slate-800 rounded-xl" />
        </div>
      </div>
    );
  }

  if (!game) {
    return (
      <div className="text-center py-20 text-slate-500">
        <span className="text-4xl">🎮</span>
        <p className="mt-2">게임을 찾을 수 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* 게임 상세 헤더 */}
      <div className="flex flex-col sm:flex-row gap-8">
        {/* 커버 이미지 */}
        <div className="relative w-40 h-56 flex-shrink-0 bg-slate-800 rounded-xl overflow-hidden mx-auto sm:mx-0">
          {game.cover_image_url ? (
            <Image
              src={game.cover_image_url}
              alt={game.title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-5xl">
              🎮
            </div>
          )}
        </div>

        {/* 게임 정보 */}
        <div className="flex-1 space-y-4">
          <div>
            <h1 className="text-3xl font-bold text-white">{game.title}</h1>
            {game.developer && (
              <p className="text-slate-400 text-sm mt-1">
                {game.developer}
                {game.release_date && ` · ${formatDate(game.release_date)}`}
              </p>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-400">
                {game.avg_rating.toFixed(1)}
                <span className="text-base text-slate-500 font-normal">
                  {" "}
                  / 5
                </span>
              </div>
              <StarRating rating={game.avg_rating} />
              <div className="text-xs text-slate-500 mt-1">
                {game.review_count}개 리뷰
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {game.genres.map((g) => (
              <Badge key={g} variant="genre">
                {g}
              </Badge>
            ))}
            {game.platforms.map((p) => (
              <Badge key={p} variant="platform">
                {p}
              </Badge>
            ))}
          </div>

          {game.description && (
            <p className="text-slate-300 text-sm leading-relaxed">
              {game.description}
            </p>
          )}

          {/* 액션 버튼 */}
          {userId && (
            <div className="flex flex-wrap gap-2 pt-2">
              <Button
                variant={isWishlisted ? "primary" : "secondary"}
                size="sm"
                onClick={toggleWishlist}
                loading={
                  deleteInteraction.isPending || upsertInteraction.isPending
                }
              >
                {isWishlisted ? "❤️ 위시리스트" : "🤍 위시리스트"}
              </Button>
              <Button
                variant={isPlaying ? "primary" : "secondary"}
                size="sm"
                onClick={togglePlaying}
                loading={
                  deleteInteraction.isPending || upsertInteraction.isPending
                }
              >
                {isPlaying ? "🎮 플레이 중" : "▶️ 플레이 중"}
              </Button>
              {game.affiliate_url && (
                <a
                  href={game.affiliate_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium rounded-lg transition-colors bg-green-700 hover:bg-green-600 text-white px-3 py-1.5 text-sm"
                >
                  🛒 구매하기
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 리뷰 섹션 */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">리뷰</h2>
          {userId && !myReview && !showReviewForm && (
            <Button size="sm" onClick={() => setShowReviewForm(true)}>
              ✏️ 리뷰 작성
            </Button>
          )}
        </div>

        {/* 리뷰 작성 폼 */}
        {(showReviewForm || editingReview) && (
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">
                {editingReview ? "리뷰 수정" : "리뷰 작성"}
              </h3>
              <button
                onClick={() => {
                  setShowReviewForm(false);
                  setEditingReview(null);
                }}
                className="text-slate-500 hover:text-slate-300 text-sm"
              >
                취소
              </button>
            </div>
            <ReviewForm
              gameId={id}
              existingReview={editingReview ?? undefined}
              onSuccess={() => {
                setShowReviewForm(false);
                setEditingReview(null);
              }}
            />
          </div>
        )}

        {reviewsLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-32 bg-slate-800 rounded-xl animate-pulse"
              />
            ))}
          </div>
        ) : (
          <ReviewList
            reviews={reviews ?? []}
            currentUserId={userId ?? undefined}
            onEdit={(review) => {
              setEditingReview(review);
              setShowReviewForm(false);
            }}
            onDelete={handleDeleteReview}
          />
        )}
      </section>
    </div>
  );
}
