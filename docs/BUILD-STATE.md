# BUILD-STATE

Status: Homepage search addresses now match. Next.js already writes the homepage canonical and og:url as `https://www.brantsjohnson.com` with no trailing slash. The sitemap root, the image sitemap homepage, and the WebSite JSON-LD url now use that same address. JSON-LD `@id` values stay `https://www.brantsjohnson.com/#website` and `https://www.brantsjohnson.com/#brant`. Other routes still have no trailing slash. `trailingSlash` stays off. Not merged. Not deployed. A pull request is not a launch. GitHub Actions is off, so the gates below were run locally.

## What this build is

Public pages: Home, Work, About, Contact, Ask, Now, Articles, and the unlisted /hi page. The nine Crew posts are listed on `/articles` and in Crew Read more. Old routes still redirect. Experience and Projects go to `/work`. Service goes to `/about#service`, which is the collaborations section. `/projects/bridger` goes to `/work#bridger`.

Home leads with "Good things deserve to happen." Intro and Bridger sit together under that, each with a live screenshot. Three checked facts follow (Senate internship, Crew, Utah Business), then an inquiries line. Dollar figures are not shown. Bridger is a socialization app in a beta of about 25 people. Older user counts are not shown.

`/work/crew` is an eight-section product case study with sourced bullets covering the debit-card program, manufacturing, integrations, commercial research, and the self-drawn brand. The app-design gallery is on, using Brant's real in-product Crew screens. A clear link from that page goes to `/work/crew-brand` for the drawings. Photos in `public/photos` are crops of intro.events and bridger.social. Still missing: a photograph of the Birmingham volunteers. The header is the serif wordmark. The favicon is a square serif B.

## Checks

Recorded on `cursor/homepage-url-no-slash-55bb` after branching from `origin/main`. Exact commit for the run is the current branch head in the pull request. A pull request is not a launch.

- `npm test` passed (47 tests), including the homepage URL agreement checks.
- `npm run typecheck` passed.
- `npm run lint` passed. Existing `ArticleShelf` `<img>` warnings only.
- `npm run build` passed. Built homepage HTML emits canonical, og:url, and WebSite.url as `https://www.brantsjohnson.com`. Built `sitemap.xml` and `image-sitemap.xml` use that same homepage loc. Other sitemap locs have no trailing slash. Built HTML has no em dashes. The word "actually" appears only in Brant's existing article copy.
- `python3 tools/ci/no-stubs` passed.
- `node tools/ci/no-stubs.mjs` failed on pre-existing `content/about-me.md` lines that mention Marriott School and "business strategy" as corrections, not as public page copy. Same matches exist on `origin/main`. Not changed in this PR.
- This change is search metadata, not a visual page change. Built HTML was inspected. No browser click-through.
- Search engines are still blocked until `SITE_INDEXABLE=true`.

## Open work

See `ops/DECISIONS-NEEDED.md`. Search indexing stays off until `SITE_INDEXABLE=true`. CRM storage stays off until its env values exist.

The one-page résumé PDF (`public/resume.pdf`) is still pending; until it ships, `publicResume.href` stays null.

Crew app-design screenshots are now on `/work/crew` from files in `public/images/brant-uploads/crew-app-design/`. The source stills remain in `crew-illustrations-in-product/`.

Brant supplied final Crew article copy on 2026-11-06. Titles, deks, and bodies are published as written, including vendor names and figures. Do not silently rewrite them. A production merge is still not a launch.
