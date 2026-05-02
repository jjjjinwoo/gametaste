"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

const QUESTIONS = [
  {
    id: 1,
    question: "게임을 할 때 가장 중요한 건?",
    options: [
      { label: "깊이 있는 스토리", tags: ["스토리", "스토리텔링"] },
      { label: "손에 땀을 쥐는 전투", tags: ["액션", "타격감"] },
      { label: "자유로운 탐험", tags: ["오픈월드", "탐험"] },
      { label: "머리를 쓰는 퍼즐", tags: ["퍼즐", "두뇌"] },
    ],
  },
  {
    id: 2,
    question: "선호하는 게임 속도는?",
    options: [
      { label: "느긋하게 즐기는 힐링", tags: ["힐링", "생활", "시뮬"] },
      { label: "빠른 템포의 긴장감", tags: ["FPS", "액션", "빠른템포"] },
      { label: "전략적으로 차근차근", tags: ["전략", "RTS", "전술"] },
      { label: "내 페이스대로", tags: ["오픈월드", "어드벤처"] },
    ],
  },
  {
    id: 3,
    question: "가장 끌리는 세계관은?",
    options: [
      { label: "현대/미래 SF", tags: ["SF", "사이버펑크", "미래"] },
      { label: "중세 판타지", tags: ["판타지", "RPG", "중세"] },
      { label: "일상과 가까운 현실", tags: ["현실", "일상", "드라마"] },
      { label: "기묘하고 독특한 세계", tags: ["독특함", "인디", "아트"] },
    ],
  },
  {
    id: 4,
    question: "게임 난이도는 어떻게?",
    options: [
      {
        label: "도전! 죽어도 다시 간다",
        tags: ["도전", "하드코어", "소울라이크"],
      },
      { label: "적당히 어렵게", tags: ["밸런스", "액션"] },
      { label: "스토리 집중하고 싶어", tags: ["스토리", "쉬움"] },
      { label: "그때그때 조절", tags: ["어드벤처", "RPG"] },
    ],
  },
  {
    id: 5,
    question: "함께 플레이하고 싶다면?",
    options: [
      { label: "혼자 몰입하는 게 최고", tags: ["싱글플레이", "몰입"] },
      { label: "친구랑 협력 플레이", tags: ["협력", "멀티플레이"] },
      { label: "전 세계 유저와 경쟁", tags: ["PVP", "경쟁", "온라인"] },
      { label: "상관없음", tags: [] },
    ],
  },
  {
    id: 6,
    question: "게임 후 가장 기억에 남는 건?",
    options: [
      { label: '"그 결말 진짜..." 여운', tags: ["스토리", "감동", "여운"] },
      { label: '"그 보스 너무 어려웠어"', tags: ["도전", "보스전"] },
      { label: '"그 장면 진짜 예뻤어"', tags: ["그래픽", "비주얼", "아트"] },
      {
        label: '"그 선택 달리 했어야 했는데"',
        tags: ["선택지", "분기", "스토리"],
      },
    ],
  },
  {
    id: 7,
    question: "좋아하는 캐릭터 유형은?",
    options: [
      { label: "나만의 캐릭터 커스터마이징", tags: ["커스텀", "RPG"] },
      { label: "매력 넘치는 고정 주인공", tags: ["히어로", "스토리"] },
      { label: "전략적인 유닛/파티", tags: ["JRPG", "전략", "파티"] },
      { label: "캐릭터보다 시스템이 중요", tags: ["시스템", "플랫포머"] },
    ],
  },
  {
    id: 8,
    question: "한 게임을 얼마나 하나요?",
    options: [
      { label: "엔딩 보면 끝, 다음 게임으로", tags: ["스토리", "완주"] },
      { label: "100% 달성할 때까지", tags: ["하드코어", "도전", "수집"] },
      { label: "오래오래 즐기는 편", tags: ["라이프사이클", "멀티", "생활"] },
      { label: "그때그때 다름", tags: [] },
    ],
  },
  {
    id: 9,
    question: "게임 음악은?",
    options: [
      { label: "음악이 게임의 반이다", tags: ["감성", "음악", "감동"] },
      { label: "분위기 맞으면 좋음", tags: ["어드벤처", "RPG"] },
      { label: "그냥 배경음", tags: [] },
      { label: "내 플레이리스트 켜놓음", tags: [] },
    ],
  },
  {
    id: 10,
    question: "게임 속 '이것'만큼은 양보 못 해!",
    options: [
      { label: "탄탄한 세계관과 설정", tags: ["스토리", "설정", "세계관"] },
      {
        label: "쾌적하고 직관적인 조작감",
        tags: ["액션", "타격감", "인터페이스"],
      },
      { label: "다양한 빌드와 전략 선택지", tags: ["전략", "RPG", "빌드"] },
      { label: "아름다운 비주얼", tags: ["그래픽", "비주얼", "아트"] },
    ],
  },
] as const;

