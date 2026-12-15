export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  const alignment = align === "center" ? "text-center items-center mx-auto" : "mx-auto items-center text-center lg:mx-0 lg:items-start lg:text-left";

  return (
    <div className={`flex flex-col gap-4 max-w-2xl ${alignment}`}>
      {eyebrow && (
        <span className="section-label">
          {eyebrow}
        </span>
      )}
      <h2 className="section-title text-fg">
        {title}
      </h2>
      {description && (
        <p className="text-base sm:text-lg text-fg-muted text-balance leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
