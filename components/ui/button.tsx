import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "icon";
};

export function Button({ className, variant = "secondary", size = "md", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md border font-medium transition hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-50",
        variant === "primary" && "border-cyan-300/40 bg-cyan-300/15 text-cyan-100 hover:bg-cyan-300/20",
        variant === "secondary" && "border-white/10 bg-white/[0.07] text-slate-100 hover:bg-white/10",
        variant === "ghost" && "border-transparent bg-transparent text-slate-300 hover:bg-white/[0.07]",
        variant === "danger" && "border-red-400/30 bg-red-500/15 text-red-100 hover:bg-red-500/20",
        size === "sm" && "h-8 px-3 text-xs",
        size === "md" && "h-10 px-4 text-sm",
        size === "icon" && "h-9 w-9 p-0",
        className
      )}
      {...props}
    />
  );
}
