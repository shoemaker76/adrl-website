# Blog posts

Each `.json` file here is one blog post. The daily GitHub Action imports new
posts from the Facebook page automatically (`scripts/fetch-facebook.mjs`).

You can also edit a post or write one by hand. A post looks like this:

```json
{
  "slug": "festa-de-natal-2026",
  "title": "Festa de Natal 2026",
  "body": "Texto da publicação.\n\nParágrafos separados por uma linha em branco.",
  "date": "2026-12-26T10:00:00+0000",
  "images": [{ "src": "/blog/festa-de-natal-2026/01.webp", "thumb": "/blog/festa-de-natal-2026/01-t.webp", "width": 1600, "height": 1200 }]
}
```

If you hand-edit a post that came from Facebook, add `"locked": true` so later
imports don't overwrite your changes with the text from Facebook.

To remove an imported post for good, keep its file but add `"hidden": true`.
Otherwise the next import would bring it back from Facebook.
