# Shanmukh Sharma

AI and full-stack developer studying Information Technology in Pune, India.

[Portfolio](https://shanmukh-sharma-portfolio.vercel.app/) · [Project index](https://shanmukh-sharma-portfolio.vercel.app/projects) · [Recruiter view](https://shanmukh-sharma-portfolio.vercel.app/recruiter) · [Résumé PDF](https://shanmukh-sharma-portfolio.vercel.app/shanmukh-sharma-resume.pdf)

[![Portfolio checks](https://github.com/0xSHSH/shanmukh-sharma-portfolio/actions/workflows/portfolio.yml/badge.svg)](https://github.com/0xSHSH/shanmukh-sharma-portfolio/actions/workflows/portfolio.yml)

<p><img width="76%" src="docs/home-1440.png" alt="Desktop portfolio with the original serif headings"><img width="21%" src="docs/projects-390.png" alt="Mobile project gallery"></p>

## Take a short tour

- Press **Ctrl K** or **⌘ K** to find a project or page. Use **Explore** on a phone.
- Try [PyLib](https://shanmukh-sharma-portfolio.vercel.app/projects/pylib), [TalentGraph](https://shanmukh-sharma-portfolio.vercel.app/projects/talentgraph) or [ReplyForge](https://shanmukh-sharma-portfolio.vercel.app/projects/replyforge). Each study explains a problem, implementation choices and a practical check.
- Search the [portfolio index](https://shanmukh-sharma-portfolio.vercel.app/ask) using a technology or topic. The search runs locally against published entries without sending questions to a provider.
- The [guestbook](https://shanmukh-sharma-portfolio.vercel.app/guestbook) opens a draft in your email app. Only explicitly approved notes are added to the page manually.

## Run locally

Use Node.js 22, Corepack and the pinned pnpm release.

~~~sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
~~~

Visit http://localhost:3000. For a production check, run the following in place of the development server.

~~~sh
pnpm lint
pnpm build
pnpm start
~~~

In another terminal, install the test dependencies and run the desktop and phone checks.

~~~sh
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py
~~~

## Maintain the site

| Content | Source |
| --- | --- |
| Biography, contact, skills, internship and education | [resume.tsx](src/data/resume.tsx) |
| Project order, case studies and merged contributions | [studies.ts](src/data/studies.ts) |
| Local screenshots | [public/projects](public/projects) |
| Current interests | [Now](src/app/now/page.tsx) |
| Approved notes | [Guestbook](src/app/guestbook/page.tsx) |

The first three studies appear on the homepage. Keep slugs stable when changing the order. Use public screenshots with no credentials or personal data. The contribution calendar uses a third-party public data source and links back to GitHub if it is unavailable.

## Deployment

The existing Vercel Git integration builds Next.js on pushes. Set NEXT_PUBLIC_SITE_URL to the production origin for canonical URLs and metadata. If changing domains, regenerate public/share.png and update the share link and production references.

Analytics is off by default. To opt in, enable Web Analytics in the Vercel dashboard and set ENABLE_ANALYTICS=true before building on Vercel.

The interface uses Instrument Serif and DM Sans, Tailwind, Next.js App Router and Framer Motion. [License](LICENSE).


---

If you found this repository useful, you can support [Shanmukh Sharma’s open-source work](https://buymeacoffee.com/shanmukhsharma).

[![Buy me a coffee](https://img.shields.io/badge/Buy_me_a_coffee-FFDD00?style=flat-square&logo=buymeacoffee&logoColor=000000)](https://buymeacoffee.com/shanmukhsharma)
