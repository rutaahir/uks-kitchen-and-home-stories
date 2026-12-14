<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Stack is TanStack Start (React), not Django: the platform cannot run Python, and the user agreed to build here.
- Site copy, photos and contact details live in `src/lib/site-data.ts`; pages import from it so content changes happen in one place.
- Brand colours, fonts and all CSS-only animations (intro curtain, hero text, `btn-uks`, `link-underline`) are tokens/utilities in `src/styles.css`; components never hard-code colours.
- First-screen animations (hero, page headers, intro curtain) are CSS keyframes so they play before client code loads; scroll reveals use the `motion` helpers in `src/components/site/motion.tsx`.
- Shared page furniture is in `src/components/site/` (`Header`, `Footer`, `Chrome`, `Sections`); `__root.tsx` renders it around `<Outlet />`.
- The header turns solid immediately on routes listed in `LIGHT_TOP_ROUTES` (pages without a dark photo header); add new pale-topped routes there.
- Contact enquiries go through `submitContact` (`src/lib/contact.functions.ts`): insert into `contact_submissions` with the admin client, then `notifyOwner`. Validation rules live in `src/lib/contact.schema.ts` and are tested in `src/test/contact-schema.test.ts`.
- Photos are Lovable assets (`src/assets/*.asset.json`), converted to WebP before upload; the logo is the original PNG, tinted with `logo-light` / `logo-dark`.
