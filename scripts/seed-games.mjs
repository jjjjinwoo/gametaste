import { config } from "dotenv";
import { resolve } from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
config({ path: resolve(__dirname, "../.env.local") });
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

const RAWG_KEY = process.env.RAWG_API_KEY;

const games = [
  ["Fighting Ace Man", "파이팅 에이스맨", ["인생게임", "히어로", "스토리"]],
  ["Animal Crossing: New Horizons", "동물의 숲", ["인생게임", "힐링", "생활"]],
  ["Persona 5 Royal", "페르소나5", ["인생게임", "JRPG", "스토리"]],
  ["Phoenix Wright: Ace Attorney Trilogy", "역전재판 시리즈", ["인생게임", "추리", "스토리"]],
  ["The Legend of Zelda: Breath of the Wild", "젤다의 전설: 야생의 숨결", ["인생게임", "오픈월드", "모험"]],

  ["Resident Evil 4", "레지던트이블4 리메이크", ["수작", "액션", "호러"]],
  ["Digimon Story: Cyber Sleuth", "디지몬 스토리 사이버 슬루스", ["수작", "디지몬", "JRPG"]],
  ["Hollow Knight", "할로우 나이트", ["수작", "메트로배니아", "도전"]],
  ["Marvel's Spider-Man Remastered", "마블 스파이더맨", ["수작", "히어로", "액션"]],
  ["Batman: Arkham Knight", "배트맨 아캄 나이트", ["수작", "히어로", "액션"]],
  ["Grand Theft Auto V", "GTA 5", ["수작", "오픈월드", "범죄"]],
  ["Hogwarts Legacy", "호그와트 레거시", ["수작", "판타지", "오픈월드"]],
  ["Like a Dragon: Infinite Wealth", "용과 같이8", ["수작", "JRPG", "스토리"]],
  ["Marvel's Spider-Man 2", "마블 스파이더맨2", ["수작", "히어로", "액션"]],
  ["Red Dead Redemption 2", "레드 데드 리뎀션2", ["수작", "오픈월드", "스토리"]],
  ["Hollow Knight: Silksong", "실크송", ["수작", "메트로배니아", "도전"]],
  ["StarCraft", "스타크래프트1", ["수작", "RTS", "SF"]],
  ["StarCraft II: Wings of Liberty", "스타크래프트2", ["수작", "RTS", "SF"]],

  ["God of War", "갓 오브 워 4", ["완료", "액션", "스토리"]],
  ["Portal", "포탈", ["완료", "퍼즐", "SF"]],
  ["Detroit: Become Human", "디트로이트 비컴 휴먼", ["완료", "선택지", "스토리"]],
  ["Yakuza 0", "용과 같이 0", ["완료", "스토리", "액션"]],
  ["Yakuza Kiwami", "용과 같이 극1", ["완료", "스토리", "액션"]],
  ["Yakuza Kiwami 2", "용과 같이 극2", ["완료", "스토리", "액션"]],
  ["Yakuza: Like a Dragon", "용과 같이7", ["완료", "JRPG", "스토리"]],
  ["The Last of Us Part I", "라스트 오브 어스 파트1", ["완료", "스토리", "생존"]],
  ["The Last of Us Part II", "라스트 오브 어스 파트2", ["완료", "스토리", "생존"]],
  ["Unicorn Overlord", "유니콘 오버로드", ["완료", "전략", "JRPG"]],
  ["Final Fantasy VII Remake", "파이널 판타지 리메이크", ["완료", "JRPG", "스토리"]],
  ["Monster Hunter: World", "몬스터헌터 월드", ["완료", "액션", "헌팅"]],
  ["Monster Hunter Wilds", "몬스터헌터 와일즈", ["완료", "액션", "헌팅"]],
  ["Judgment", "저지 아이즈", ["완료", "추리", "액션"]],
  ["Ghost of Tsushima", "고스트 오브 쓰시마", ["완료", "오픈월드", "사무라이"]],
  ["Little Nightmares", "리틀 나이트메어 1", ["완료", "호러", "퍼즐"]],
  ["Little Nightmares II", "리틀 나이트메어 2", ["완료", "호러", "퍼즐"]],
  ["Lost Judgment", "로스트 저지먼트", ["완료", "추리", "액션"]],
  ["Dynasty Warriors: Origins", "진삼국무쌍 오리진", ["완료", "무쌍", "액션"]],
  ["Cult of the Lamb", "컬트오브램브", ["완료", "인디", "로그라이크"]],

  ["The Witcher 3: Wild Hunt", "더 위쳐 3", ["추천", "오픈월드", "스토리"]],
  ["Cyberpunk 2077", "사이버펑크 2077", ["추천", "오픈월드", "SF"]],
  ["BioShock Infinite", "바이오쇼크 인피니트", ["추천", "스토리", "FPS"]],
  ["NieR: Automata", "니어 오토마타", ["추천", "스토리", "액션"]],
  ["Uncharted 4: A Thief's End", "언차티드 4", ["추천", "어드벤처", "스토리"]],
  ["Red Dead Redemption", "레드 데드 리뎀션1", ["추천", "오픈월드", "스토리"]],
  ["The Legend of Zelda: Tears of the Kingdom", "젤다 왕국의 눈물", ["추천", "오픈월드", "모험"]],
  ["Elden Ring", "엘든 링", ["추천", "오픈월드", "도전"]],
  ["Sekiro: Shadows Die Twice", "세키로", ["추천", "액션", "도전"]],
  ["God of War Ragnarok", "갓 오브 워 라그나로크", ["추천", "액션", "스토리"]],
  ["Marvel's Guardians of the Galaxy", "마블 가디언즈 오브 갤럭시", ["추천", "히어로", "스토리"]],
  ["Disco Elysium", "디스코 엘리시움", ["추천", "스토리", "RPG"]],
  ["Heavy Rain", "헤비 레인", ["추천", "선택지", "스토리"]],
  ["Beyond: Two Souls", "비욘드 투 소울즈", ["추천", "선택지", "스토리"]],
  ["A Plague Tale: Innocence", "플래그 테일 이노센스", ["추천", "스토리", "어드벤처"]],
  ["A Plague Tale: Requiem", "플래그 테일 레퀴엠", ["추천", "스토리", "어드벤처"]],
  ["Life is Strange", "라이프 이즈 스트레인지", ["추천", "선택지", "스토리"]],
  ["Oxenfree", "옥센프리", ["추천", "인디", "스토리"]],
  ["Firewatch", "파이어워치", ["추천", "감성", "스토리"]],
  ["To the Moon", "투 더 문", ["추천", "감성", "스토리"]],
  ["Undertale", "언더테일", ["추천", "인디", "스토리"]],
  ["Danganronpa: Trigger Happy Havoc", "단간론파", ["추천", "추리", "스토리"]],
  ["Return of the Obra Dinn", "오브라 딘 호의 귀환", ["추천", "추리", "퍼즐"]],
  ["Devil May Cry 5", "데빌 메이 크라이 5", ["추천", "액션", "타격감"]],
  ["DOOM Eternal", "둠 이터널", ["추천", "FPS", "액션"]],
  ["Dead Space", "데드 스페이스 리메이크", ["추천", "호러", "액션"]],
  ["Armored Core VI: Fires of Rubicon", "아머드 코어 6", ["추천", "메카", "액션"]],
  ["Horizon Zero Dawn", "호라이즌 제로 던", ["추천", "오픈월드", "SF"]],
  ["Horizon Forbidden West", "호라이즌 포비든 웨스트", ["추천", "오픈월드", "SF"]],
  ["Baldur's Gate 3", "발더스 게이트 3", ["추천", "RPG", "선택지"]],
  ["Stardew Valley", "스타듀 밸리", ["추천", "힐링", "생활"]],
  ["Bloodborne", "블러드본", ["추천", "도전", "액션"]],
  ["Dark Souls III", "다크 소울 3", ["추천", "도전", "액션"]],
  ["Cuphead", "컵헤드", ["추천", "도전", "인디"]],
  ["Persona 3 Reload", "페르소나 3 리로드", ["추천", "JRPG", "스토리"]],
  ["Persona 4 Golden", "페르소나 4 골든", ["추천", "JRPG", "스토리"]],
  ["Dragon Quest XI S", "드래곤 퀘스트 11", ["추천", "JRPG", "모험"]],
  ["Final Fantasy XVI", "파이널 판타지 16", ["추천", "JRPG", "액션"]],
  ["Inside", "인사이드", ["추천", "인디", "퍼즐"]],
  ["Control", "컨트롤", ["추천", "초능력", "액션"]],
  ["Alan Wake 2", "앨런 웨이크 2", ["추천", "호러", "스토리"]],
  ["Death Stranding", "데스 스트랜딩", ["추천", "오픈월드", "독특함"]],
  ["Titanfall 2", "타이탄폴 2", ["추천", "FPS", "캠페인"]],
  ["Subnautica", "서브노티카", ["추천", "생존", "탐험"]],
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchRawgGame(title) {
  const url = new URL("https://api.rawg.io/api/games");
  url.searchParams.set("key", RAWG_KEY);
  url.searchParams.set("search", title);
  url.searchParams.set("page_size", "1");

  const res = await fetch(url);
  if (!res.ok) return null;

  const json = await res.json();
  return json.results?.[0] ?? null;
}

function toGameRow(rawg, titleKo) {
  return {
    title: titleKo,
    description: null,
    cover_image_url: rawg?.background_image ?? null,
    genres: rawg?.genres?.map((g) => g.name) ?? [],
    platforms:
      rawg?.platforms?.map((p) => p.platform?.name).filter(Boolean) ?? [],
    release_date: rawg?.released ?? null,
    developer: null,
    publisher: null,
    avg_rating: rawg?.rating ? Number(rawg.rating.toFixed(1)) : 0,
    review_count: 0,
    affiliate_url: null,
  };
}

async function main() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL 없음");
  }
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY 없음");
  }
  if (!RAWG_KEY) {
    throw new Error("RAWG_API_KEY 없음");
  }

  for (const [rawgTitle, titleKo, tags] of games) {
    console.log(`처리 중: ${titleKo}`);

    const rawg = await fetchRawgGame(rawgTitle);
    const gameRow = toGameRow(rawg, titleKo);

    const { data: insertedGame, error: gameError } = await supabase
      .from("games")
      .upsert(gameRow, { onConflict: "title" })
      .select("id, title")
      .single();

    if (gameError) {
      console.error(`게임 저장 실패: ${titleKo}`, gameError.message);
      continue;
    }

    const tagRows = tags.map((tag) => ({ game_id: insertedGame.id, tag }));

    const { error: tagError } = await supabase
      .from("game_tags")
      .upsert(tagRows, { onConflict: "game_id,tag" });

    if (tagError) {
      console.error(`태그 저장 실패: ${titleKo}`, tagError.message);
    }

    await sleep(300);
  }

  console.log("✅ 게임 seed 완료");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
