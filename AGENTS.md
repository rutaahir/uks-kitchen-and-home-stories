# Project Guidelines

- Stack is TanStack Start (React) with file-based routing in `src/routes/`.
- Site copy, photos, and contact details live in `src/lib/site-data.ts`; pages import from it so content changes happen in one place.
- Brand colours, fonts, and CSS-only first-screen animations (`intro curtain`, `hero text`, `btn-uks`, `link-underline`) are tokens/utilities in `src/styles.css`; components should not hard-code colours.
- Scroll reveals use the `motion` helpers in `src/components/site/motion.tsx`.
- Shared page chrome lives in `src/components/site/` (`Header`, `Footer`, `Chrome`, `Sections`); `src/routes/__root.tsx` renders it around `<Outlet />`.
- The header turns solid immediately on routes listed in `LIGHT_TOP_ROUTES` (pages without a dark photo header); add new pale-topped routes there.
- Contact enquiries go through `submitContact` (`src/lib/contact.functions.ts`), which validates with `src/lib/contact.schema.ts` and inserts into `contact_submissions` via `supabaseAdmin`. Validation is tested in `src/test/contact-schema.test.ts`.
