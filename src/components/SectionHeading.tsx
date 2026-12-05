import { Reveal } from "./motion";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  children?: React.ReactNode;
}) {
  const center = align === "center";
  return (
    <div
      className={`mb-14 flex flex-col gap-6 md:mb-16 ${
        center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={center ? "max-w-2xl" : "max-w-2xl"}>
        <Reveal>
          <p className={`eyebrow ${dark ? "!text-brand-300" : ""}`}>{eyebrow}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2
            className={`mt-4 text-3xl font-bold leading-tight sm:text-[2.6rem] text-balance ${
              dark ? "!text-white" : ""
            }`}
          >
            {title}
          </h2>
        </Reveal>
        {description && (
          <Reveal delay={0.16}>
            <p
              className={`mt-5 text-lg leading-relaxed text-pretty ${
                dark ? "text-ink-300" : "text-ink-600"
              }`}
            >
              {description}
            </p>
          </Reveal>
        )}
      </div>
      {children && <Reveal delay={0.2}>{children}</Reveal>}
    </div>
  );
}
