import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(0, 224, 255, 0.2)",
        background: "rgba(13, 13, 26, 0.98)",
        marginTop: "auto",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span
              className="font-pixel text-[10px]"
              style={{
                color: "#ffbb00",
                textShadow: "0 0 8px rgba(255,187,0,0.6)",
              }}
            >
              GAME
            </span>
            <span
              className="font-pixel text-[10px]"
              style={{
                color: "#00e0ff",
                textShadow: "0 0 8px rgba(0,224,255,0.6)",
              }}
            >
              TASTE
            </span>
            <span
              className="font-retro text-base ml-2"
              style={{ color: "rgba(0, 224, 255, 0.35)" }}
            >
              © {new Date().getFullYear()}
            </span>
          </div>

          <p
            className="font-pixel text-[10px] blink"
            style={{ color: "#ff4d4d" }}
          >
            INSERT COIN TO CONTINUE
          </p>

          <nav className="flex items-center gap-6">
            <Link
              href="/games"
              className="font-pixel text-[10px] transition-all hover:neon-cyan"
              style={{ color: "rgba(0, 224, 255, 0.45)" }}
            >
              GAMES
            </Link>
            <Link
              href="/recommendations"
              className="font-pixel text-[10px] transition-all hover:neon-cyan"
              style={{ color: "rgba(0, 224, 255, 0.45)" }}
            >
              PICKS
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
