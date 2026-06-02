# Claims Audit

**Version:** 1.1.1  
**Status:** Canonical committed claim-safety register

Implementation must not publish a claim tagged `NEEDS_VALIDATION`, `INTERVIEW_ONLY`, or `EXCLUDED`. Claims tagged `NARRATIVE_RECONSTRUCTION` or `INFERRED` may be used only as careful, high-level framing and never as metrics.

## Tag Legend

| Tag                        | Meaning                                                               |
| -------------------------- | --------------------------------------------------------------------- |
| `VALIDATED`                | Independently verifiable or already accepted for publication.         |
| `VALIDATED_WITH_CAUTION`   | Safe only with careful framing. Do not inflate scope.                 |
| `NARRATIVE_RECONSTRUCTION` | Defensible interpretation of the candidate's description. No metrics. |
| `INFERRED`                 | Likely based on role/stack. Keep high-level.                          |
| `NEEDS_VALIDATION`         | Do not publish until cleared.                                         |
| `PROJECT_ONLY`             | True for personal work; never employment.                             |
| `INTERVIEW_ONLY`           | Discussable in conversation; not website copy.                        |
| `EXCLUDED`                 | Not for this site.                                                    |

## Identity And Contact

| Claim                                       | Tag                      | Notes                                  |
| ------------------------------------------- | ------------------------ | -------------------------------------- |
| Name: Gastón Gonzalez                       | `VALIDATED`              | Preserve the diacritic on Gastón.      |
| Domain: gastong256.dev                      | `VALIDATED`              |                                        |
| Email: hello@gastong256.dev                 | `VALIDATED_WITH_CAUTION` | Confirm mailbox routing before launch. |
| GitHub: github.com/gastong256               | `VALIDATED`              |                                        |
| LinkedIn: linkedin.com/in/gastongonzalez256 | `VALIDATED`              | Do not use `/in/gastong256`.           |
| Location: Argentina · Remote                | `VALIDATED`              |                                        |
| English-language site                       | `VALIDATED`              | Do not mention English level.          |

## Positioning

| Claim                                                            | Tag                        | Notes                                             |
| ---------------------------------------------------------------- | -------------------------- | ------------------------------------------------- |
| Senior Software Engineer                                         | `VALIDATED`                | Anchored by Santander role.                       |
| Backend systems, automation, DevOps-oriented production software | `VALIDATED`                |                                                   |
| Seven years experience                                           | `VALIDATED`                | 2019-2026 across IPAP, Whale & Jaguar, Santander. |
| Platform / AI-Platform direction                                 | `NARRATIVE_RECONSTRUCTION` | Frame as direction, not held title.               |
| MLOps positioning                                                | `INFERRED`                 | Adjacent, not primary identity.                   |

## Santander Tecnología Argentina

| Claim                                                  | Tag                        | Notes                      |
| ------------------------------------------------------ | -------------------------- | -------------------------- |
| Role: Senior Software Engineer                         | `VALIDATED`                |                            |
| Period: Feb 2023 — Mar 2026                            | `VALIDATED`                | Past tense. Never current. |
| Critical banking networking infrastructure             | `VALIDATED`                | Use this careful phrasing. |
| Backend services and automation workflows              | `VALIDATED`                |                            |
| Internal systems and data-source integrations          | `VALIDATED`                |                            |
| DevOps-oriented delivery, CI/CD, observability signals | `VALIDATED_WITH_CAUTION`   | Keep general.              |
| Internal platform interfaces / operational portals     | `NARRATIVE_RECONSTRUCTION` | Safe at high level.        |
| Maintainable service patterns and reusable templates   | `NARRATIVE_RECONSTRUCTION` |                            |
| Compliance-aware environment                           | `VALIDATED`                | Bank context supports it.  |

## Whale & Jaguar

