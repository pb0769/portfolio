# Parth Bansal · Portfolio

I'm Parth, a Bioengineering student at IIT Jodhpur. This site brings together my work in robotics, embedded systems and software, from competition robots to a desktop pathfinding visualizer.

## About the portfolio

The site follows a Formula 1 race weekend in seven laps. Each section has a direct link, so a visitor can jump straight to my work, download my résumé or contact me.

## Key features

- A starting-light sequence, rotating roles and a scrolling skills strip. Press Escape to skip the introduction.
- Persistent lap navigation with a compact mobile menu, keyboard focus handling and reduced-motion support.
- Project cards with links to source code, engineering documentation and video where available.
- A contact form that keeps the draft on failure and shows confirmation after Resend accepts a message.

## Seven laps

| Lap | Section | What you'll find |
| --- | --- | --- |
| 01 | Home | Driver 44, degree, institute and résumé |
| 02 | Driver Profile | Engineering interests, background and social profiles |
| 03 | Race History | Mentoring TARS V1 and V2 at the Robotics Society, IIT Jodhpur, and my internship at Zeevron |
| 04 | Car Setup Sheet | Languages, robotics, machine learning, embedded control and development tools |
| 05 | Podium Finishes | DD Robocon national finals, RoboWars participation and leadership roles |
| 06 | Race Highlights | [DD Robocon 2026](https://github.com/pb0769/DD-Robocon-2026-) and [Maze Solver Visualizer](https://github.com/pb0769/Maze-Solver-Visualizer-) |
| 07 | Pit Radio | Contact form, email and professional profiles |

## Technology

| Layer | Tools |
| --- | --- |
| Interface | React 19, TypeScript, Vite, Tailwind CSS and custom CSS |
| Motion and assets | Motion for reduced-motion preferences, CSS animations, Lucide and locally bundled Fontsource fonts |
| Server | Node.js 24, Vercel Functions, Resend HTTP API and sirv for local production builds |
| Tests | Node's test runner and Playwright with Google Chrome |

## Project structure

```text
api/contact.ts       Vercel entry point
public/              Résumé, project images, organization logos and attribution
server/              Email handler, HTTP headers and standalone Node server
src/content.ts       Navigation, skills, experience, projects and links
src/contact.ts       Validation shared by the browser and server
src/                 React components, styles, icons and fonts
tests/               Browser, contact and function regression tests
vercel.json          Hosting, build and HTTP header configuration
vite.config.ts       Local development and preview middleware
AUDIT.md             Implementation and test history
```

The optional portraits go in `src/portraits/hero.jpg` and `src/portraits/profile.jpg`. Both frames use a 4:5 crop. A 1200 × 1500 px image works well. One photo can fill both frames. The site displays initials when the directory is empty.

## Installation

Use Node.js 24 and npm. Cloning this private repository requires GitHub access.

```sh
git clone https://github.com/pb0769/portfolio.git
cd portfolio
npm ci
```

## Local development

Run `npm run dev` and open the URL Vite prints. The site loads without email credentials.

| Command | Purpose |
| --- | --- |
| `npm run build` | Check types and generate the static site in `dist/` |
| `npm run preview` | Preview the build with the local contact route |
| `npm start` | Serve the build and API at http://127.0.0.1:3000 by default |
| `npm test` | Build and run the browser and server tests with simulated email delivery |

Install Google Chrome before running the browser tests.

## Environment variables

For local delivery, copy [the template](.env.example) to `.env.local`, populate the two values and restart the server.

| Name | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Private sending-only API key from Resend |
| `CONTACT_FROM` | Sender address on the exact domain verified in Resend |

## Contact form and Resend

Pit Radio sends JSON to `POST /api/contact`. The server checks the name, email, subject and message, then sends plain text to the fixed portfolio inbox. The visitor's address becomes Reply-To. Retries of an unchanged draft reuse the submission ID.

For a live check, submit a uniquely titled message, confirm the delivery event in [Resend](https://resend.com/emails), then check the receiving inbox and the reply address. The [Resend test sender](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain) only allows delivery to the account owner's address.

## Vercel deployment

1. Import the GitHub repository with the Vite preset. Use the repository root and select `main` for production.
2. Use Node.js 24, `npm ci` for installation, `npm run build` for the build and `dist` for static output. Vercel packages `api/contact.ts` separately.
3. In **Settings → Environment Variables**, add the two server variables for Production. Mark the API key as Sensitive. Configure Preview separately for trusted test deployments.
4. Deploy after saving the variables. Check the live page, its section links and the contact form. Redeploy after changing credentials.

## Security considerations

- Keep secrets in the host's environment or the ignored local file. A `VITE_` prefix exposes a variable to client code.
- The contact route accepts JSON POST requests up to 32 KiB. It checks a hidden spam field, rejects cross-site browser submissions and limits valid submissions to five per IP per minute in each running instance. Counters reset on cold starts.
- The server fixes the destination, validates single-line fields and returns a generic result. The site sets content, framing, referrer and browser permission policies.
- Run `npm audit` and `npm test` before releases. Keep [third-party notices](public/portfolio-license.txt) with the distributed assets.
