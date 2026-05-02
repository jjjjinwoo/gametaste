"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

const navLinks = [
  { href: "/", label: "HOME" },
  { href: "/games", label: "GAMES" },
  { href: "/recommendations", label: "PICKS" },
];

export default function Navbar({
  userId,
  isAdmin = false,
}: {
  userId: string | null;
  isAdmin?: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        background: "rgba(13, 13, 26, 0.95)",
        borderBottom: "1px solid rgba(0, 224, 255, 0.25)",
        backdropFilter: "blur(8px)",
        boxShadow: "0 0 30px rgba(0, 224, 255, 0.08)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1">
            <img
              src="/logo.svg"
              alt="GameTaste logo"
              className="h-6 w-auto mr-1"
              style={{ filter: "drop-shadow(0 0 6px rgba(138,43,226,0.7))" }}
            />
            <span
              className="font-pixel text-xs"
              style={{
                color: "#ffffff",
                textShadow:
                  "0 0 10px rgba(138,43,226,0.9), 0 0 20px rgba(138,43,226,0.5)",
              }}
            >
              GAME
            </span>
            <span
              className="font-pixel text-xs"
              style={{
                color: "#c084fc",
                textShadow: "0 0 10px rgba(192,132,252,0.8)",
              }}
            >
              TASTE
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-0">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="font-pixel text-[10px] px-4 py-2 transition-all duration-200 relative"
                style={
                  pathname === href
                    ? {
                        color: "#00e0ff",
                        textShadow: "0 0 8px rgba(0,224,255,0.8)",
                        borderBottom: "2px solid #00e0ff",
                      }
                    : { color: "rgba(255,255,255,0.45)" }
                }
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* User Actions */}
          <div className="flex items-center gap-2">
            {userId ? (
              <>
                {isAdmin && (
                  <Link
                    href="/admin"
                    className="font-pixel text-[10px] px-3 py-1.5 transition-all"
                    style={{
                      color: "#ffbb00",
                      border: "1px solid rgba(255,187,0,0.4)",
                      textShadow: "0 0 8px rgba(255,187,0,0.5)",
                    }}
                  >
                    ADMIN
                  </Link>
                )}
                <Link
                  href="/profile"
                  className="font-pixel text-[10px] px-3 py-1.5 transition-all"
                  style={{ color: "#00e0ff" }}
                >
                  PROFILE
                </Link>
                <button
                  onClick={handleSignOut}
                  className="font-pixel text-[10px] px-3 py-1.5 transition-all"
                  style={{
                    color: "#ff4d4d",
                    border: "1px solid rgba(255,77,77,0.4)",
                  }}
                >
                  EXIT
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="font-pixel text-[10px] px-3 py-1.5 transition-all"
                  style={{ color: "rgba(255,255,255,0.5)" }}
                >
                  LOGIN
                </Link>
                <Link
                  href="/signup"
                  className="font-pixel text-[10px] px-4 py-2 transition-all"
                  style={{
                    background: "#ffbb00",
                    color: "#0d0d1a",
                    border: "2px solid #ffbb00",
                    boxShadow: "0 0 12px rgba(255,187,0,0.4)",
                  }}
                >
                  INSERT COIN
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
