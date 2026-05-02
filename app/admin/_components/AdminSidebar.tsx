"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "DASHBOARD", icon: "◉" },
  { href: "/admin/games", label: "GAMES", icon: "▣" },
  { href: "/admin/users", label: "USERS", icon: "◈" },
  { href: "/admin/reviews", label: "REVIEWS", icon: "◆" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="w-52 shrink-0 flex flex-col min-h-full"
      style={{
        background: "#08081a",
        borderRight: "1px solid rgba(0,224,255,0.2)",
      }}
    >
      {/* 헤더 */}
      <div
        className="px-5 py-5"
        style={{ borderBottom: "1px solid rgba(0,224,255,0.15)" }}
      >
        <p
          className="font-pixel text-sm"
          style={{ color: "rgba(255,77,77,0.8)" }}
        >
          ▶ ADMIN
        </p>
        <p
          className="font-pixel text-sm mt-1"
          style={{
            color: "#ffbb00",
            textShadow: "0 0 8px rgba(255,187,0,0.6)",
          }}
        >
          PANEL
        </p>
      </div>

      {/* 네비게이션 */}
      <nav className="flex flex-col gap-1 p-3 flex-1">
        {links.map(({ href, label, icon }) => {
          const isActive =
            href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-2 px-3 py-2.5 font-pixel text-sm transition-all"
              style={
                isActive
                  ? {
                      color: "#ffbb00",
                      background: "rgba(255,187,0,0.08)",
                      borderLeft: "2px solid #ffbb00",
                    }
                  : {
                      color: "rgba(0,224,255,0.5)",
                      borderLeft: "2px solid transparent",
                    }
              }
            >
              <span>{icon}</span>
              {label}
            </Link>
          );
        })}
      </nav>

      {/* 게임 사이트로 돌아가기 */}
      <div
        className="p-3"
        style={{ borderTop: "1px solid rgba(0,224,255,0.15)" }}
      >
        <Link
          href="/"
          className="flex items-center gap-2 px-3 py-2.5 font-pixel text-sm transition-all"
          style={{ color: "rgba(0,224,255,0.4)" }}
        >
          ← BACK
        </Link>
      </div>
    </aside>
  );
}
