import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import AdminSidebar from "./_components/AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const isAdmin =
    user.app_metadata?.is_admin === true ||
    user.user_metadata?.is_admin === true;

  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div
          className="p-10 text-center"
          style={{
            background: "#0f0f2e",
            border: "1px solid rgba(255,77,77,0.4)",
          }}
        >
          <p
            className="font-pixel text-sm"
            style={{
              color: "#ff4d4d",
              textShadow: "0 0 10px rgba(255,77,77,0.6)",
            }}
          >
            ACCESS DENIED
          </p>
          <p
            className="font-retro text-xl mt-4"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            관리자 권한이 필요합니다
          </p>
          <p
            className="font-pixel text-sm mt-6"
            style={{ color: "rgba(0,224,255,0.4)" }}
          >
            Supabase 대시보드에서 is_admin 메타데이터를 설정하세요
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex" style={{ minHeight: "calc(100vh - 4rem)" }}>
      <AdminSidebar />
      <div className="flex-1 overflow-auto">{children}</div>
    </div>
  );
}