type Option = (typeof QUESTIONS)[number]["options"][number];

const RESULT_TYPES = [
  {
    condition: (tags: string[]) =>
      count(tags, ["스토리", "감동", "여운", "선택지"]) >= 4,
    type: "스토리텔러",
    emoji: "📖",
    desc: "당신은 게임 속 이야기에 깊이 빠져드는 타입! 탄탄한 시나리오와 감동적인 결말이 있는 게임을 특히 좋아합니다.",
    recs: [
      "라스트 오브 어스",
      "디트로이트: 비컴 휴먼",
      "니어 오토마타",
      "페르소나 시리즈",
    ],
  },
  {
    condition: (tags: string[]) =>
      count(tags, ["액션", "도전", "타격감", "하드코어"]) >= 4,
    type: "액션 마스터",
    emoji: "⚔️",
    desc: "손끝에 전해지는 타격감과 짜릿한 도전을 즐기는 타입! 어려울수록 더 재미있습니다.",
    recs: [
      "데빌 메이 크라이 5",
      "젤다의 전설: 야생의 숨결",
      "세키로",
      "할로우 나이트",
    ],
  },
  {
    condition: (tags: string[]) =>
      count(tags, ["오픈월드", "탐험", "어드벤처"]) >= 3,
    type: "자유로운 탐험가",
    emoji: "🗺️",
    desc: "광활한 세계를 자유롭게 누비는 것이 즐거운 타입! 숨겨진 곳을 찾아내는 것에서 희열을 느낍니다.",
    recs: [
      "젤다의 전설: 왕국의 눈물",
      "레드 데드 리뎀션2",
      "엘든 링",
      "고스트 오브 쓰시마",
    ],
  },
  {
    condition: (tags: string[]) =>
      count(tags, ["전략", "RTS", "전술", "빌드"]) >= 3,
    type: "전략의 귀재",
    emoji: "🧠",
    desc: "한 수 앞을 내다보며 치밀하게 계획하는 타입! 전략이 맞아떨어질 때 쾌감이 최고입니다.",
    recs: ["스타크래프트2", "발더스 게이트 3", "유니콘 오버로드", "XCOM"],
  },
  {
    condition: (tags: string[]) => count(tags, ["힐링", "생활", "시뮬"]) >= 2,
    type: "힐링 게이머",
    emoji: "🌿",
    desc: "게임으로 재충전하는 타입! 느긋한 속도로 나만의 세계를 꾸미는 게 최고입니다.",
    recs: ["동물의 숲", "스타듀 밸리", "모여봐요 동물의 숲"],
  },
  {
    condition: () => true,
    type: "올라운더",
    emoji: "🎮",
    desc: "특정 장르에 얽매이지 않고 재미있으면 다 즐기는 타입! 어떤 게임이든 금방 적응하는 적응력이 강점.",
    recs: ["GTA 5", "위쳐 3", "사이버펑크 2077", "호그와트 레거시"],
  },
] as const;

function count(tags: string[], keywords: string[]) {
  return tags.filter((t) => keywords.includes(t)).length;
}

function getResult(tags: string[]) {
  return (
    RESULT_TYPES.find((r) => r.condition(tags)) ??
    RESULT_TYPES[RESULT_TYPES.length - 1]
  );
}

