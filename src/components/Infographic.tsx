import { Img, imgSrc } from "./Img";
import { SectionHeading } from "./ui";

/**
 * Full-bleed figure for a designer-supplied KOSMEX infographic.
 * The artwork carries its own typography, so it is never cropped: it sits on a
 * neutral mat and opens full-size in a new tab for readers who need the detail.
 */
export function Infographic({
  name,
  alt,
  caption,
  maxWidth = "56rem",
  className = "",
}: {
  name: string;
  alt: string;
  caption?: string;
  maxWidth?: string;
  className?: string;
}) {
  return (
    <figure className={`mx-auto w-full ${className}`} style={{ maxWidth }}>
      <a
        href={imgSrc(name, 2560)}
        target="_blank"
        rel="noopener"
        className="group block overflow-hidden rounded-2xl border border-line bg-white shadow-[0_2px_24px_rgba(16,36,28,.08)]"
        aria-label={`${alt} — open the full-size image`}
      >
        <Img name={name} alt={alt} sizes="(min-width:1024px) 56rem, 100vw" className="block h-auto w-full" />
      </a>
      {caption && (
        <figcaption className="mt-4 text-center text-[.85rem] text-muted">
          {caption} <span className="whitespace-nowrap opacity-70">· tap to enlarge</span>
        </figcaption>
      )}
    </figure>
  );
}

/** An infographic given its own section, with a heading above it. */
export function InfographicSection({
  eyebrow,
  title,
  lede,
  tone = "default",
  maxWidth,
  ...fig
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  tone?: "default" | "white";
  name: string;
  alt: string;
  caption?: string;
  maxWidth?: string;
}) {
  return (
    <section className={`section ${tone === "white" ? "bg-white" : ""}`}>
      <div className="wrap">
        <SectionHeading align="split" eyebrow={eyebrow} title={title} lede={lede} />
        <div className="mt-12">
          <Infographic {...fig} maxWidth={maxWidth} />
        </div>
      </div>
    </section>
  );
}
