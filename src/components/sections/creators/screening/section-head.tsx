import { Inview } from "@/components/animation/springs/in-view";

/** Shared Screening Room section heading in Xura style (`display-light-md` + muted lede), springs in once. */
interface SectionHeadProps {
  id: string;
  title: string;
  sub?: string;
  align?: "center" | "left";
}

export const SectionHead = ({
  id,
  title,
  sub,
  align = "left",
}: SectionHeadProps) => (
  <Inview
    tag="div"
    mode="once"
    from={{ opacity: 0, y: 16 }}
    to={{ opacity: 1, y: 0 }}
    config={{ tension: 180, friction: 27 }}
    className={`mb-10 flex max-w-2xl flex-col gap-2 ${align === "center" ? "mx-auto text-center" : ""}`}
  >
    <h2 id={id} className="display-light-md">
      {title}
    </h2>
    {sub ? (
      <p className="text-base leading-relaxed text-sr-dim md:text-lg">{sub}</p>
    ) : null}
  </Inview>
);
