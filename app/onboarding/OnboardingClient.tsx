"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUpdatePreferences } from "@/hooks/useProfile";
import Button from "@/components/ui/Button";
import { Genre, Platform } from "@/types";

const GENRES: Genre[] = [
  "RPG",
  "FPS",
  "MOBA",
  "전략",
  "스포츠",
  "어드벤처",
  "퍼즐",
  "시뮬레이션",
  "인디",
  "공포",
  "액션",
  "플랫포머",
];

const PLATFORMS: Platform[] = ["PC", "PS5", "XBOX", "닌텐도", "모바일"];

interface OnboardingClientProps {
  userId: string;
}

export default function OnboardingClient({ userId }: OnboardingClientProps) {
  const router = useRouter();
  const updatePrefs = useUpdatePreferences();

  const [step, setStep] = useState(1);
  const [selectedGenres, setSelectedGenres] = useState<Genre[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>([]);
  const [playStyle, setPlayStyle] = useState<
    "casual" | "hardcore" | "mixed" | null
  >(null);
  const [weeklyHours, setWeeklyHours] = useState<number>(5);

  function toggleGenre(genre: Genre) {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre],
    );
  }

  function togglePlatform(platform: Platform) {
    setSelectedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform],
    );
  }

  async function handleComplete() {
    await updatePrefs.mutateAsync({
      userId,
      preferred_genres: selectedGenres,
      preferred_platforms: selectedPlatforms,
      play_style: playStyle,
      weekly_play_hours: weeklyHours,
      onboarding_completed: true,
    });
    router.push("/");
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 space-y-8">
      {/* 프로그레스 */}
      <div className="flex items-center gap-2">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`flex-1 h-1.5 rounded-full transition-colors ${
              s <= step ? "bg-violet-500" : "bg-slate-700"
            }`}
          />
        ))}
      </div>

      {/* Step 1: 장르 */}
      {step === 1 && (
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white">
              좋아하는 장르를 선택하세요
            </h2>
            <p className="text-slate-400 text-sm mt-1">복수 선택 가능</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {GENRES.map((genre) => (
              <button
                key={genre}
                onClick={() => toggleGenre(genre)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors border ${
                  selectedGenres.includes(genre)
                    ? "bg-violet-600 border-violet-500 text-white"
                    : "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
          <Button
            size="lg"
            className="w-full"
            disabled={selectedGenres.length === 0}
            onClick={() => setStep(2)}
          >
            다음 →
          </Button>
        </div>
      )}

      {/* Step 2: 플랫폼 */}
      {step === 2 && (
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white">
              사용하는 플랫폼을 선택하세요
            </h2>
            <p className="text-slate-400 text-sm mt-1">복수 선택 가능</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {PLATFORMS.map((platform) => (
              <button
                key={platform}
                onClick={() => togglePlatform(platform)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors border ${
                  selectedPlatforms.includes(platform)
                    ? "bg-blue-600 border-blue-500 text-white"
                    : "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {platform}
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              size="lg"
              className="flex-1"
              onClick={() => setStep(1)}
            >
              ← 이전
            </Button>
            <Button
              size="lg"
              className="flex-1"
              disabled={selectedPlatforms.length === 0}
              onClick={() => setStep(3)}
            >
              다음 →
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: 플레이 스타일 */}
      {step === 3 && (
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white">
              플레이 스타일을 알려주세요
            </h2>
          </div>

          <div className="space-y-3">
            {[
              {
                value: "casual",
                label: "캐주얼",
                desc: "가볍게 즐기는 편, 부담 없이",
              },
              {
                value: "hardcore",
                label: "하드코어",
                desc: "도전을 즐기고 깊이 파고드는 편",
              },
              {
                value: "mixed",
                label: "혼합",
                desc: "때에 따라 다르게 즐기는 편",
              },
            ].map(({ value, label, desc }) => (
              <button
                key={value}
                onClick={() => setPlayStyle(value as typeof playStyle)}
                className={`w-full text-left px-4 py-3 rounded-xl transition-colors border ${
                  playStyle === value
                    ? "bg-violet-900/40 border-violet-600 text-white"
                    : "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
                }`}
              >
                <div className="font-medium">{label}</div>
                <div className="text-xs text-slate-400 mt-0.5">{desc}</div>
              </button>
            ))}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              주간 평균 플레이 시간:{" "}
              <span className="text-violet-400">{weeklyHours}시간</span>
            </label>
            <input
              type="range"
              min={1}
              max={40}
              value={weeklyHours}
              onChange={(e) => setWeeklyHours(parseInt(e.target.value))}
              className="w-full accent-violet-500"
            />
            <div className="flex justify-between text-xs text-slate-600 mt-1">
              <span>1시간</span>
              <span>20시간</span>
              <span>40시간</span>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="secondary"
              size="lg"
              className="flex-1"
              onClick={() => setStep(2)}
            >
              ← 이전
            </Button>
            <Button
              size="lg"
              className="flex-1"
              disabled={!playStyle}
              loading={updatePrefs.isPending}
              onClick={handleComplete}
            >
              시작하기 🚀
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
