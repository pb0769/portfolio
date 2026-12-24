# Parth Bansal portfolio · delivery report

## Vercel readiness update

The project now builds the Vite frontend into `dist` and exposes the existing mail handler as a Node 24 function at `/api/contact`. Vercel applies the security headers from `vercel.json` to static pages and functions. Local secrets are excluded from CLI uploads. The function uses Vercel's client IP header for its per-instance burst limit. Counts reset on cold starts and are independent across instances.

The production build, Chrome contact and navigation tests, and local Vercel handler test passed. The latter exercised the exported entry point with simulated provider acceptance, method handling and client rate limits. The locked dependency tree passed `npm audit` with zero reported advisories. The browser bundle excluded the server mail transport and its environment variable names.

Import the folder containing `vercel.json` as a Vercel project with the Vite preset. Set `RESEND_API_KEY` (a private sending-only key) and `CONTACT_FROM` (an email address on your Resend-verified domain) in the project's Production environment and in Preview if testing there. Deploy after setting the variables. Send one message through the deployed form and verify its arrival at parthbansal0769@gmail.com. Hosted execution and live delivery are pending this step.

The following sections record the earlier local audit and its original scope.

## 01. Changes implemented

Robotics Society, IIT Jodhpur appears first with green accents and LIVE. Zeevron appears second in orange. Both retain the supplied descriptions, roles, date ranges in their existing abbreviated format, and tags.

The transparent Robotics wordmark and purple Zeevron mark match the uploaded PNGs byte for byte. Light backing plates use contain sizing with the existing hover scale. At 1440 × 900, both cards remained 1216 × 218 CSS pixels with a 110 px title inset. The empty form measured approximately 653 × 542 px, matching the reference at that width.

## 02. Contact form

Chrome and the original local handler confirmed that clicking Transmit Message triggered a mailto draft, issued zero HTTP submissions and showed draft guidance. No JavaScript exception appeared. The original site had no mail backend. Fields started empty in a clean browser. The subject was optional.

