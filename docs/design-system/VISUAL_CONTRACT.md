# Visual Contract

**Version:** 1.1.1  
**Status:** Self-contained official visual contract

## Accepted Visual Direction

Deep prussian, restrained gold, technical typography. Terminal as language and rhythm, not decoration. Editorial weight without theatre.

The site should feel calm, precise, senior, and technically credible. It is a dark editorial personal site for a backend, automation, and DevOps-oriented software engineer. Corporate experience is the spine; selected technical work supports it.

## Atmosphere

- Use the cold prussian background `#0C1A33` as the only large page fill.
- Never use pure `#000`.
- Surface tiers must be subtle, separated by 2-4% luminance changes.
- Structure should come from spacing, typography, and 1px borders before shadows.
- The site is a publication, not an application shell.

## Accent

- Use muted gold `#E8C97A` as the only visible accent.
- Gold is allowed for important type, eyebrows, status tokens, focus outlines, hover borders, the framed `G` mark, fine strokes in the technology illustrations, and one rare emphasis word per page.
- Gold is never a surface fill, never a gradient stop, and never a decorative glow.
- Do not add cyan, green, neon, purple, or another accent for variety.

## Typography

- Geist is the prose and UI family.
- Geist Mono is the system language layer: paths, prompts, timestamps, tags, and metadata.
- Fraunces is display-only: the `G` mark and hero-scale headings. Do not use it for body copy or small labels.
- Body text should remain readable and restrained. No marketing-scale typography inside compact panels or lists.

## Terminal Language

Use terminal cues as vocabulary:

- Path-shaped eyebrows such as `~/experience.log`.
- A single command prompt in the hero, such as `$ cat ./about.md`.
- Mono stack tags and metadata.
- Framed typographic brand mark.

Do not build:

- Fake terminal windows as the main visual system.
- Traffic-light chrome.
- Green-on-black hacker UI.
- Typed-out heroes.
- Animated cursors across the page.
- Desktop, OS, or dashboard metaphors.

## Layout

- Desktop uses sidebar plus prose where specified by this contract.
- Mobile collapses to a single reading column.
- Experience appears before Technical Work wherever both appear.
- Use generous vertical rhythm and editorial reading widths.
- Cards are reluctant. Prefer records, rules, and list structure over decorative grids.
- Rounded corners must stay minimal: 2px default, 4px maximum for buttons.

## Motion

- Motion confirms intent; it never performs.
- Use hover, focus and explicit menu-open motion. The desktop technology carousel is the only automatically rotating content and must include a pause control.
- Do not animate on first paint, scroll, or route change.
- No parallax, reveal sequences, typing effects, pulses, or card lifts.
- Honor `prefers-reduced-motion` globally.

## Identity Guardrails

The implementation must not read as:

- Fake OS.
- Terminal cosplay.
- SaaS dashboard.
- Hacker, cyberpunk, or gamer UI.
- Generic portfolio template.
- Product landing page.

## Reference Interpretation

Use these references directionally, never literally:

| Reference       | Take                                                                          | Do not take                                                     |
| --------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Brittany Chiang | Sidebar rhythm, prose pacing, calm interaction, technical credibility.        | Exact green accent, copy, or project-card grid.                 |
| Arch Linux      | Engineering culture, structural clarity, disciplined minimalism, mono rhythm. | Distro chrome, official Arch blue saturation, fan-page styling. |
| Boca Juniors    | Deep blue plus restrained gold as emotional color anchor.                     | Sports identity, badges, yellow floods, jersey graphics.        |
| paco.me         | Editorial restraint, narrow column, refined personal voice.                   | Layout clone, exact copy, exact mono treatment.                 |
