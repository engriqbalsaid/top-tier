@AGENTS.md

# Bilingual site (English + Arabic)

The site is served in English (root URLs) and Arabic (`/ar/...`) from `src/app/[lang]`.

- Every user-visible English string must be translatable: use `t("...")` (server components, `getT()` / `getLocalized()` from `@/i18n/server`), `tx("...")` for module-level literals, or put it in a data file under `src/lib` (data is localised with `localize()`). Never hard-code English in JSX without `t()`.
- Use `Link` from `@/i18n/link` (not `next/link`) so links stay in the visitor's language.
- After adding or changing English content run `npm run i18n:check`. If strings are missing, translate them (`npm run i18n:todo`, then `npm run i18n:merge -- <files>`) or run `npm run i18n:translate` (needs `ANTHROPIC_API_KEY`). Arabic must always ship together with the English change.
- Use logical Tailwind classes (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`) instead of left/right ones so RTL works.
- Arabic URLs use Arabic slugs (`/ar/خدمات/صيانة-الفلل`). When adding a service, area, blog post or page, add its Arabic slug to `src/i18n/slugs.ts` (`npm run i18n:check` reports missing ones). Always build paths with `localizePath()` / `Link`, never by concatenating `/ar`.
