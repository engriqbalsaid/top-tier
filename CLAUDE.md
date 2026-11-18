@AGENTS.md

# Bilingual site (English + Arabic)

The site is served in English (root URLs) and Arabic (`/ar/...`) from `src/app/[lang]`.

- Every user-visible English string must be translatable: use `t("...")` (server components, `getT()` / `getLocalized()` from `@/i18n/server`), `tx("...")` for module-level literals, or put it in a data file under `src/lib` (data is localised with `localize()`). Never hard-code English in JSX without `t()`.
- Use `Link` from `@/i18n/link` (not `next/link`) so links stay in the visitor's language.
- After adding or changing English content run `npm run i18n:check`. If strings are missing, translate them (`npm run i18n:todo`, then `npm run i18n:merge -- <files>`) or run `npm run i18n:translate` (needs `ANTHROPIC_API_KEY`). Arabic must always ship together with the English change.
- Use logical Tailwind classes (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`) instead of left/right ones so RTL works.
- Arabic URLs use Arabic slugs (`/ar/خدمات/صيانة-الفلل`). When adding a service, area, blog post or page, add its Arabic slug to `src/i18n/slugs.ts` (`npm run i18n:check` reports missing ones). Always build paths with `localizePath()` / `Link`, never by concatenating `/ar`.
- Every service page has a one-level URL under `/services/`. Sub-service pages get a keyword URL listed in `src/i18n/public-paths.ts` (e.g. `/services/split-ac-cleaning-dubai`); service + area pages are built automatically under `/areas/` (`/areas/ac-cleaning-services-jumeirah`, Arabic `/ar/المناطق/<service>-في-<area>`). When adding a sub-service, add its entry there (`npm run i18n:check` reports missing or clashing URLs). Changing a live URL needs the old one redirected; `src/proxy.ts` already redirects the older URLs (`/services/ac-cleaning-jumeirah-dubai`, `/services/ac-cleaning-dubai/jumeirah`).
- A service + area page exists only with its own hand-written local guide in `src/lib/area-content.ts` (true, area-specific facts; no sentences shared with other guides or the main service page). To add one, write the guide, translate it, then remove the area from `excludedServiceAreas` in `src/lib/service-area-rules.ts`. `npm run i18n:check` fails if a published area page has no guide.
- Each Dubai area has an area page at `/areas/<area>` (`src/lib/area-pages.ts`, listed with search on `/areas`) that links to every service offered there. Area hubs (`src/lib/area-hubs.ts`) share the `/areas/` route. Areas in `ADDED_AREAS` (`src/lib/service-area-rules.ts`) have an area page only, no service + area pages. Keep area page content hand-written and specific to that area.
