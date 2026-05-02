"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import Image from "next/image";
import { ActionState } from "@/app/admin/actions";
import { Game, Genre, Platform } from "@/types";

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

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="font-pixel text-sm px-8 py-3 transition-all disabled:opacity-50 w-full sm:w-auto"
      style={{
        background: "#ffbb00",
        color: "#0d0d1a",
        border: "2px solid #ffbb00",
        boxShadow: pending ? "none" : "0 0 16px rgba(255,187,0,0.4)",
      }}
    >
      {pending ? "SAVING..." : "▶ SAVE GAME"}
    </button>
  );
}

interface GameFormProps {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  initialData?: Partial<Game>;
}

export default function GameForm({ action, initialData }: GameFormProps) {
  const [error, formAction] = useActionState(action, null);
  const [preview, setPreview] = useState<string | null>(
    initialData?.cover_image_url ?? null,
  );

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setPreview(URL.createObjectURL(file));
  }

  const inputClass = "retro-input w-full px-4 py-2.5 font-retro text-xl";
  const labelClass = "block font-pixel text-[8px] mb-1.5";
  const labelColor = "rgba(0,224,255,0.6)";

  return (
    <form action={formAction} className="space-y-6">
      {error && (
        <div
          className="px-4 py-3 font-retro text-lg"
          style={{
            color: "#ff4d4d",
            background: "rgba(255,77,77,0.08)",
            border: "1px solid rgba(255,77,77,0.35)",
          }}
        >
          ⚠ {error}
        </div>
      )}

      {/* 기본 정보 */}
      <div
        className="p-5 space-y-5"
        style={{
          background: "#0f0f2e",
          border: "1px solid rgba(0,224,255,0.2)",
        }}
      >
        <p
          className="font-pixel text-sm"
          style={{ color: "rgba(0,224,255,0.5)" }}
        >
          BASIC INFO
        </p>

        <div>
          <label className={labelClass} style={{ color: labelColor }}>
            TITLE *
          </label>
          <input
            name="title"
            type="text"
            required
            defaultValue={initialData?.title}
            placeholder="게임 타이틀"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} style={{ color: labelColor }}>
            DESCRIPTION
          </label>
          <textarea
            name="description"
            rows={4}
            defaultValue={initialData?.description ?? ""}
            placeholder="게임 설명..."
            className="retro-input w-full px-4 py-2.5 font-retro text-xl resize-none"
          />
        </div>

        <div>
          <label className={labelClass} style={{ color: labelColor }}>
            COVER IMAGE
          </label>
          <input
            type="hidden"
            name="existing_cover_image_url"
            value={initialData?.cover_image_url ?? ""}
          />
          <input
            name="cover_image_file"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="block w-full font-retro text-lg file:mr-4 file:py-2 file:px-4 file:border-0 file:font-pixel file:text-sm file:cursor-pointer"
            style={{
              color: "rgba(255,255,255,0.6)",
              background: "#0d0d1a",
              border: "1px solid rgba(0,224,255,0.25)",
              padding: "8px",
            }}
          />
          {preview && (
            <div className="mt-3 relative w-40 h-24">
              <Image
                src={preview}
                alt="cover preview"
                fill
                className="object-cover"
                style={{ border: "1px solid rgba(0,224,255,0.2)" }}
                unoptimized
              />
            </div>
          )}
        </div>
      </div>

      {/* 장르 선택 */}
      <div
        className="p-5 space-y-4"
        style={{
          background: "#0f0f2e",
          border: "1px solid rgba(138,43,226,0.25)",
        }}
      >
        <p
          className="font-pixel text-sm"
          style={{ color: "rgba(138,43,226,0.6)" }}
        >
          GENRES
        </p>
        <div className="flex flex-wrap gap-2">
          {GENRES.map((genre) => {
            const checked = initialData?.genres?.includes(genre) ?? false;
            return (
              <label
                key={genre}
                className="flex items-center gap-1.5 cursor-pointer font-pixel text-sm px-3 py-2 transition-all select-none"
                style={{
                  border: "1px solid rgba(138,43,226,0.35)",
                  color: "rgba(138,43,226,0.8)",
                }}
              >
                <input
                  type="checkbox"
                  name="genres"
                  value={genre}
                  defaultChecked={checked}
                  className="accent-purple-600"
                />
                {genre}
              </label>
            );
          })}
        </div>
      </div>

      {/* 플랫폼 선택 */}
      <div
        className="p-5 space-y-4"
        style={{
          background: "#0f0f2e",
          border: "1px solid rgba(0,224,255,0.2)",
        }}
      >
        <p
          className="font-pixel text-sm"
          style={{ color: "rgba(0,224,255,0.5)" }}
        >
          PLATFORMS
        </p>
        <div className="flex flex-wrap gap-2">
          {PLATFORMS.map((platform) => {
            const checked = initialData?.platforms?.includes(platform) ?? false;
            return (
              <label
                key={platform}
                className="flex items-center gap-1.5 cursor-pointer font-pixel text-sm px-3 py-2 transition-all select-none"
                style={{
                  border: "1px solid rgba(0,224,255,0.3)",
                  color: "rgba(0,224,255,0.7)",
                }}
              >
                <input
                  type="checkbox"
                  name="platforms"
                  value={platform}
                  defaultChecked={checked}
                  className="accent-cyan-500"
                />
                {platform}
              </label>
            );
          })}
        </div>
      </div>

      {/* 출시 정보 */}
      <div
        className="p-5 space-y-5"
        style={{
          background: "#0f0f2e",
          border: "1px solid rgba(0,255,136,0.2)",
        }}
      >
        <p
          className="font-pixel text-sm"
          style={{ color: "rgba(0,255,136,0.5)" }}
        >
          RELEASE INFO
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className={labelClass} style={{ color: labelColor }}>
              DEVELOPER
            </label>
            <input
              name="developer"
              type="text"
              defaultValue={initialData?.developer ?? ""}
              placeholder="개발사"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} style={{ color: labelColor }}>
              PUBLISHER
            </label>
            <input
              name="publisher"
              type="text"
              defaultValue={initialData?.publisher ?? ""}
              placeholder="퍼블리셔"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} style={{ color: labelColor }}>
              RELEASE DATE
            </label>
            <input
              name="release_date"
              type="date"
              defaultValue={initialData?.release_date ?? ""}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} style={{ color: labelColor }}>
              AFFILIATE URL
            </label>
            <input
              name="affiliate_url"
              type="url"
              defaultValue={initialData?.affiliate_url ?? ""}
              placeholder="https://..."
              className={inputClass}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <SubmitButton />
      </div>
    </form>
  );
}
