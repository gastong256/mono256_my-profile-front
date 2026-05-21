import Link from "next/link";

import { CommandLink } from "@/components/ui/command-link";
import { RichText } from "@/components/ui/prose-block";
import { cn } from "@/lib/utils/cn";

type HeroCta = {
  label: string;
  href: string;
};

type HeroNavItem = {
  num: string;
  label: string;
  href: string;
  active?: boolean;
};

type CommandHeroProps = {
  eyebrow: string;
  name: string;
  nameItalicTail?: string;
  role: readonly string[];
  prompt?: string;
  paragraphs: readonly string[];
  ctas: readonly HeroCta[];
  navItems: readonly HeroNavItem[];
};

export function CommandHero({
  eyebrow,
  name,
  nameItalicTail,
  role,
  prompt = "$ cat ./about.md",
  paragraphs,
  ctas,
  navItems,
}: CommandHeroProps) {
  const nameLabel =
    nameItalicTail && name.endsWith(nameItalicTail)
      ? name.slice(0, -nameItalicTail.length).trimEnd()
      : name;

  return (
    <section
      id="about"
      className="grid gap-8 pt-8 md:pt-12 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-16"
    >
      <aside className="lg:sticky lg:top-6 lg:self-start">
        <p className="font-mono text-12 font-medium uppercase tracking-eyebrow text-gold">
          {eyebrow}
        </p>
        <h1 className="mt-4 font-serif text-36 font-light leading-tight tracking-tight text-ink sm:text-48">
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

        <nav aria-label="Home sections" className="mt-10">
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => (
              <li key={`${item.num}-${item.label}`}>
                <Link
                  href={item.href}
                  className={cn(
                    "group grid grid-cols-[22px_auto_1fr] items-center gap-3 font-mono text-12 tracking-mono transition-colors duration-base ease-ease",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/70",
                    item.active ? "text-gold" : "text-ink-muted hover:text-ink"
                  )}
                >
                  <span aria-hidden="true" className="text-ink-low">
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-px bg-line-soft transition-colors duration-base ease-ease group-hover:bg-gold",
                      item.active && "bg-gold"
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div className="min-w-0">
        <p className="font-mono text-12 tracking-mono text-ink-low">
          <span className="text-gold">$</span> {prompt.replace(/^\$\s*/, "")}
        </p>
        <div className="mt-6 max-w-[60ch] space-y-4 text-16 leading-loose text-ink-soft">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>
              <RichText text={paragraph} />
            </p>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-line-soft pt-6">
          {ctas.map((cta) => (
            <CommandLink key={cta.href} href={cta.href}>
              {cta.label}
            </CommandLink>
          ))}
        </div>
      </div>
    </section>
  );
}
