import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** CSS-only infinite marquee (RTL aware: two copies slide right). */
export function Marquee({
  children,
  className,
  reverse,
  duration = 40,
  gap = "3rem",
  pauseOnHover = true,
}: {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
  duration?: number;
  gap?: string;
  pauseOnHover?: boolean;
}) {
  const track = cn("flex shrink-0 items-center", reverse ? "animate-marquee-rev" : "animate-marquee");
  const style = { gap, paddingInlineEnd: gap, ["--marquee-duration" as string]: `${duration}s` };
  return (
    <div className={cn("flex overflow-hidden", pauseOnHover && "pause-on-hover", className)}>
      <div className={track} style={style}>
        {children}
      </div>
      <div className={track} style={style} aria-hidden>
        {children}
      </div>
    </div>
  );
}
