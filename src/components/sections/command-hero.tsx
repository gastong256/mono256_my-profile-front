import { CommandLink } from "@/components/ui/command-link";
import { RichText } from "@/components/ui/prose-block";

type HeroCta = {
  label: string;
  href: string;
};

type HeroStack = readonly string[];

type CommandHeroProps = {
  eyebrow: string;
  name: string;
  nameItalicTail?: string;
  role: readonly string[];
  prompt?: string;
  paragraphs: readonly string[];
  stack?: HeroStack;
  ctas: readonly HeroCta[];
};

/**
 * Mono256 v1.2.2 — `CommandHero`.
 *
 * The Home hero. Per `HOME_IA_PATCH.md`, identity (name + role +
 * location) lives inside the hero's main column; the v1.1.1 sidebar
 * secnav is removed because the editorial index now lives in
 * `ScrollSpyIndex` rendered by the Home page on desktop.
 *
 * The wrapping `<section id="whoami">` is mounted by
 * `app/(marketing)/page.tsx`, not by this component — that lets the
 * page own anchor placement while the hero stays a pure content
 * block.
 */
export function CommandHero({
  eyebrow,
  name,
  nameItalicTail,
  role,
  prompt = "$ cat ./about.md",
  paragraphs,
  stack,
  ctas,
}: CommandHeroProps) {
  const nameLabel =
    nameItalicTail && name.endsWith(nameItalicTail)
      ? name.slice(0, -nameItalicTail.length).trimEnd()
      : name;

  return (
    <div className="min-w-0">
      <p className="font-mono text-12 font-medium uppercase tracking-eyebrow text-gold">
        {eyebrow}
      </p>
      <h1 className="mt-4 max-w-[18ch] font-serif text-36 font-light leading-tight tracking-tight text-ink sm:text-48">
        {nameLabel}
        {nameItalicTail ? (
          <>
            {" "}
            <em className="font-light text-ink-soft">{nameItalicTail}</em>
          </>
        ) : null}
      </h1>

      <div className="mt-5 space-y-1 font-mono text-13 leading-relaxed tracking-mono text-ink-muted">
        {role.map((line, index) => (
          <p key={line} className="flex gap-2">
            {index > 0 ? (
              <span aria-hidden="true" className="text-gold">
                ·
              </span>
            ) : null}
            <span>{line}</span>
          </p>
        ))}
      </div>

      <p className="mt-10 font-mono text-12 tracking-mono text-ink-low">
        <span className="text-gold">$</span> {prompt.replace(/^\$\s*/, "")}
      </p>
      <div className="mt-6 max-w-[60ch] space-y-4 text-16 leading-loose text-ink-soft">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>
            <RichText text={paragraph} />
          </p>
        ))}
      </div>

      {stack && stack.length > 0 ? (
        <p
          aria-label="Core technologies"
          className="mt-5 max-w-[60ch] font-mono text-12 leading-relaxed tracking-mono text-ink-muted"
        >
          {stack.join(" · ")}
        </p>
      ) : null}

      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-line-soft pt-6">
        {ctas.map((cta) => (
          <CommandLink key={`${cta.href}-${cta.label}`} href={cta.href}>
            {cta.label}
          </CommandLink>
        ))}
      </div>
    </div>
  );
}
