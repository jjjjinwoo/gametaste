import { Review } from "@/types";
import { formatDate } from "@/lib/utils";
import StarRating from "@/components/ui/StarRating";

interface ReviewListProps {
  reviews: Review[];
  currentUserId?: string;
  onEdit?: (review: Review) => void;
  onDelete?: (reviewId: string) => void;
}

export default function ReviewList({
  reviews,
  currentUserId,
  onEdit,
  onDelete,
}: ReviewListProps) {
  if (reviews.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        <span className="text-3xl">📝</span>
        <p className="mt-2 text-sm">
          아직 리뷰가 없습니다. 첫 번째로 리뷰를 작성해보세요!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <div
          key={review.id}
          className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3"
        >
          {/* 헤더 */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-violet-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {review.user?.username?.[0]?.toUpperCase() ?? "?"}
              </div>
              <div>
                <p className="text-sm font-medium text-white">
                  {review.user?.username ?? "익명"}
                </p>
                <p className="text-xs text-slate-500">
                  {formatDate(review.created_at)}
                  {review.play_hours != null &&
                    ` · ${review.play_hours}시간 플레이`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  review.recommend
                    ? "bg-green-900/40 text-green-400"
                    : "bg-red-900/40 text-red-400"
                }`}
              >
                {review.recommend ? "👍 추천" : "👎 비추천"}
              </span>
              {currentUserId === review.user_id && (
                <div className="flex gap-1">
                  {onEdit && (
                    <button
                      onClick={() => onEdit(review)}
                      className="text-xs text-slate-500 hover:text-slate-300 transition-colors px-2 py-1"
                    >
                      수정
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => onDelete(review.id)}
                      className="text-xs text-slate-500 hover:text-red-400 transition-colors px-2 py-1"
                    >
                      삭제
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          <StarRating rating={review.rating} />

          {/* 장단점 */}
          {(review.pros || review.cons) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {review.pros && (
                <div className="bg-green-900/20 border border-green-800/30 rounded-lg px-3 py-2">
                  <p className="text-xs text-green-400 font-medium mb-1">
                    👍 장점
                  </p>
                  <p className="text-xs text-slate-300">{review.pros}</p>
                </div>
              )}
              {review.cons && (
                <div className="bg-red-900/20 border border-red-800/30 rounded-lg px-3 py-2">
                  <p className="text-xs text-red-400 font-medium mb-1">
                    👎 단점
                  </p>
                  <p className="text-xs text-slate-300">{review.cons}</p>
                </div>
              )}
            </div>
          )}

          {/* 본문 */}
          {review.body && (
            <p className="text-sm text-slate-300 leading-relaxed">
              {review.body}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
