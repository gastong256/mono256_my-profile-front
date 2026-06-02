# Content And Claims

**Version:** 1.1.1  
**Status:** Self-contained official public content policy

## Ownership

- Repo implementation source of truth for published copy: `src/content/*`.
- These docs define public guardrails only; inventories, drafts, validation notes, and planning material are not part of the committed design-system contract.

Components do not own copy. Every meaningful string must live in typed content files.

## Canonical Contact Data

Use these values exactly unless the content source changes:

- Name: `Gastón Gonzalez`
- Domain: `gastong256.dev`
- Email: `hello@gastong256.dev`
- Email link: `mailto:hello@gastong256.dev`
- GitHub: `https://github.com/gastong256`
- LinkedIn: `https://www.linkedin.com/in/gastongonzalez256`
- Location: `Argentina · Remote`

Do not use `linkedin.com/in/gastong256`.

## Positioning

Safe positioning:

- Senior Software Engineer.
- Backend systems, automation workflows, and DevOps-oriented production software.
- Seven years across SaaS products and critical banking infrastructure.
- Platform direction as an evolution of backend and DevOps work.

Unsafe or excluded positioning:

- Staff, Principal, Architect, or Data Scientist title.
- English fluency or English level.
- Certifications without proof.
- Employer logos.
- Partnership claims.
- Exact metrics, user counts, dollar values, or percentages unless validated.

## Experience Rules

- The primary Experience timeline contains corporate roles only.
- Additional teaching or mentoring experience may appear only as a clearly separated secondary section; it must not compete with or replace the corporate experience spine.
- Personal projects never appear in Experience.
- Santander Tecnología Argentina is past tense: `Feb 2023 — Mar 2026`.
- Do not present Santander as current employment.
- Whale & Jaguar role is `Release Manager · Backend Engineer`, not Data Scientist.
- IPAP stack is PHP, Laravel, JavaScript, and MySQL; do not add Python there.
- Algorithmics Corrientes may appear only as additional teaching / mentoring experience: `Python Mentor · Part-time · 2026`.

## Technical Work Rules

- Technical Work is selected engineering evidence, not employment.
- Show 4-6 systems.
- `LLM Integration API` status is `portfolio-ready`, not `in production`.
- Template projects use `public-template`.
- `ASIENTA / SIC System` is `exploration`; do not claim production deployment.
- `mono256_my-profile` is `stable`, not `in production`.
- Do not publish engagement metrics.

## Contact Form Rules

- Direct contact links remain primary.
- A protected contact form may be preserved as an operational integration.
- Do not add new professional claims inside form helper copy.
- Do not hardcode Turnstile keys, captcha tokens, backend secrets, or private environment values.
- Do not remove backend captcha verification requirements from the submitted payload.

## Claim Safety Rules

- Published claims must be supportable by source material before they ship.
- Use careful, high-level framing when scope is not independently verifiable.
- Never publish interview-only, speculative, partnership, certification, metric, production-traffic, or employment claims without validation.
- If a new meaningful claim is added, validate it before changing `src/content/*`.

## Preview Safety

- Workflow preview HTML, if present locally, is visual reference material only.
- Do not copy professional facts, statuses, dates, links, or stacks from preview HTML.
- Do not copy preview HTML into production source.

## Voice

- English only.
- Calm, direct, and technically credible.
- No emoji.
- No exclamation marks in headlines.
- No marketing taglines.
- No hype phrases.
- One `<strong>` per paragraph maximum.
