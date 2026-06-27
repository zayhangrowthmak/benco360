import Link from "next/link";
import { cn } from "@/app/lib/cn";

export function BookDemoButton({
  className,
  href = "#conversion",
  label = "Book a demo",
}: {
  className?: string;
  href?: string;
  label?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper",
        "transition-[transform,background-color] duration-200 ease-out",
        "hover:bg-accent active:translate-y-[1px]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        className,
      )}
    >
      <span>{label}</span>
      <span aria-hidden className="text-paper/80 transition-transform duration-200 group-hover:translate-x-0.5">
        →
      </span>
    </Link>
  );
}
