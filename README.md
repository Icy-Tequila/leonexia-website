# leonexia-website

Built with Next.js, TypeScript and Tailwind CSS.

## See it on your computer

1. `npm install` (first time only)
2. `npm run dev`
3. Open http://localhost:3000

## Where things are

- `src/app/` – one folder per page
- `src/components/` – shared pieces (menu, footer, buttons)
- `src/data/` – text you may want to change (contact details, services, industries)

## Changing home page content

- Pictures: put files in `public/images`, then add their paths in `src/data/images.ts`.
- Case study panels: `src/data/projects.ts` (set `sample: false` for real projects).
- Questions and answers: `src/data/faqs.ts`.
- Industry descriptions: `src/data/industries.ts`.

## Changing the other pages

| To change | Edit |
| --- | --- |
| What each service says when opened | `src/data/serviceDetails.ts` |
| Projects page cards | `src/data/projects.ts` (the `work` list) |
| The Fleet Tracker case study | `src/data/caseStudies.ts` |
| Blog articles | `src/data/posts.ts` (a post gets its own page once it has `sections`) |

Everything marked "Sample" is made up. Replace it before presenting it as real work.
The contact form and the Request a Proposal pop-up do not send anything yet.

## The Request a Proposal pop-up

- Questions and choices: `src/data/proposal.ts`
- Field checks (name, email, phone, message): `src/lib/checks.ts`
- Any link ending in `#proposal` opens it.
