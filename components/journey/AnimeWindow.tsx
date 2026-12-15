import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type AnimeWindowProps = {
  title?: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
};

export function AnimeWindow({
  title,
  children,
  className,
  bodyClassName,
}: AnimeWindowProps) {
  return (
    <div className={cn("anime-window game-panel overflow-hidden", className)}>
      {title ? <div className="anime-window-title">{title}</div> : null}
      <div className={cn("anime-window-body", bodyClassName)}>{children}</div>
    </div>
  );
}