| Claim                                                   | Tag                      | Notes                                  |
| ------------------------------------------------------- | ------------------------ | -------------------------------------- |
| Role: Release Manager · Backend Engineer                | `VALIDATED`              |                                        |
| Period: Mar 2021 — Jan 2023                             | `VALIDATED`              |                                        |
| SaaS social-listening context                           | `VALIDATED`              |                                        |
| Backend APIs and integrations                           | `VALIDATED`              |                                        |
| Async processing with Celery, Redis, RabbitMQ           | `VALIDATED`              |                                        |
| CI/CD, release coordination, production troubleshooting | `VALIDATED`              |                                        |
| AWS migration support                                   | `VALIDATED_WITH_CAUTION` | Use "support", not "owned".            |
| AI / ML / NLP-backed analysis capabilities              | `VALIDATED_WITH_CAUTION` | Collaborator/contributor framing only. |
| Data Scientist title                                    | `EXCLUDED`               | Was not the role.                      |

## IPAP

| Claim                                 | Tag                        | Notes                        |
| ------------------------------------- | -------------------------- | ---------------------------- |
| Role: Systems Analyst                 | `VALIDATED`                |                              |
| Period: Jan 2019 — Jan 2021           | `VALIDATED`                |                              |
| Institutional / education platforms   | `VALIDATED`                |                              |
| PHP / Laravel / JavaScript / MySQL    | `VALIDATED`                | Do not list Python for IPAP. |
| Database administration and reporting | `VALIDATED`                |                              |
| Internal workflow automation          | `NARRATIVE_RECONSTRUCTION` | Safe without metrics.        |

## Additional Teaching / Mentoring

| Claim                                         | Tag                      | Notes                                                                 |
| --------------------------------------------- | ------------------------ | --------------------------------------------------------------------- |
| Algorithmics Corrientes additional experience | `VALIDATED_WITH_CAUTION` | User-provided in June 2026. Keep separated from corporate experience. |
| Role: Python Mentor                           | `VALIDATED_WITH_CAUTION` | Present as teaching / mentoring, not core backend employment.         |
| Part-time · 2026                              | `VALIDATED_WITH_CAUTION` | Use year-level timing unless fuller dates are validated.              |
| Python fundamentals and programming logic     | `VALIDATED_WITH_CAUTION` | Keep broad and teaching-focused.                                      |
| Debugging and practical problem-solving       | `VALIDATED_WITH_CAUTION` | No metrics, student counts, curriculum ownership, or outcomes.        |

## Technical Work

| Claim                                                                                                           | Tag                      | Notes                                             |
| --------------------------------------------------------------------------------------------------------------- | ------------------------ | ------------------------------------------------- |
| LLM Integration API status `portfolio-ready`                                                                    | `VALIDATED`              | Replaces unsafe production claims.                |
| LLM API features: Redis caching, rate limiting, SSE, circuit breaker, classifier versioning, Prometheus metrics | `VALIDATED_WITH_CAUTION` | Verify in repo before final publish.              |
| LLM Integration API production traffic                                                                          | `EXCLUDED`               | Never publish until validated.                    |
| FastAPI Base Template status `public-template`                                                                  | `VALIDATED`              |                                                   |
| FastAPI Base Template operational features                                                                      | `VALIDATED_WITH_CAUTION` | Verify each feature in repo before final publish. |
| Django DRF Base Template status `public-template`                                                               | `VALIDATED`              |                                                   |
| ASIENTA / SIC demo or exploration                                                                               | `VALIDATED`              |                                                   |
| ASIENTA / SIC production deployment                                                                             | `EXCLUDED`               |                                                   |
| mono256_my-profile personal web system                                                                          | `VALIDATED`              | This site.                                        |
| Developer profile generator                                                                                     | `EXCLUDED`               | Future direction only; do not list as a system.   |

## Off-Limits Claims

- Exact unvalidated metrics: latencies, percentages, dollar values, user counts.
- Employer logos.
- Certifications without proof.
- English fluency or language level.
- OpenAI, Claude, or vendor partnership claims.
- Staff, Principal, Architect, or Data Scientist titles.
- Cryptocurrency, NFT, or web3 framing.
