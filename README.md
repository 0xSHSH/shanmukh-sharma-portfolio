# Shanmukh Sharma — Portfolio

Personal portfolio of Shanmukh Sharma, an AI & Full-Stack Developer and BE Information Technology student based in Pune, India.

Built with Next.js (App Router), TypeScript and Tailwind CSS.

## Getting started

This project uses **pnpm** as its package manager.

```bash
corepack enable
pnpm install
pnpm dev      # start the local dev server
pnpm lint     # run ESLint
pnpm build    # create a production build
pnpm start    # serve the production build
```

## Environment variables

| Variable               | Required | Description                                                        |
| ---------------------- | -------- | ------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Yes      | Absolute production URL used for metadata, canonical and OG tags.  |

Create a `.env.local` for local development:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Set the production value (for example `https://shanmukhsharma.dev`) in your hosting provider.

## Project data

All personal content — identity, summary, social links, education, internship,
skills, projects, certifications, GitHub username, resume path and section
visibility — is centralized in [`src/data/resume.tsx`](src/data/resume.tsx).

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in Vercel and select **pnpm** as the package manager.
3. Add the `NEXT_PUBLIC_SITE_URL` environment variable (Production, Preview and Development).
4. Deploy. Build command `pnpm build`, output is handled automatically by the Next.js preset.

## License

See [LICENSE](LICENSE).
