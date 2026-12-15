import { cn } from "@/lib/utils";

type SceneCharacterProps = {
  src: string;
  alt?: string;
  className?: string;
  label?: string;
};

export function SceneCharacter({
  src,
  alt = "",
  className,
  label,
}: SceneCharacterProps) {
  return (
    <figure className={cn("flex flex-col items-center gap-2", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="h-full max-h-[inherit] w-auto object-contain object-bottom drop-shadow-md"
      />
      {label && (
        <figcaption className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
          {label}
        </figcaption>
      )}
    </figure>
  );
}