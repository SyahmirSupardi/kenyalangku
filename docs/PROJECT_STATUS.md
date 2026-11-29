# KenyalangKu project checkpoint

Updated: 2026-11-06. Verify current code, Git state, and deployment before relying on this checkpoint.

## Current site

- Local project: `D:\kenyalangku`; development URL when running: `http://localhost:3000`.
- GitHub remote: `https://github.com/SyahmirSupardi/kenyalangku.git`.
- Primary production URL: `https://www.kenyalangku.my` on Cloudflare Workers. The `kenyalangku` Worker in the Takeo Takeshi account was deployed on 2026-11-06 as version `aa58806f-5460-4f56-87b3-9427b25b9a38`. The checked pages and Steam icon asset returned HTTP 200. The bare `kenyalangku.my` hostname had no public DNS answer when checked; `www` is the verified live address.
- The Vercel project remains linked locally as an earlier hosting target. It is not the default release destination. The last verified Vercel deployment was `dpl_7jVimyx8KJY89LPARqyu6JN5XQfr` at `https://kenyalangku.vercel.app`.
- The homepage is the standalone Kenyalang journey. Inner pages use Next.js 16. `vercel.json` sets the Next.js framework so the inner routes deploy correctly.
- Active routes: `/`, `/about`, `/about/nazreen/assets`, `/projects`, `/projects/pusaka`, `/projects/myth-tanah`, `/projects/genesis-roulette`, `/collaboration`, and `/contact`.
- Project ordering: PUSAKA, MYTH: TANAH, then Genesis Roulette under Special Initiatives. Genesis Roulette's page follows the PUSAKA layout (2026-11-19, from GDD v4 / Closed Alpha 0.2.1): status "Closed alpha · Internal testing", Android platform, four-phase roadmap (two complete, closed alpha in progress, next chapter upcoming), with the supplied icon, sky-city key art and Sunset Arena art. Nazreen's interactive asset ordering: Pavilion, then Watchtower.
- About Us: the "Meet the Team" carousel shows Syahmir Supardi and Nazreen Bin Abdul Radzak. Ku Nazrin Ardy (Narrative Designer) and Muhammad Daniel Erfan Bin Arbain (Technical Game Designer) appear below it in a "Special thanks" section with photo, name and role only (no bios), 2026-11-29.

## Contact details

- Email everywhere is `admin@kenyalangku.my` (Cloudflare Email Routing forwards to the studio Gmail), 2026-11-22.
- Phone is the business WhatsApp link `https://wa.me/message/THHM6ZZSR2B7N1` (2026-11-22), shown as "Chat on WhatsApp" on the contact page card, the contact map tooltip and the footer Connect column (Next.js footer and the homepage document). It opens in a new tab.

## Genesis Roulette closed alpha

- Claim system (branch `genesis-roulette-alpha-claim`): `/projects/genesis-roulette/claim`, `/projects/genesis-roulette/download`, `/admin/alpha`, backed by D1 `kenyalangku-alpha` and R2 `genesis-roulette-closed-alpha`. Codes come from the game's own list (`scripts/import-alpha-codes.mjs`). Setup steps and required secrets: `docs/GENESIS_ALPHA_SETUP.md`. The D1 database, R2 bucket `genesis-roulette-closed-alpha`, Turnstile widget, Resend domain and Worker secrets exist in the Takeo Takeshi Cloudflare account. A claim button with a live slot count sits in the Genesis Roulette roadmap.
- Player feedback (branch `genesis-roulette-feedback`, 2026-11-24): `/projects/genesis-roulette/feedback` takes bug reports and playtest feedback into D1 (`migrations/0003_player_feedback.sql`, must be applied to the live database) with screenshots in R2 under `feedback/`. Triage at `/admin/feedback`. Details in `docs/GENESIS_ALPHA_SETUP.md` section 7.
- Claim approval (branch `alpha-approve-before-email`, 2026-11-24): a claim reserves a code and slot but sends nothing; Syahmir approves (emails the code) or rejects (frees code and slot, blocks the email until "Allow again") in `/admin/alpha`. Needs `migrations/0004_claim_approval.sql` on the live database before deploy.
- Captcha + auto email (branch `alpha-captcha-auto-email`, 2026-11-25): Syahmir reverted the approval gate. The claim form shows a visible Turnstile check plus a honeypot; codes are emailed immediately. No new migration.
- Cloudflare Workers Builds: production branch must be `main` (changed 2026-11-22; it was `cloudflare-hosting`, so earlier merges to `main` were only built as previews). Verify the live site after each release.

## Release notes

- The 2026-11-06 GitHub release includes the updated studio pages, PUSAKA roadmap and platform icons, project categories, collaboration content, and mobile adjustments. Current remote branch history has no Claude co-author trailers; earlier branch history was rewritten to remove those trailers without changing file trees.
- Cloudflare is the primary release target. The OpenNext Cloudflare build and Worker deployment passed on 2026-11-06; this deployment was made directly from the CLI and does not establish automatic GitHub-to-Cloudflare releases.
- `npm run lint` passed with four existing warnings; `npm run typecheck` passed. The OpenNext Cloudflare production build passed. A previous local Next.js build was interrupted by a sandbox process/file permission error.

## Handoff rule

When scope, release state, or a product decision changes, replace stale details here with the verified current facts. Do not treat this file as a substitute for checking live state.
