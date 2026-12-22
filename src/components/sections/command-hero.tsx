import { homeContent } from "@/content/home";
import { TechnologyCarousel } from "./technology-carousel";

export function CommandHero() {
  const { name, role, location, intro, ctas, stack } = homeContent.hero;
  return (
    <div className="profile-hero">
      <div className="profile-summary min-w-0">
        <p className="flex items-center gap-3 font-mono text-11 uppercase tracking-cap text-gold min-[375px]:text-13">
          <span
            className="hidden h-px w-7 bg-gold-edge min-[840px]:block"
            aria-hidden="true"
          />
          {role}
        </p>
        <h1 id="profile-name" className="profile-name font-serif text-ink">
          {name}
        </h1>
        <p className="profile-intro mt-[15px] min-[601px]:mt-5 text-16 leading-relaxed text-ink-soft sm:text-18">
          {intro}
        </p>
        <ul
          className="mt-[15px] min-[601px]:mt-5 flex flex-wrap items-center gap-y-2 font-mono text-12 text-ink min-[375px]:text-14"
          aria-label="Core technologies"
        >
          {stack.map((tech, i) => (
            <li key={tech}>
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="mx-1 text-gold min-[375px]:mx-2"
                >
                  ·
                </span>
              )}
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-[23px] min-[601px]:mt-8 flex flex-wrap items-center gap-3 text-13 min-[375px]:gap-x-6 min-[375px]:text-16">
          {ctas.map(({ href, label }, i) => (
            <a
              key={href}
              href={href}
              className={
                i === 0
                  ? "profile-action"
                  : "inline-flex min-h-11 items-center font-medium underline decoration-gold-edge underline-offset-[6px] hover:text-gold hover:decoration-gold"
              }
            >
              {label}
            </a>
          ))}
        </div>
        <p className="mt-[17px] min-[601px]:mt-6 flex items-center gap-2 font-mono text-13 text-ink-muted">
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <circle cx="12" cy="12" r="10" />
            <ellipse cx="12" cy="12" rx="4.5" ry="10" />
            <path d="M2 12h20" />
          </svg>
          {location}
        </p>
      </div>
      <TechnologyCarousel content={homeContent.hero.carousel} />
    </div>
  );
}
