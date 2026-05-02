import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import HomeClient from "./(home)/HomeClient";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
      {/* 히어로 섹션 */}
      <section className="text-center space-y-8 py-12 relative">
        {/* 장식용 픽셀 요소 */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
          <span
            className="absolute top-6 left-8 text-3xl opacity-15"
            style={{ color: "#00e0ff" }}
          >
            ◄
          </span>
          <span
            className="absolute top-10 right-16 text-2xl opacity-15"
            style={{ color: "#ffbb00" }}
          >
            ★
          </span>
          <span
            className="absolute bottom-10 left-24 text-2xl opacity-10"
            style={{ color: "#ff4d4d" }}
          >
            ♦
          </span>
          <span
            className="absolute bottom-6 right-10 text-2xl opacity-15"
            style={{ color: "#00ff88" }}
          >
            ▲
          </span>
          <span
            className="absolute top-1/2 left-4 text-xl opacity-10"
            style={{ color: "#8a2be2" }}
          >
            ●
          </span>
          <span
            className="absolute top-1/3 right-4 text-xl opacity-10"
            style={{ color: "#ff4d4d" }}
          >
            ■
          </span>
        </div>

        {/* 뱃지 */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2"
          style={{
            border: "1px solid rgba(0,224,255,0.35)",
            background: "rgba(0,224,255,0.05)",
          }}
        >
          <span
            className="blink font-pixel text-sm"
            style={{ color: "#00ff88" }}
          >
            ▶
          </span>
          <span className="font-pixel text-sm" style={{ color: "#00e0ff" }}>
            AI 기반 개인화 게임 추천
          </span>
        </div>

        {/* 메인 타이틀 */}
        <div className="space-y-3">
          <h1
            className="font-pixel text-xl sm:text-2xl lg:text-3xl leading-loose"
            style={{
              color: "#ffffff",
              textShadow:
                "0 0 20px rgba(138,43,226,0.9), 0 0 40px rgba(138,43,226,0.5), 0 0 60px rgba(138,43,226,0.3)",
            }}
          >
            Find the perfect game
          </h1>
          <h1
            className="font-pixel text-xl sm:text-2xl lg:text-3xl leading-loose"
            style={{
              color: "#c084fc",
              textShadow:
                "0 0 20px rgba(138,43,226,0.8), 0 0 40px rgba(192,132,252,0.5)",
            }}
          >
            just for your taste
          </h1>
        </div>

        {/* 설명 */}
        <p
          className="font-retro text-lg max-w-2xl mx-auto leading-relaxed"
          style={{ color: "rgba(255,255,255,0.6)", lineHeight: "2" }}
        >
          단순 평점이 아닌, 내 플레이 스타일과 취향을 분석해
          <br />
          진짜 나에게 맞는 게임을 추천해드립니다.
        </p>

        {/* CTA 버튼 */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {user ? (
            <Link
              href="/recommendations"
              className="font-pixel text-sm px-8 py-4 transition-all w-full sm:w-auto text-center"
              style={{
                background: "#ffbb00",
                color: "#0d0d1a",
                border: "2px solid #ffbb00",
                boxShadow: "0 0 20px rgba(255,187,0,0.4)",
              }}
            >
              ▶ 내 추천 보기
            </Link>
          ) : (
            <>
              <Link
                href="/signup"
                className="font-pixel text-sm px-8 py-4 transition-all w-full sm:w-auto text-center"
                style={{
                  background: "#ffbb00",
                  color: "#0d0d1a",
                  border: "2px solid #ffbb00",
                  boxShadow: "0 0 20px rgba(255,187,0,0.4)",
                }}
              >
                ▶ 무료로 시작하기
              </Link>
              <Link
                href="/games"
                className="font-pixel text-sm px-8 py-4 transition-all w-full sm:w-auto text-center"
                style={{
                  background: "transparent",
                  color: "#00e0ff",
                  border: "2px solid #00e0ff",
                }}
              >
                게임 둘러보기
              </Link>
            </>
          )}
        </div>
      </section>

      {/* 취향 테스트 섹션 */}
      <section className="relative">
        {/* 상단 구분선 */}
        <div
          className="absolute -top-10 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(138,43,226,0.5), transparent)",
          }}
        />

        <Link
          href="/taste-test"
          className="block relative overflow-hidden transition-all duration-300 taste-test-link"
          style={{
            background:
              "linear-gradient(135deg, #0f0f2e 0%, #1a0f3e 50%, #0f0f2e 100%)",
          }}
        >
          {/* 배경 장식 */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
            <span
              className="absolute -top-4 -right-4 text-9xl opacity-[0.04]"
              style={{ color: "#8a2be2" }}
            >
              ?
            </span>
            <span
              className="absolute top-6 left-6 text-2xl opacity-10"
              style={{ color: "#ffbb00" }}
            >
              ★
            </span>
            <span
              className="absolute bottom-6 right-24 text-xl opacity-10"
              style={{ color: "#00e0ff" }}
            >
              ◆
            </span>
            <span
              className="absolute top-1/2 left-1/3 text-lg opacity-[0.06]"
              style={{ color: "#8a2be2" }}
            >
              ●
            </span>
            <span
              className="absolute bottom-8 left-16 text-lg opacity-[0.08]"
              style={{ color: "#ff4d4d" }}
            >
              ▲
            </span>
            {/* 그리드 라인 장식 */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(138,43,226,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(138,43,226,0.04) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          <div className="relative px-8 sm:px-12 py-10 sm:py-14">
            {/* 상단 레이블 */}
            <div className="flex items-center gap-2 mb-6">
              <span
                className="blink font-pixel text-sm"
                style={{ color: "#8a2be2" }}
              >
                ▶
              </span>
              <span
                className="font-pixel text-sm"
                style={{ color: "rgba(138,43,226,0.8)" }}
              >
                TASTE TEST
              </span>
              <div
                className="h-px flex-1 ml-2"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(138,43,226,0.4), transparent)",
                }}
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
              <div className="space-y-4 text-center sm:text-left">
                <h2
                  className="font-pixel text-lg sm:text-xl leading-loose"
                  style={{
                    color: "#ffffff",
                    textShadow:
                      "0 0 20px rgba(138,43,226,0.7), 0 0 40px rgba(138,43,226,0.3)",
                  }}
                >
                  당신의 게임 취향은?
                </h2>
                <p
                  className="font-retro text-2xl"
                  style={{ color: "rgba(192,132,252,0.8)" }}
                >
                  10문항으로 알아보는 나만의 게임 유형
                </p>

                {/* 유형 미리보기 배지 */}
                <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-1">
                  {[
                    "📖 스토리텔러",
                    "⚔️ 액션 마스터",
                    "🗺️ 탐험가",
                    "🧠 전략가",
                    "🌿 힐링 게이머",
                  ].map((t) => (
                    <span
                      key={t}
                      className="font-retro text-base px-3 py-1"
                      style={{
                        background: "rgba(138,43,226,0.1)",
                        border: "1px solid rgba(138,43,226,0.3)",
                        color: "rgba(192,132,252,0.7)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                  <span
                    className="font-retro text-base px-3 py-1"
                    style={{
                      background: "rgba(138,43,226,0.1)",
                      border: "1px solid rgba(138,43,226,0.3)",
                      color: "rgba(192,132,252,0.7)",
                    }}
                  >
                    🎮 올라운더
                  </span>
                </div>

                <p
                  className="font-retro text-lg"
                  style={{ color: "rgba(255,255,255,0.35)" }}
                >
                  약 1~2분 소요 · 10문항
                </p>
              </div>

              {/* CTA 버튼 */}
              <div className="shrink-0 flex flex-col items-center gap-3">
                <div
                  className="font-pixel text-sm px-10 py-5 text-center"
                  style={{
                    background: "rgba(138,43,226,0.2)",
                    color: "#c084fc",
                    border: "2px solid rgba(138,43,226,0.7)",
                    boxShadow:
                      "0 0 24px rgba(138,43,226,0.35), inset 0 0 16px rgba(138,43,226,0.1)",
                    textShadow: "0 0 10px rgba(192,132,252,0.8)",
                  }}
                >
                  ▶ 테스트 시작
                </div>
                <p
                  className="font-pixel text-[8px]"
                  style={{ color: "rgba(138,43,226,0.5)" }}
                >
                  무료 · 로그인 불필요
                </p>
              </div>
            </div>
          </div>

          {/* 하단 강조선 */}
          <div
            className="absolute bottom-0 left-0 h-0.5 w-full"
            style={{
              background:
                "linear-gradient(90deg, transparent, #8a2be2, transparent)",
            }}
          />
        </Link>
      </section>

      {/* 추천 게임 섹션 */}
      <section>
        <HomeClient userId={user?.id ?? null} />
      </section>
    </div>
  );
}
