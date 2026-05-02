"use client";

import { useState } from "react";
import { useCreateReview, useUpdateReview } from "@/hooks/useReviews";
import Button from "@/components/ui/Button";
import { Review } from "@/types";

interface ReviewFormProps {
  gameId: string;
  existingReview?: Review;
  onSuccess?: () => void;
}

export default function ReviewForm({
  gameId,
  existingReview,
  onSuccess,
}: ReviewFormProps) {
  const [rating, setRating] = useState(existingReview?.rating ?? 3.5);
  const [pros, setPros] = useState(existingReview?.pros ?? "");
  const [cons, setCons] = useState(existingReview?.cons ?? "");
  const [body, setBody] = useState(existingReview?.body ?? "");
  const [playHours, setPlayHours] = useState(
    existingReview?.play_hours?.toString() ?? "",
  );
  const [recommend, setRecommend] = useState(existingReview?.recommend ?? true);

  const createReview = useCreateReview();
  const updateReview = useUpdateReview();

  const isEdit = !!existingReview;
  const isPending = createReview.isPending || updateReview.isPending;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const payload = {
      game_id: gameId,
      rating,
      pros: pros || null,
      cons: cons || null,
      body: body || null,
      play_hours: playHours ? parseInt(playHours) : null,
      recommend,
    };

    if (isEdit) {
      await updateReview.mutateAsync({ id: existingReview.id, ...payload });
    } else {
      await createReview.mutateAsync(payload);
    }

    onSuccess?.();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* 평점 */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          평점 <span className="text-violet-400">{rating.toFixed(1)}</span> / 5
        </label>
        <input
          type="range"
          min={0}
          max={5}
          step={0.5}
          value={rating}
          onChange={(e) => setRating(parseFloat(e.target.value))}
          className="w-full accent-violet-500"
        />
        <div className="flex justify-between text-xs text-slate-600 mt-1">
          <span>0</span>
          <span>2.5</span>
          <span>5</span>
        </div>
      </div>

      {/* 추천 여부 */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setRecommend(true)}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors border ${
            recommend
              ? "bg-green-900/40 border-green-600 text-green-400"
              : "bg-slate-800 border-slate-700 text-slate-500"
          }`}
        >
          👍 추천
        </button>
        <button
          type="button"
          onClick={() => setRecommend(false)}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors border ${
            !recommend
              ? "bg-red-900/40 border-red-600 text-red-400"
              : "bg-slate-800 border-slate-700 text-slate-500"
          }`}
        >
          👎 비추천
        </button>
      </div>

      {/* 플레이 시간 */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">
          플레이 시간 (선택)
        </label>
        <input
          type="number"
          min={0}
          placeholder="예: 42"
          value={playHours}
          onChange={(e) => setPlayHours(e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
        />
      </div>

      {/* 장점 */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">
          장점 (선택)
        </label>
        <input
          type="text"
          placeholder="이 게임의 좋은 점은?"
          value={pros}
          onChange={(e) => setPros(e.target.value)}
          maxLength={200}
          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
        />
      </div>

      {/* 단점 */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">
          단점 (선택)
        </label>
        <input
          type="text"
          placeholder="이 게임의 아쉬운 점은?"
          value={cons}
          onChange={(e) => setCons(e.target.value)}
          maxLength={200}
          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
        />
      </div>

      {/* 본문 */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">
          상세 리뷰 (선택)
        </label>
        <textarea
          placeholder="자세한 리뷰를 작성해주세요..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={4}
          maxLength={2000}
          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm resize-none"
        />
        <p className="text-xs text-slate-600 mt-1 text-right">
          {body.length}/2000
        </p>
      </div>

      {(createReview.isError || updateReview.isError) && (
        <p className="text-sm text-red-400">
          오류가 발생했습니다. 다시 시도해주세요.
        </p>
      )}

      <Button type="submit" loading={isPending} className="w-full" size="lg">
        {isEdit ? "리뷰 수정" : "리뷰 작성"}
      </Button>
    </form>
  );
}
