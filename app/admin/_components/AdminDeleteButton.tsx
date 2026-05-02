"use client";

import { useTransition } from "react";

interface AdminDeleteButtonProps {
  action: () => Promise<string | null>;
  label?: string;
  confirmMessage?: string;
}

export default function AdminDeleteButton({
  action,
  label = "DELETE",
  confirmMessage = "정말 삭제하실 건가요?",
}: AdminDeleteButtonProps) {
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    if (!confirm(confirmMessage)) return;
    startTransition(async () => {
      await action();
    });
  }

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className="font-pixel text-[8px] px-2 py-1 transition-all disabled:opacity-50"
      style={{
        color: "#ff4d4d",
        border: "1px solid rgba(255,77,77,0.4)",
        background: "transparent",
      }}
    >
      {isPending ? "..." : label}
    </button>
  );
}
