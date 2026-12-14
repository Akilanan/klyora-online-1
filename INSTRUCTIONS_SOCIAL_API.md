# Instagram Graph API setup (server-side secrets only)

This guide is for configuring the Instagram publishing workflow. Never paste access tokens, app secrets, passwords, or account recovery codes into ChatGPT, GitHub issues, README files, or source code.

## 1. Create a Meta app

1. Open [Meta for Developers](https://developers.facebook.com/).
2. Create or select the app associated with the Instagram professional account.
3. Add the Instagram Graph API product and complete Meta's required business/account setup.
4. Request only the permissions needed by the publishing workflow, then complete any app review / business verification required by Meta.

## 2. Obtain and verify the publishing credentials

Use the current Meta Graph API Explorer and the official documentation for the app/account type. Meta changes permission names and review requirements; do not rely on an old token-generation screenshot.

The automation expects these server-side variables:

- `IG_ACCESS_TOKEN`
- `IG_USER_ID`

Treat both as secrets. Tokens are revocable and may expire; use Meta's supported long-lived-token process where applicable and monitor expiry.

## 3. Store credentials securely

For local Node scripts, put credentials in an ignored local `.env` file. Do not prefix these variables with `VITE_`: Vite publishes `VITE_*` values into browser JavaScript.

For GitHub Actions:

1. Open the repository **Settings → Secrets and variables → Actions**.
2. Add `IG_ACCESS_TOKEN`, `IG_USER_ID`, and `GEMINI_API_KEY` as repository secrets.
3. Ensure workflow YAML passes them only through the step's `env:` block.
4. Never echo, print, artifact, or commit secret values.

For production AI storefront features, call a server-side proxy that holds the Gemini key. The current storefront build intentionally does not call Gemini directly from the browser.

## 4. Verify without exposing credentials

Run the workflow manually with non-secret input only, inspect the redacted logs, and verify that a test publish behaves as expected. Rotate any credential that was ever committed, pasted into a message, included in a screenshot, or written into a public build.
