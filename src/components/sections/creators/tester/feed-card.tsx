/**
 * One video card in the thumbnail tester's mock feed: a 16:9 thumbnail with a
 * duration badge, then title, channel and views. `layout="row"` is the phone
 * list (full-width thumbnail on top). `tone` picks a dark or light feed.
 * Thumbnails are CSS backgrounds so a local `blob:` image works like a path.
 */
export type FeedTone = "dark" | "light";

interface FeedCardProps {
  src: string | null;
  title: string;
  channel: string;
  meta: string;
  duration: string;
  tone: FeedTone;
  /** Marks the creator's own card (ring), so it can be found in the feed. */
  mine?: boolean;
  emptyLabel?: string;
}

export const FeedCard = ({
  src,
  title,
  channel,
  meta,
  duration,
  tone,
  mine = false,
  emptyLabel,
}: FeedCardProps) => {
  const dim = tone === "dark" ? "text-sr-dim" : "text-foreground/60";
  return (
    <div className="flex flex-col gap-2.5">
      <div
        className={`relative aspect-video overflow-hidden rounded-xl bg-cover bg-center ${
          tone === "dark" ? "bg-sr-card" : "bg-line-soft"
        } ${mine ? "ring-2 ring-sr-hot ring-offset-2 ring-offset-transparent" : ""}`}
        style={src ? { backgroundImage: `url("${src}")` } : undefined}
        role={src ? "img" : undefined}
        aria-label={src ? `Thumbnail: ${title}` : undefined}
      >
        {!src ? (
          <span
            className={`absolute inset-0 grid place-items-center text-sm ${dim}`}
          >
            {emptyLabel}
          </span>
        ) : null}
        <span className="absolute bottom-1.5 right-1.5 rounded bg-sr-void/85 px-1 py-0.5 text-[0.6875rem] font-medium text-sr-ink">
          {duration}
        </span>
      </div>
      <div className="flex gap-2.5">
        <span
          aria-hidden="true"
          className={`mt-0.5 size-8 shrink-0 rounded-full ${tone === "dark" ? "bg-sr-card-edge" : "bg-line"}`}
        />
        <div className="min-w-0">
          <p className="line-clamp-2 text-sm font-medium leading-snug">
            {title || "Untitled"}
          </p>
          <p className={`mt-1 truncate text-xs ${dim}`}>{channel}</p>
          <p className={`truncate text-xs ${dim}`}>{meta}</p>
        </div>
      </div>
    </div>
  );
};
