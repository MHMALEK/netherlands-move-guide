# Search engines and AI services

`npm run build` writes every page as HTML with its text in it (`scripts/prerender.mjs`). The browser then takes over as before.

- **Texts from Sanity** are the ones from the moment of the build. The browser asks for newer ones, search engines see them after the next build. If Sanity does not answer, the build stops and the site that is online stays.
- **A new page** needs a title and description in `src/content/pageHead.js`. That also puts it in the sitemap and `llms.txt`. A new kind of address (`/something/:id`) goes in `pathnames()` in `src/entry-server.jsx` and in `INDEXED_UNDER`.
- **Unknown addresses** answer 404. Addresses that exist but are not known at build time are listed under `rewrites` in `vercel.json` and get `app.html`, the page without text. The offline copy uses `app.html` too.
- **Plain text**: every page also has a `.md` address. `llms.txt` lists them.
- **Structured data** is in `src/server/pageData.js`. It only repeats what the page shows.
- Code that runs while a page renders cannot use `window` or `document`. Use an effect, or give `useSyncExternalStore` a third argument.
