"use client";

import { useState } from "react";
import { forgotPasswordAction } from "./actions";
import Button from "@/components/ui/Button";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await forgotPasswordAction(username);

    if (result.error) {
      setError(result.error);
      setLoading(false);
      return;
    }

    setSent(true);
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-8">
        {/* 헤더 */}
        <div className="text-center space-y-3">
          <p className="font-pixel text-sm blink" style={{ color: "#ffbb00" }}>
            ▶ PASSWORD RESET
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
            {sent
              ? "이메일을 확인해주세요"
              : "가입 시 등록한 아이디를 입력하세요"}
          </p>
        </div>

        {sent ? (
          /* 발송 완료 */
          <div
            className="p-6 text-center space-y-4"
            style={{
              background: "#0f0f2e",
              border: "1px solid rgba(0,255,136,0.3)",
              boxShadow: "0 0 30px rgba(0,255,136,0.08)",
            }}
          >
            <p
              className="font-pixel text-sm leading-loose"
              style={{ color: "#00ff88" }}
            >
              ✓ MAIL SENT
            </p>
            <p
              className="font-retro text-xl"
              style={{ color: "rgba(255,255,255,0.7)" }}
            >
              가입한 이메일로 비밀번호 재설정 링크를 발송했습니다.
              <br />
              이메일함을 확인해주세요.
            </p>
            <Link
              href="/login"
              className="block font-pixel text-sm mt-4"
              style={{ color: "#00e0ff" }}
            >
              ← 로그인으로 돌아가기
            </Link>
          </div>
        ) : (
          /* 입력 폼 */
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
                ID
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete="username"
                placeholder="가입한 아이디 입력"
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

            <Button
              type="submit"
              loading={loading}
              className="w-full"
              size="lg"
            >
              ▶ 재설정 메일 발송
            </Button>
          </form>
        )}

        <p
          className="text-center font-retro text-xl"
          style={{ color: "rgba(255,255,255,0.4)" }}
        >
          <Link
            href="/login"
            className="transition-all"
            style={{ color: "#00e0ff" }}
          >
            ← 로그인으로 돌아가기
          </Link>
        </p>
      </div>
    </div>
  );
}
