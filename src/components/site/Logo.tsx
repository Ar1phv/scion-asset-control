import { cn } from "@/lib/utils";

/** Scion's existing mark, redrawn as a single-colour glyph. */
export function ScionMark({ className }: { className?: string }) {
  return (
    <svg viewBox="36 26 88 108" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M121.878 70.1987L80.0723 28.3926L38.2662 70.1987L47.993 79.9254L38.1152 89.8009L79.9192 131.607L121.725 89.8009L111.999 80.0742L121.876 70.1987H121.878ZM79.9235 123.552L46.1744 89.8031L52.0226 83.955L80.0723 112.005L93.2635 98.8136L55.0275 60.5776L51 64.6051L85.2086 98.8136L80.0723 103.95L46.3233 70.2008L80.0723 36.4518L113.821 70.2008L107.973 76.0489L79.9235 47.9992L66.7323 61.1903L105.473 99.9305L109.5 95.9031L74.7873 61.1903L79.9235 56.0541L113.673 89.8031L79.9235 123.552Z" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <ScionMark className="h-6 w-auto text-foreground" />
      <span className="text-[1.05rem] font-medium tracking-[-0.02em]">Scion</span>
    </span>
  );
}
