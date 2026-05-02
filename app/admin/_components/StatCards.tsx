"use client";

import Link from "next/link";

const statCards = [
  {
    key: "gamesCount",
    label: "TOTAL GAMES",
    color: "#ffbb00",
    href: "/admin/games",
  },
  {
    key: "usersCount",
    label: "TOTAL USERS",
    color: "#00e0ff",
    href: "/admin/users",
  },
  {
    key: "reviewsCount",
    label: "TOTAL REVIEWS",
    color: "#00ff88",
    href: "/admin/reviews",
  },
  {
    key: "interactionsCount",
    label: "INTERACTIONS",
    color: "#8a2be2",
    href: "/admin",
  },
] as const;

type StatsKey = (typeof statCards)[number]["key"];

export default function StatCards(props: Record<StatsKey, number>) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map(({ key, label, color, href }) => (
        <Link
          key={key}
          href={href}
          className="block p-5 transition-all"
          style={{
            background: "#0f0f2e",
            border: `1px solid ${color}33`,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.borderColor = color;
            (e.currentTarget as HTMLAnchorElement).style.boxShadow =
              `0 0 16px ${color}30`;
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.borderColor =
              `${color}33`;
            (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
          }}
        >
          <p className="font-pixel text-[8px]" style={{ color: `${color}88` }}>
            {label}
          </p>
          <p
            className="font-pixel text-3xl mt-3"
            style={{
              color,
              textShadow: `0 0 12px ${color}80`,
            }}
          >
            {props[key].toLocaleString()}
          </p>
        </Link>
      ))}
    </div>
  );
}
