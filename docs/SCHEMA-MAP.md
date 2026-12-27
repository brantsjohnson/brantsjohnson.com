# Schema map

Plain-English directory, component, data and service registry. Add rows in the same change as the code. Do not silently delete rows. Mark removed things Removed with date and reason.

## Repository roots
| Path | Human label | Purpose | Owner | Status |
|---|---|---|---|---|
| AGENTS.md | Rules front door | Permanent instructions | founder | Active |
| CLAUDE.md | Claude entrypoint | Delegates to AGENTS | founder | Active |
| .cursor/rules/ | Cursor guardrails | Concise always-on rules | founder | Active |
| docs/ | Permanent contracts | Product and engineering truth | both | Active |
| ops/ | Working memory | Tasks, bugs, decisions, handoffs | both | Active |
| src/ | [OPEN: app source] | [OPEN] | engineer | Planned |
| tests/ | [OPEN: automated checks] | [OPEN] | engineer | Planned |

## Data objects
| Table or collection | Label | Fields / doc | Sensitivity | Reads | Writes | Retention |
|---|---|---|---|---|---|---|
| [OPEN] | | DATA-MODEL.md | | | | |

## Screens and reusable components
| Route / canonical component | Label | Design source | Implementation path | Approved or locked? | Owner |
|---|---|---|---|---|---|
| [OPEN] | | | | No by default | |

## Providers and processes
| Service | Label | Purpose | Env variable NAMES only | Owner | Fallback |
|---|---|---|---|---|---|
| [OPEN] | | | | | |

## Updates
When creating, moving or removing an item: update this map, owning spec, analytics event registry and relevant tests. All unknown design decisions stay [OPEN].

## This site, recorded 2026-10-20
The rows above are the starter-kit draft. These rows name what this repository already ships. App source lives in `app/`, `components/`, and `lib/`, not in `src/`.

| Route | What it is | Shown when |
|---|---|---|
| `/` | Home | Always |
| `lib/site/home-jsonld.ts` | Homepage WebSite record | Search tools. url matches the homepage canonical. `@id` stays `https://www.brantsjohnson.com/#website`. |
| `/work` | Intro, Bridger, then the experience timeline | Always |
| `/work/crew` | Fuller Crew case study: debit-card program, manufacturing, brand, modeled research, app-design gallery | Always. App-design gallery renders when `appDesignGallery.photos` has files |
| `Story.bullets` / `Story.modeled` | Optional lists on a detail section | Rendered only when the section supplies items. Other work/event/community pages omit them |
| `Detail.appDesignGallery` | Optional app-screenshot gallery on a detail page | Hidden when missing or when `photos` is empty. `hasGalleryPhotos()` is the gate |
| `/about` | Story and service, including the archway and the scholarship | Always |
| `/contact` | Contact note | Always |
| `/ask` | Full-page Ask conversation | Always. Linked from the header |
| `/writing` and `/writing/[slug]` | On-site posts | Always. Listed posts also appear on `/articles` and Work Read more once `releaseDate` has arrived |
| `content/posts/*.md` | Local articles | Nine Crew posts, 2026-10-28 through 2026-11-05, about `work/crew`. Titles and bodies are Brant's 2026-11-06 final copy. File names are kebab-case slugs from those titles. |
| `/hi` | Unlisted event follow-up | Not in the nav |
| `/family` | Christmas QR hub for family photos, videos, and Drive | Not in the nav. `robots: noindex`. Three outbound links plus a home videos guide in `app/(marketing)/family/page.tsx` |
| `/cv.pdf` | Public CV file | The footer Full CV link, plus Work, About, and /hi. Footer does not link a Google Doc. |
| `POST /api/ask` | Ask about me answers | Short topic replies first, then the closest notes section. Instruction lines in the notes are not spoken. |
| `/admin` and seven sub-pages | Private tool shells | Removed 2026-10-23. They were not part of the public site. |
| `lib/ai-settings/` | Shared AI call settings | Copied from the starter kit. Ask does not call it yet. |

| Env name | Purpose |
|---|---|
| `SUBSTACK_URL` | Publication root. Feed is `{url}/feed`. Signup is `{url}/subscribe` |
| `INTRO_CRM_CAPTURE_URL` or `CRM_WEBHOOK_URL` | When set, contact and /hi notes are posted there and /hi may say they are stored |
| Headline | Every visitor sees "Good things deserve to happen." A `?hero=` query does not change it. |