export default function TasteTestClient() {
  const router = useRouter();
  const [step, setStep] = useState(0); // 0 = intro
  const [selected, setSelected] = useState<Option[]>([]);
  const [result, setResult] = useState<(typeof RESULT_TYPES)[number] | null>(
    null,
  );
  const [gameLinks, setGameLinks] = useState<Record<string, string>>({}); // title -> id

  const current = step >= 1 && step <= 10 ? QUESTIONS[step - 1] : null;
  const progress = step >= 1 ? Math.round((step / 10) * 100) : 0;

  function handleSelect(option: Option) {
    const next = [...selected, option];
    setSelected(next);
    if (step < 10) {
      setStep(step + 1);
    } else {
      const allTags = next.flatMap((o) => [...o.tags]);
      setResult(getResult(allTags));
      setStep(11);
    }
  }

  function restart() {
    setStep(0);
    setSelected([]);
    setResult(null);
    setGameLinks({});
  }

  // 결과가 나오면 추천 게임 ID 조회
  useEffect(() => {
    if (!result) return;
    const supabase = createClient();
    supabase
      .from("games")
      .select("id, title")
      .in("title", [...result.recs])
      .then(({ data }) => {
        if (!data) return;
        const map: Record<string, string> = {};
        data.forEach((g) => {
          map[g.title] = g.id;
        });
        setGameLinks(map);
      });
  }, [result]);

  // 인트로
  if (step === 0) {
    return (
      <div className="max-w-xl mx-auto text-center space-y-8 py-8">
        <div>
          <p
            className="font-pixel text-sm"
            style={{ color: "rgba(255,77,77,0.8)" }}
          >
            ▶ TASTE TEST
          </p>
          <h1
            className="font-pixel text-lg mt-3 leading-loose"
            style={{
              color: "#ffbb00",
              textShadow: "0 0 15px rgba(255,187,0,0.6)",
            }}
          >
            당신의 게임 취향은?
          </h1>
          <p
            className="font-retro text-2xl mt-2"
            style={{ color: "rgba(0,224,255,0.7)" }}
          >
            10문항 테스트
          </p>
        </div>

        <div
          className="p-6 space-y-4 text-left"
          style={{
            background: "#0f0f2e",
            border: "1px solid rgba(0,224,255,0.2)",
          }}
        >
          {[
            "10개의 질문에 답하면 게임 취향 유형을 알려드려요",
            "각 항목에서 가장 끌리는 것을 선택하세요",
            "소요 시간은 약 1~2분",
          ].map((text, i) => (
            <p
              key={i}
              className="font-retro text-xl"
              style={{ color: "rgba(255,255,255,0.6)" }}
            >
              <span style={{ color: "#00e0ff" }}>0{i + 1}.</span> {text}
            </p>
          ))}
        </div>

        <button
          onClick={() => setStep(1)}
          className="font-pixel text-sm px-10 py-4 transition-all w-full"
          style={{
            background: "#ffbb00",
            color: "#0d0d1a",
            border: "2px solid #ffbb00",
            boxShadow: "0 0 20px rgba(255,187,0,0.4)",
          }}
        >
          ▶ START
        </button>
      </div>
    );
  }

  // 결과 화면
  if (step === 11 && result) {
    return (
      <div className="max-w-xl mx-auto text-center space-y-8 py-8">
        <div>
          <p
            className="font-pixel text-sm"
            style={{ color: "rgba(0,255,136,0.8)" }}
          >
            ✓ RESULT
          </p>
          <div className="text-6xl mt-4">{result.emoji}</div>
          <h2
            className="font-pixel text-base mt-4"
            style={{
              color: "#ffbb00",
              textShadow: "0 0 15px rgba(255,187,0,0.6)",
            }}
          >
            {result.type}
          </h2>
        </div>

        <div
          className="p-6 text-left space-y-4"
          style={{
            background: "#0f0f2e",
            border: "1px solid rgba(0,255,136,0.3)",
          }}
        >
          <p
            className="font-retro text-xl leading-relaxed"
            style={{ color: "rgba(255,255,255,0.8)" }}
          >
            {result.desc}
          </p>
          <div>
            <p
              className="font-pixel text-[8px] mb-3"
              style={{ color: "rgba(0,224,255,0.5)" }}
            >
              이런 게임 어때요?
            </p>
            <div className="flex flex-wrap gap-2">
              {result.recs.map((rec) => {
                const id = gameLinks[rec];
                const inner = (
                  <span
                    className="font-retro text-lg px-3 py-1 transition-all"
                    style={{
                      background: "rgba(0,224,255,0.08)",
                      border: "1px solid rgba(0,224,255,0.3)",
                      color: "#00e0ff",
                      display: "inline-block",
                    }}
                  >
                    {rec}
                  </span>
                );
                return id ? (
                  <Link
                    key={rec}
                    href={`/games/${id}`}
                    style={{ textDecoration: "none" }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget.firstChild as HTMLElement;
                      if (el) {
                        el.style.borderColor = "#00e0ff";
                        el.style.background = "rgba(0,224,255,0.18)";
                        el.style.boxShadow = "0 0 10px rgba(0,224,255,0.25)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget.firstChild as HTMLElement;
                      if (el) {
                        el.style.borderColor = "rgba(0,224,255,0.3)";
                        el.style.background = "rgba(0,224,255,0.08)";
                        el.style.boxShadow = "none";
                      }
                    }}
                  >
                    {inner}
                  </Link>
                ) : (
                  <span key={rec}>{inner}</span>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={restart}
            className="flex-1 font-pixel text-sm px-6 py-3 transition-all"
            style={{
              background: "transparent",
              color: "#00e0ff",
              border: "2px solid #00e0ff",
            }}
          >
            ↺ 다시 하기
          </button>
          <button
            onClick={() => router.push("/games")}
            className="flex-1 font-pixel text-sm px-6 py-3 transition-all"
            style={{
              background: "#ffbb00",
              color: "#0d0d1a",
              border: "2px solid #ffbb00",
              boxShadow: "0 0 16px rgba(255,187,0,0.4)",
            }}
          >
            ▶ 게임 보러 가기
          </button>
        </div>
      </div>
    );
  }

  // 질문 화면
  if (!current) return null;

  return (
    <div className="max-w-xl mx-auto space-y-8 py-8">
      {/* 프로그레스 */}
      <div className="space-y-2">
        <div className="flex justify-between">
          <span
            className="font-pixel text-[8px]"
            style={{ color: "rgba(0,224,255,0.5)" }}
          >
            {step} / 10
          </span>
          <span
            className="font-pixel text-[8px]"
            style={{ color: "rgba(0,224,255,0.5)" }}
          >
            {progress}%
          </span>
        </div>
        <div
          className="h-1.5 w-full"
          style={{
            background: "rgba(0,224,255,0.1)",
            border: "1px solid rgba(0,224,255,0.2)",
          }}
        >
          <div
            className="h-full transition-all duration-500"
            style={{
              width: `${progress}%`,
              background: "#00e0ff",
              boxShadow: "0 0 8px rgba(0,224,255,0.8)",
            }}
          />
        </div>
      </div>

      {/* 질문 */}
      <div
        className="p-6"
        style={{
          background: "#0f0f2e",
          border: "1px solid rgba(255,187,0,0.25)",
        }}
      >
        <p
          className="font-pixel text-[8px] mb-3"
          style={{ color: "rgba(255,187,0,0.5)" }}
        >
          Q{step.toString().padStart(2, "0")}
        </p>
        <p
          className="font-pixel text-sm leading-loose"
          style={{ color: "#ffffff" }}
        >
          {current.question}
        </p>
      </div>

      {/* 선택지 */}
      <div className="space-y-3">
        {current.options.map((option, i) => (
          <button
            key={i}
            onClick={() => handleSelect(option)}
            className="w-full text-left px-5 py-4 font-retro text-xl transition-all"
            style={{
              background: "#0f0f2e",
              border: "1px solid rgba(0,224,255,0.2)",
              color: "rgba(255,255,255,0.75)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "#00e0ff";
              (e.currentTarget as HTMLButtonElement).style.color = "#00e0ff";
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                "0 0 12px rgba(0,224,255,0.15)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "rgba(0,224,255,0.2)";
              (e.currentTarget as HTMLButtonElement).style.color =
                "rgba(255,255,255,0.75)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
            }}
          >
            <span
              className="font-pixel text-[8px] mr-3"
              style={{ color: "rgba(0,224,255,0.4)" }}
            >
              {String.fromCharCode(65 + i)}.
            </span>
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
