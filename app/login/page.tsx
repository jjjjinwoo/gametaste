"use client";

import { useState } from "react";
import { loginAction } from "./actions";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function LoginForm() {
  const searchParams = useSearchParams();
  const resetSuccess = searchParams.get("reset") === "success";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await loginAction(username, password);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-8">
        {/* 헤더 */}
        <div className="text-center space-y-3">
          <p className="font-pixel text-sm blink" style={{ color: "#00ff88" }}>
            ▶ PLAYER LOGIN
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
            계속하려면 로그인하세요
          </p>
        </div>

        {resetSuccess && (
          <p
            className="font-retro text-lg px-3 py-2 text-center"
            style={{
              color: "#00ff88",
              background: "rgba(0,255,136,0.08)",
              border: "1px solid rgba(0,255,136,0.3)",
            }}
          >
            ✓ 비밀번호가 성공적으로 변경되었습니다!
          </p>
        )}

        {/* 폼 */}
        <form
          onSubmit={handleLogin}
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
              placeholder="아이디 입력"
              className="retro-input w-full px-4 py-2.5 font-retro text-xl"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                className="block font-pixel text-sm"
                style={{ color: "rgba(0,224,255,0.7)" }}
              >
                PASSWORD
              </label>
              <Link
                href="/forgot-password"
                className="font-pixel text-xs transition-all"
                style={{ color: "rgba(0,224,255,0.5)" }}
              >
                비밀번호 찾기
              </Link>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              placeholder="••••••••"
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
            ▶ 로그인
          </Button>
        </form>

        <p
          className="text-center font-retro"
          style={{ color: "rgba(255,255,255,0.4)" }}
        >
          계정이 없으신가요?{" "}
          <Link
            href="/signup"
            className="transition-all"
            style={{ color: "#00e0ff" }}
          >
            회원가입
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
