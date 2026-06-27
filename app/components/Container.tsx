import { cn } from "@/app/lib/cn";
import type { ReactNode } from "react";

export function Container({
  children,
  className,
  width = "wide",
}: {
  children: ReactNode;
  className?: string;
  width?: "wide" | "narrow" | "full";
}) {
  const widthClass =
    width === "narrow" ? "max-w-[80rem]" : width === "full" ? "" : "max-w-[96rem]";
  return (
    <div className={cn("mx-auto w-full px-6 md:px-10 lg:px-14", widthClass, className)}>
      {children}
    </div>
  );
}
