import TasteTestClient from "./TasteTestClient";

export const metadata = {
  title: "게임 취향 테스트 | GameTaste",
  description: "10문항으로 알아보는 나의 게임 취향 유형",
};

export default function TasteTestPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <TasteTestClient />
    </div>
  );
}
