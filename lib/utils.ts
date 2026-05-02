import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateStr: string) {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(dateStr));
}

export function formatRating(rating: number) {
  return rating.toFixed(1);
}

export function getRatingColor(rating: number) {
  if (rating >= 8) return "text-green-500";
  if (rating >= 6) return "text-yellow-500";
  return "text-red-500";
}
