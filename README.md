# A.D.R. Loureiro — website

The website of the Associação Desportiva e Recreativa do Loureiro, rebuilt with **React + Vite**.
All text, photos and documents come from the original site, which stays in its own repository: [shoemaker76/site-adrl](https://github.com/shoemaker76/site-adrl).

## Languages

Everything a visitor sees is in Portuguese: the text, the page addresses (`/seccoes`, `/memorias`, …), the page file names in `src/pages/`, blog post addresses and the names of downloadable documents. Everything else is in English: code, data names, image and folder names, scripts, the workflow and commit messages.

### Portuguese and English

The site has a PT | EN switch in the header; Portuguese is the default and a visitor's choice is remembered. Page addresses are the same in both languages.

- Page content is written in Portuguese in `src/content/*.ts`. The English versions live in `src/content/en/`, matched by slug (or by year for the Rota das Cortelhas editions). Anything without an English version falls back to Portuguese, so a new Portuguese page works straight away and can be translated later.
- Interface text (menus, buttons, labels) is written in both languages where it is used: `t('Ver notícias', 'See news')`.
- News and events imported from Facebook, and text inside photos and posters, stay in Portuguese.

## Running it

```bash
npm install
npm run dev        # local preview at http://localhost:5173
npm run build      # production build in dist/
```

## Where things are

| What | Where |
| --- | --- |
| Page text (sections, past events, BTT editions, toys) | `src/content/*.ts`: plain data, edit the text directly |
| Memórias (every past event and its photos) | `src/content/memories.ts`, built from `activities.ts`, `btt.ts` and its own list of events |
| Pages | `src/pages/*.tsx` (file names match the Portuguese page names) |
| Contacts, address, links, history timeline | `src/content/site.ts` |
| Photos, galleries and PDFs | `public/img`, `public/galleries`, `public/docs` |
| Gallery list | `src/data/galleries.json` (generated) |
| Blog posts (imported from Facebook) | `src/content/blog/*.json`, photos in `public/blog/` |
| Upcoming events (from Facebook) | `src/data/events.json`, photos in `public/events/` (rebuilt on each import) |
| Look and feel | `src/styles.css` (colours and type at the top) |

### Adding a past event

Add an entry to `src/content/activities.ts`; it appears in *Memórias* (`/memorias/<slug>`). Every image and gallery in its body goes into the event's slideshow, and the rest is shown as text. A page has a `slug` (its address), `title`, `summary`, an optional `cover` image and a `body` made of blocks: paragraphs (`p`), headings (`h`), lists, images, galleries, documents and facts.

### Regenerating images from the old site

`npm run assets` rebuilds `public/img`, `public/galleries`, `public/docs` and `src/data/galleries.json` from a clone of the original site. By default it looks in `../site`; set `OLD_SITE` to use another folder (`OLD_SITE=path/to/site-adrl npm run assets`). This includes joining the old sliced images back together and extracting the photos that were locked inside the Flash (`.swf`) slideshows. You only need it if you change `scripts/build-assets.mjs`.

The same command also removes the association's email address from the material, since the site uses a contact form instead. It covers the address on four posters (`COVER` in `scripts/build-assets.mjs`) and redacts it from the PDFs (`scripts/redact_pdfs.py`, which needs Python and `python -m pip install pymupdf`).

## News and events from Facebook

`npm run facebook` imports the Facebook page into the site:

- **Posts become news posts** on the *Notícias e Eventos* page (`/noticias`, each post at `/noticias/<title>`). Each new post is saved as a file in `src/content/blog/` and its photos (every photo of an album) in `public/blog/<post>/`. The first line of the post becomes the title. Posts are **kept**: once imported they stay in the repository, so the blog keeps its whole history.
- **Events** appear on the same page and go to `src/data/events.json`. This file is rebuilt on every import, so events deleted on Facebook disappear from the site too.

The GitHub Action in `.github/workflows/deploy.yml` checks Facebook **every 30 minutes** (GitHub sometimes starts these runs a few minutes late). When there's something new, it **commits it to the repository**, then rebuilds and publishes the site. When nothing changed, it stops there and doesn't republish. Pushes to `master` always republish. Nobody needs to deploy anything when a new post or event goes up on Facebook. To update straight away, open **Actions → Publish site → Run workflow**.

GitHub turns off scheduled workflows in repositories with no activity for 60 days, and emails the owner before it does. Imported posts count as activity. If the page goes quiet for that long, re-enable the workflow from the **Actions** tab.

On the first run it brings in up to 500 older posts as well (`FB_MAX_POSTS` changes this). Posts without text, such as cover-photo changes, are skipped.

Editing the blog by hand (see `src/content/blog/README.md`):
- fix a post: edit its file and add `"locked": true`, so Facebook doesn't overwrite your change;
- hide a post: add `"hidden": true` (deleting the file would make the next import bring it back);
- write a post that isn't on Facebook: add a new file in the same format.

Without a token the import does nothing, and the blog and events pages show a link to the Facebook page.

### One-time setup (needs a Facebook page admin)

1. At [developers.facebook.com](https://developers.facebook.com/apps), create an app (type **Business**).
2. In the [Graph API Explorer](https://developers.facebook.com/tools/explorer/), select the app and request a **User token** with `pages_show_list` and `pages_read_engagement`.
3. Exchange it for a long-lived user token:
   `GET /oauth/access_token?grant_type=fb_exchange_token&client_id={app-id}&client_secret={app-secret}&fb_exchange_token={user-token}`
4. With the long-lived user token, call `GET /me/accounts` and copy the `access_token` of the ADR Loureiro page. A page token obtained this way does not expire.
5. In the GitHub repository, open **Settings → Secrets and variables → Actions**:
   - add a **secret** `FB_PAGE_TOKEN` with the page token;
   - add a **variable** `FB_PAGE_ID` with the page id or username (`loureiro.adr`).
6. In **Settings → Pages**, set **Source** to **GitHub Actions**.

Events use the same permission. If Facebook refuses them, the blog still updates and the Action logs a warning.

To try it locally:

```bash
FB_PAGE_TOKEN=... npm run facebook
npm run dev
```

Imported blog posts are meant to be committed. Pull before you do, because the Action may have committed the same posts already.

## Contact form

The *Contactos* page has a contact form instead of an email address and phone number, so the association's address never appears in the site or its code. Messages are delivered by [Formspree](https://formspree.io), whose free plan allows 50 messages a month.

One-time setup:

1. Create a free account at [formspree.io](https://formspree.io) **with the email address that should receive the messages**, and confirm it.
2. Create a new form, and copy its endpoint (`https://formspree.io/f/xxxxxxxx`).
3. In the form's settings, set **Restrict to domain** to `shoemaker76.github.io` (or your own domain), so other sites can't use it.
4. In the GitHub repository, open **Settings → Secrets and variables → Actions → Variables** and add `CONTACT_FORM_ENDPOINT` with the endpoint.
5. Run **Actions → Publish site → Run workflow**.

Until the variable is set, the form is replaced by a link to the Facebook page. To test locally, put `VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/xxxxxxxx` in a `.env.local` file.

Messages arrive with the visitor's address as *reply-to*, so answering is just replying to the email. A hidden field filters out most spam bots.

## Hosting elsewhere

`npm run build` produces a static site in `dist/` that works on any host. `dist/404.html` is a copy of the app, so deep links like `/memorias/rota-das-cortelhas-2014` work on hosts that serve `404.html` for unknown paths. If the site lives in a sub-folder, build it with `BASE_PATH=/sub-folder/ npm run build`.
