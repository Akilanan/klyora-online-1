# Security notes

## Immediate action: revoke any key that was committed

A Google AI / Gemini API key was previously stored in the tracked `.env` file in this repository. Treat that credential as compromised, even though the file has now been removed from the current branch.

1. Open [Google Cloud Console → APIs & Services → Credentials](https://console.cloud.google.com/apis/credentials).
2. Identify the key previously used by this project and delete or rotate it. Do not reuse it.
3. Create a replacement key only for server-side use. Apply API restrictions and quotas.
4. Review Google Cloud API usage and billing for unexpected activity.
5. Check any deployment environment variables and replace the exposed key there too.

Deleting a file in a new commit does **not** remove it from earlier Git commits, forks, clones, caches, or previous deployment bundles. If a secret was committed, revoke it first. History rewriting with `git filter-repo` can remove the old blob from a repository's reachable history, but forks, clones, caches, and prior builds may still retain it.

## Gemini API key handling

The storefront is a browser application. Any value placed in a `VITE_*` variable, `window.*` runtime config, HTML, or JavaScript bundle can be read by visitors. Do not put a production Gemini API key in those locations.

The browser-side Gemini integration is intentionally disabled in production until a server-side proxy is configured. The current UI uses its offline fallback in production. For production AI features:

- Add a server-side endpoint (for example, a Vercel Function, Cloudflare Worker, or a backend API).
- Store `GEMINI_API_KEY` in the server's secret manager/environment.
- Have the server validate the request, apply rate limits and usage limits, and call Gemini.
- Return only the minimum required response to the browser.
- Never accept a client-supplied API key or expose the server secret in responses.

For local-only development, use a dedicated restricted test key in a local `.env.local` file, bind the development server to localhost, and never commit that file. Local browser calls still expose the key to the local browser session, so this is for development only—not a production pattern.

## Other credentials

- Never commit Shopify Admin tokens, Meta access tokens, Supabase service-role keys, passwords, private keys, or customer data.
- Public Storefront API identifiers may be designed for browser use, but Shopify Admin and service-role credentials are not.
- Use GitHub Actions secrets or the deployment provider's secret manager for CI/CD credentials.
- Rotate any credential that has appeared in Git history, build logs, screenshots, issue comments, or chat transcripts.

## Repository hygiene

The repository ignores `.env` and `.env.local`. Keep only placeholder variable names in `.env.example`; never put real values there.
