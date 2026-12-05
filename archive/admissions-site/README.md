# Archived: admissions-mentorship versions of public pages

These are the versions of the About, Stay Updated, Disclaimer, Privacy, and Terms pages from
before PA Mentor Studio was repositioned as an educational resource platform
(December 2026). They are kept here for reference and possible reuse. They
are **not** routed, built, type-checked, or linted: the `archive/` folder is
excluded in `tsconfig.json` and `eslint.config.mjs`.

| Archived file | Live page it came from |
| --- | --- |
| `about/page.tsx` | `app/about/page.tsx` (`/about`) |
| `updates/page.tsx` | `app/updates/page.tsx` (`/updates`) |
| `disclaimer/page.tsx` | `app/disclaimer/page.tsx` (`/disclaimer`) |
| `privacy/page.tsx` | `app/privacy/page.tsx` (`/privacy`) |
| `terms/page.tsx` | `app/terms/page.tsx` (`/terms`) |

To restore one, copy it back over the live file in `app/`.

The admissions mentorship pages themselves (`/services`, `/services/*`,
`/apply`, `/faq`, `/student-qa`, `/masterclass`, `/masterclass/*`) were not
moved. Their code is still in `app/`; they are hidden by
temporary redirects to the homepage in `next.config.ts`. Remove those
redirects to bring them back.
