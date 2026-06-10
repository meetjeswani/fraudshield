import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function riskTone(score: number) {
  if (score <= 30) return "text-emerald-300 bg-emerald-400/10 border-emerald-400/30";
  if (score <= 70) return "text-amber-200 bg-amber-400/10 border-amber-400/30";
  return "text-red-200 bg-red-500/10 border-red-400/30";
}

export function riskLabel(score: number) {
  if (score <= 30) return "Low";
  if (score <= 70) return "Medium";
  if (score <= 88) return "High";
  return "Critical";
}