The [reference component](https://github.com/Agam77055/portfolio/blob/main/src/components/pit/Sections.tsx) submits directly to Formspree and changes the button based on the HTTP result. The [live reference](https://www.agamhsingh.com/) showed required-field validation and an acknowledgement when the browser received a simulated success. No real message went to the reference owner. Provider settings and downstream delivery were unavailable for verification.

The updated site posts JSON to `/api/contact`. Node validates the payload and sends plain text through the [Resend email API](https://resend.com/docs/api-reference/emails/send-email) to **parthbansal0769@gmail.com**. The visitor's address is the reply address. The configured sender and fixed recipient stay under server control.

The button shows a busy state while fields are locked. Unchanged retries reuse a [Resend idempotency key](https://resend.com/docs/dashboard/emails/idempotency-keys). The form clears only after an OK provider response with an email ID. This confirms acceptance. Inbox arrival requires a separate delivery check.

## 03. Defensive controls and package maintenance

Severity describes operational impact or possible deployment risk. This work covers defensive implementation and functional checks. It does not certify security. Vulnerability discovery, penetration testing, secret scanning, Git history inspection and npm audit were outside the work performed.

| Area | Finding | Severity | Resolution |
|---|---|---|---|
| Frontend | Confirmed dependence on a local mail handler and no provider feedback | Medium · functionality | Same-origin submission, visible status, required inputs and duplicate-submit guard |
| Backend | Confirmed absence of an email route. Resend is still unconfigured | High · delivery blocker | Implemented Node route. It returns 503 and retains the draft until configured |
| Backend | Potential spam and send-volume risk for a public form | Medium · potential | Hidden bot field, JSON POST, 32 KiB cap, field limits, server validation, text-only mail, timeouts and five valid attempts per peer per minute |
| Dependencies | npm ls passed. No lockfile entries marked deprecated. npm outdated listed only Node types 26 versus installed 24 | Informational | Kept Node 24 types aligned with runtime. No automatic upgrades. Known-vulnerability status unassessed |
| Deployment | A static-only upload would leave the contact route unavailable | High · conditional | Deploy the Node process with the built site and server environment |
| Deployment | Production HTTPS, proxy settings and repository history were unavailable locally | Unrated | Added environment exclusions and response headers. Confirm HTTPS and rate limits on the actual host |

The production server serves static files from dist. Its root returned a content security policy, nosniff, referrer policy and camera, microphone and geolocation restrictions. The policy retains inline styles used by the existing design. The final client JS contained none of the two environment variable names, the provider URL or the server-side idempotency header name. No real key was available to test. The working folder had no Git metadata. No commit, push or deployment occurred.

The rate limit uses the socket peer and local process memory. Clients behind a proxy can share a limit. Multiple instances have separate counters and restarts clear them. Use a per-client limit at the hosting edge for proxied or replicated deployments.

## 04. Bugs corrected

- Replaced the mail draft flow and optional subject with validated submission, confirmation, error recovery and retry.
- Fixed initial fragment navigation. Before the correction, direct URLs for all six lower laps opened at Home.
- Fixed keyboard focus after section changes. Tab from Pit Radio now lands on Your Name on desktop and mobile.
- Corrected a font loading error introduced during testing by serving fonts as local files.
- Raised form label contrast on the card from 3.46:1 to 5.62:1. Added higher contrast support for muted labels when requested by the browser. The existing red accents and other subdued text remain. Full WCAG compliance was not established.

## 05. Test results

**Passed** — TypeScript and production build, both saved Chrome suites, and additional local browser checks. Run `npm test` with Node 24, installed dependencies and Google Chrome. Tests use a simulated email service.

| Check | Observed result |
|---|---|
| Empty form, malformed email, missing subject, missing message, whitespace-only message | Blocked before POST. Also checked invalid fields directly at the local handler |
| Valid submission, loading, repeated clicks | Single POST during pending state. Confirmed trimmed message, recipient and reply address using a simulated provider |
| Provider failure and OK response without an ID | Visible error, original input retained, retry available |
| Acceptance with simulated provider ID | Exact requested success text and supporting sentence appeared, then verified all four fields empty |
| Local send limit | Sixth valid attempt returned 429 in the test process |
| Missing provider setup | Development, preview and production returned 503. Chrome showed an unavailable notice and retained the draft |
| Seven laps at twelve viewport sizes | All section buttons, active states, mobile menu, Escape and overflow assertions passed |
| Motion and interactions | Starting lights, role rotation, hero actions, scroll, reveals, experience hover and ticker pause passed. Checked keyboard focus, reduced motion and form labels |
| Assets and links | Both logos decoded, project images rendered, local résumé returned PDF, and all 17 anchors resolved to the nine expected distinct targets |
| External pages | GitHub profile, both repositories, Google Docs report and Drive video pages returned 200. Media playback and downloads were not tested |
| Local performance | A desktop reduced-motion sample reported zero initial layout shift and about 185 KB of initial resource transfer. This local sample excludes later lazy loads. The original PNGs total about 1.05 MB and load lazily |
| Console | No unexpected runtime errors or warnings on the final local navigation run. The build emits third-party module directive warnings. Expected HTTP failures were deliberate form tests |

Tested widths and heights in CSS pixels were 1700×900, 1280×720, 1101×800, 1001×700, 981×742, 910×750, 821×1180, 820×1180, 700×960, 390×844, 320×680 and 740×360. Additional measurements used 1440×900.

**Inconclusive or not tested** — LinkedIn returned a signup screen with HTTP 999 and LeetCode returned a challenge with HTTP 403. Both supplied URLs were preserved. Real inbox delivery, production hosting, real devices, Safari and Firefox, full screen-reader testing and load testing remain unverified. Existing portrait placeholders and masked phone remain unchanged.

## 06. Required configuration

1. Create a Resend account and a sending-only API key. Verify your sending domain and choose a sender address on it. For a self-test, [Resend restricts its testing domain](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain) to the account's own email address.
2. Copy `.env.example` to `.env.local` in the project root. Set `RESEND_API_KEY` and `CONTACT_FROM` to the private key and sender email. Keep the key out of chat, client code and Git. On a host, use server environment variables.
3. Use Node 24. On a fresh checkout run `npm ci`, then `npm run build` and `npm start`. Restart after changing configuration. The default address is http://127.0.0.1:3000. Set HOST and PORT according to your Node host. Serve through HTTPS. Include server/, src/contact.ts, dist/, package metadata and installed runtime dependencies.
4. Send one uniquely titled message from the running form, check Resend's delivery event, then check the destination Gmail inbox and spam folder. Confirm Reply uses the visitor address.

## 07. Important files

| Files | Purpose |
|---|---|
| src/content.ts, src/Sections.tsx, src/style.css | Experience order, logo rendering, contact UI and states |
| public/robotics-society.png, public/zeevron.png | Original supplied artwork |
| src/contact.ts, server/contact.ts | Shared validation and Resend delivery handler |
| server/index.ts, server/headers.ts, vite.config.ts | Production static server, headers and local integration |
| src/hooks.ts, src/Chrome.tsx, src/Hero.tsx, src/main.tsx | Keyboard navigation and initial fragment handling |
| .env.example, .gitignore | Server configuration template and exclusions |
| package.json, package-lock.json, tsconfig.json | Scripts, runtime static-file dependency, Node types and build settings |
| tests/contact.mjs, tests/navigation.mjs | Repeatable Chrome regression checks |
