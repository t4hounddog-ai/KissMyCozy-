## Goal

Keep Lovable's preview/publish (Cloudflare Workers) working exactly as today, and also enable deploying the same codebase to Vercel.

## Current state

- `vercel.json` already exists with the right build config (`bun run build`, output `.output/public`).
- `vite.config.ts` uses `@lovable.dev/vite-tanstack-config`, which auto-applies the Cloudflare plugin at build time.
- `src/server.ts` is the SSR entry, currently shaped for the Cloudflare Workers fetch signature.

The good news: TanStack Start builds to a standard Nitro-style `.output/` directory, which Vercel can serve directly. The Cloudflare plugin only affects the Worker bundle — the `.output/public` static assets and server entry are compatible with Vercel's Node/Edge runtime.

## Plan

1. **Verify `vercel.json`** is correct for TanStack Start (already present — confirm `outputDirectory: ".output/public"` and `buildCommand: "bun run build"`).
2. **Add a `.vercelignore`** to skip Lovable-only files (`.lovable/`, `wrangler.jsonc`) from Vercel uploads.
3. **Document the connection flow** for the user (no code change needed):
   - Push the project to GitHub via Lovable's GitHub button (already connected per earlier turn).
   - In Vercel: New Project → Import the GitHub repo → Framework: "Other" → keep defaults from `vercel.json` → Deploy.
   - Add any required env vars in Vercel's dashboard (none needed for the current site since there's no backend yet).
4. **Leave Lovable publish untouched** — `grannysrvroute.lovable.app` keeps working via Cloudflare. Vercel becomes a parallel deploy target.

## Technical notes

- No changes to `vite.config.ts`, `src/server.ts`, `wrangler.jsonc`, or `package.json` are required. The TanStack Start build emits a portable output that both Cloudflare (via `@cloudflare/vite-plugin`) and Vercel can consume.
- If Vercel's build complains about the Cloudflare Worker output, the fallback is to add a `vercel-build` script that sets an env flag — but the default build should work because Vercel serves from `.output/public` and uses its own server handler.
- Custom domains can be attached on either platform independently.

## Files touched

- `vercel.json` — verify/leave as-is
- `.vercelignore` — create (new)

## Out of scope

- Removing Cloudflare/Lovable hosting
- Setting up custom domains on Vercel (do that in Vercel's dashboard after first deploy)
