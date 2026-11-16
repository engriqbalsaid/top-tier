@AGENTS.md

# Bilingual site (English + Arabic)

The site is served in English (root URLs) and Arabic (`/ar/...`) from `src/app/[lang]`.

- Every user-visible English string must be translatable: use `t("...")` (server components, `getT()` / `getLocalized()` from `@/i18n/server`), `tx("...")` for module-level literals, or put it in a data file under `src/lib` (data is localised with `localize()`). Never hard-code English in JSX without `t()`.
- Use `Link` from `@/i18n/link` (not `next/link`) so links stay in the visitor's language.
- After adding or changing English content run `npm run i18n:check`. If strings are missing, translate them (`npm run i18n:todo`, then `npm run i18n:merge -- <files>`) or run `npm run i18n:translate` (needs `ANTHROPIC_API_KEY`). Arabic must always ship together with the English change.
- Use logical Tailwind classes (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`) instead of left/right ones so RTL works.
- Arabic URLs use Arabic slugs (`/ar/خدمات/صيانة-الفلل`). When adding a service, area, blog post or page, add its Arabic slug to `src/i18n/slugs.ts` (`npm run i18n:check` reports missing ones). Always build paths with `localizePath()` / `Link`, never by concatenating `/ar`.
- Every service page has a one-level URL under `/services/`. Sub-service pages get a keyword URL listed in `src/i18n/public-paths.ts` (e.g. `/services/split-ac-cleaning-dubai`); service + area pages are built automatically (`/services/ac-cleaning-jumeirah-dubai`). When adding a sub-service, add its entry there (`npm run i18n:check` reports missing or clashing URLs). Changing a live URL needs the old one redirected; `src/proxy.ts` already redirects the older two-level URLs.
- A service + area page exists only with its own hand-written local guide in `src/lib/area-content.ts` (true, area-specific facts; no sentences shared with other guides or the main service page). To add one, write the guide, translate it, then remove the area from `excludedServiceAreas` in `src/lib/service-area-rules.ts`. `npm run i18n:check` fails if a published area page has no guide.
