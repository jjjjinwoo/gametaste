"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Button from "@/components/ui/Button";
import Link from "next/link";

export default function SignupPage() {
  const router = useRouter();
  const supabase = createClient();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
      setError("아이디는 3~20자의 영문, 숫자, 밑줄(_)만 사용할 수 있습니다.");
      setLoading(false);
      return;
    }

    if (password.length < 8) {
      setError("비밀번호는 최소 8자 이상이어야 합니다.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username },
      },
    });

    if (error) {
      if (
        error.message.includes("already registered") ||
        error.code === "user_already_exists"
      ) {
        setError("이미 사용 중인 이메일입니다.");
      } else if (error.code === "over_email_send_rate_limit") {
        setError("이메일 발송 한도를 초과했습니다. 잠시 후 다시 시도해주세요.");
      } else {
        setError("회원가입 중 오류가 발생했습니다. 다시 시도해주세요.");
      }
      setLoading(false);
      return;
    }

    router.push("/onboarding");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-8">
        {/* 헤더 */}
        <div className="text-center space-y-3">
          <p className="font-pixel text-sm blink" style={{ color: "#00ff88" }}>
            ▶ NEW PLAYER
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
            className="font-retro text-lg"
            style={{ color: "rgba(0,224,255,0.6)" }}
          >
            무료로 가입하고 맞춤 추천을 받아보세요
          </p>
        </div>

        {/* 폼 */}
        <form
          onSubmit={handleSignup}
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
              minLength={3}
              maxLength={20}
              autoComplete="username"
              placeholder="영문·숫자·_ (3~20자)"
              className="retro-input w-full px-4 py-2.5 font-retro"
            />
          </div>

          <div className="space-y-1.5">
            <label
              className="block font-pixel text-sm"
              style={{ color: "rgba(0,224,255,0.7)" }}
            >
              EMAIL
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              placeholder="비밀번호 찾기에 사용됩니다"
              className="retro-input w-full px-4 py-2.5 font-retro"
            />
          </div>

          <div className="space-y-1.5">
            <label
              className="block font-pixel text-sm"
              style={{ color: "rgba(0,224,255,0.7)" }}
            >
              PASSWORD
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
            ▶ 회원가입
          </Button>
        </form>

        <p
          className="text-center font-retro text-base"
          style={{ color: "rgba(255,255,255,0.4)" }}
        >
          이미 계정이 있으신가요?{" "}
          <Link
            href="/login"
            className="transition-all"
            style={{ color: "#00e0ff" }}
          >
            로그인
          </Link>
        </p>
      </div>
    </div>
  );
}
