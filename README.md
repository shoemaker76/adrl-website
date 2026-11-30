# A.D.R. Loureiro — website

The website of the Associação Desportiva e Recreativa do Loureiro, rebuilt with **React + Vite**.
All text, photos and documents come from the original site, which stays in its own repository: [shoemaker76/site-adrl](https://github.com/shoemaker76/site-adrl).

## Running it

```bash
npm install
npm run dev        # local preview at http://localhost:5173
npm run build      # production build in dist/
```

## Where things are

| What | Where |
| --- | --- |
| Page text (sections, activities, BTT editions, toys, archive) | `src/content/*.ts` — plain data, edit the text directly |
| Contacts, address, links, history timeline | `src/content/site.ts` |
| Photos, galleries and PDFs | `public/img`, `public/galerias`, `public/docs` |
| Gallery list | `src/data/galleries.json` (generated) |
| News and events from Facebook | `src/data/facebook.json` (generated) |
| Look and feel | `src/styles.css` (colours and type at the top) |

### Adding a past activity

Add an entry to `src/content/atividades.ts`. A page has a `slug` (its address), `title`, `summary`, an optional `cover` image and a `body` made of blocks: paragraphs (`p`), headings (`h`), lists, images, galleries, documents and facts.

### Regenerating images from the old site

`npm run assets` rebuilds `public/img`, `public/galerias`, `public/docs` and `src/data/galleries.json` from a clone of the original site. By default it looks in `../site`; set `OLD_SITE` to use another folder (`OLD_SITE=path/to/site-adrl npm run assets`). This includes joining the old sliced images back together and extracting the photos that were locked inside the Flash (`.swf`) slideshows. You only need it if you change `scripts/build-assets.mjs`.

## News and events from Facebook

`npm run facebook` downloads the latest posts and events from the Facebook page into `src/data/facebook.json` and saves their pictures in `public/fb/`. Without a token it does nothing and the site shows a link to the Facebook page instead.

The GitHub Action in `.github/workflows/deploy.yml` runs this every day at 06:00 UTC, and on every push to `master`, then publishes the site to GitHub Pages.

### One-time setup (needs a Facebook page admin)

1. At [developers.facebook.com](https://developers.facebook.com/apps), create an app (type **Business**).
2. In the [Graph API Explorer](https://developers.facebook.com/tools/explorer/), select the app and request a **User token** with `pages_show_list` and `pages_read_engagement`.
3. Exchange it for a long-lived user token:
   `GET /oauth/access_token?grant_type=fb_exchange_token&client_id={app-id}&client_secret={app-secret}&fb_exchange_token={user-token}`
4. With the long-lived user token, call `GET /me/accounts` and copy the `access_token` of the ADR Loureiro page. A page token obtained this way does not expire.
5. In the GitHub repository, open **Settings → Secrets and variables → Actions**:
   - add a **secret** `FB_PAGE_TOKEN` with the page token;
   - add a **variable** `FB_PAGE_ID` with the page id or username (`adrloureiro`).
6. In **Settings → Pages**, set **Source** to **GitHub Actions**.

Events need the same permission. If Facebook refuses them, posts still update and the Action logs a warning.

To try it locally:

```bash
FB_PAGE_TOKEN=... npm run facebook
npm run dev
```

Don't commit the fetched `src/data/facebook.json` or `public/fb/`. The Action fetches fresh data on every build.

## Hosting elsewhere

`npm run build` produces a static site in `dist/` that works on any host. `dist/404.html` is a copy of the app, so deep links like `/rota-das-cortelhas/2014` work on hosts that serve `404.html` for unknown paths. If the site lives in a sub-folder, build it with `BASE_PATH=/sub-folder/ npm run build`.
