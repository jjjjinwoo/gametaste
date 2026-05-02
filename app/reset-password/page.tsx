"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Button from "@/components/ui/Button";

export default function ResetPasswordPage() {
  const router = useRouter();
  const supabase = createClient();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (password.length < 8) {
      setError("비밀번호는 최소 8자 이상이어야 합니다.");
      setLoading(false);
      return;
    }

    if (password !== confirm) {
      setError("비밀번호가 일치하지 않습니다.");
      setLoading(false);
      return;
    }

    const { error: updateError } = await supabase.auth.updateUser({ password });

    if (updateError) {
      setError("비밀번호 변경에 실패했습니다. 링크가 만료되었을 수 있습니다.");
      setLoading(false);
      return;
    }

    router.push("/login?reset=success");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-8">
        {/* 헤더 */}
        <div className="text-center space-y-3">
          <p className="font-pixel text-sm blink" style={{ color: "#00ff88" }}>
            ▶ NEW PASSWORD
          </p>
          <h1
            className="font-pixel text-lg leading-loose"
            style={{
              color: "#ffbb00",
              textShadow: "0 0 20px rgba(255,187,0,0.7)",
            }}
          >
            GAME
            <br />
            TASTE
          </h1>
          <p
            className="font-retro text-xl"
            style={{ color: "rgba(0,224,255,0.6)" }}
          >
            새 비밀번호를 입력해주세요
          </p>
        </div>

        {/* 폼 */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 p-6"
          style={{
            background: "#0f0f2e",
            border: "1px solid rgba(0,224,255,0.25)",
            boxShadow: "0 0 30px rgba(0,224,255,0.08)",
          }}
        >
          <div className="space-y-1.5">
            <label
              className="block font-pixel text-sm"
              style={{ color: "rgba(0,224,255,0.7)" }}
            >
              NEW PASSWORD
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
              placeholder="최소 8자 이상"
              className="retro-input w-full px-4 py-2.5 font-retro text-xl"
            />
          </div>

          <div className="space-y-1.5">
            <label
              className="block font-pixel text-sm"
              style={{ color: "rgba(0,224,255,0.7)" }}
            >
              CONFIRM PASSWORD
            </label>
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
              placeholder="비밀번호 재입력"
              className="retro-input w-full px-4 py-2.5 font-retro text-xl"
            />
          </div>

          {error && (
            <p
              className="font-retro text-lg px-3 py-2"
              style={{
                color: "#ff4d4d",
                background: "rgba(255,77,77,0.08)",
                border: "1px solid rgba(255,77,77,0.3)",
              }}
            >
              ⚠ {error}
            </p>
          )}

          <Button type="submit" loading={loading} className="w-full" size="lg">
            ▶ 비밀번호 변경
          </Button>
        </form>
      </div>
    </div>
  );
}
