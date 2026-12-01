# Flexus — bookstore & library

Static multi-page website for the Web Technologies course (Narxoz).
HTML + Tailwind CSS only — **no JavaScript**.

## Pages

Page          | What it is
------------- | -------------
`index.html`    | Home — hero, genres, bestsellers, "why us"
`catalog.html`  | Catalog — 30 titles with a CSS-only genre filter
`about_us.html` | About — mission, values, team
`contacts.html` | Contacts — staff cards, map, inquiry form
`basket.html`   | Shopping basket — items, quantities, order summary

Owner         | Page
------------- | -------------
Alen          | index.html
Kamilla       | about_us.html
Talgat        | catalog.html
Eldar         | basket.html
Jamil         | contacts.html

## Running it

Open `index.html` in a browser. That is all — the pages are plain HTML and the
compiled stylesheet is already committed in `css/output.css`.

## Styles

All five pages share **one** stylesheet: `css/output.css`, built from
`css/input.css`. It is not edited by hand.

`css/input.css` contains:

1. `@import "tailwindcss"` — the framework itself.
2. `@source "../*.html"` — which files are scanned for class names.
3. `@theme` — font stacks.
4. `@layer components` — the reusable classes shared by every page:
   `site-container`, `card`, `btn-primary`, `btn-outline`, `btn-mini`,
   `nav-link`, `field`, `eyebrow`, `display-1`, `display-2`, `page-title`, …

Change the look of the whole site in one place — edit those classes.

### Rebuilding the CSS

Required after adding or changing any Tailwind class in the HTML,
otherwise the class simply does not exist in `output.css`.

```bash
npm install     # only the first time
npm run build   # one-off build
npm run watch   # rebuild on every save, while you work
```

## Midterm 2 features

Vanilla JavaScript only, one file per page, all loaded with `defer` in `<head>`.
Two features per member (some took three).

| Feature | Owner | File | Page |
| ------- | ----- | ---- | ---- |
| **R1** · burger menu | Alen | `js/common.js` | every page |
| **R2** · light / dark theme, saved in `localStorage` | Alen | `js/theme.js`, `css/input.css` | every page |
| **R3** · cards from data, search, genre filter | Talgat | `js/catalog.js`, `data/items.json` | catalog |
| sort by price / title / author | Talgat | `js/catalog.js` | catalog |
| **R4** · form validation, live on input | Jamil | `js/contacts.js` | contacts |
| character counter for the message (300) | Jamil | `js/contacts.js` | contacts |
| cart with a counter in the header | Eldar | `js/cart.js`, `js/data.js` | every page |
| order calculator (quantity, shipping rule) | Eldar | `js/basket.js` | basket |
| modal window: checkout confirmation | Eldar | `js/modal.js` | basket |
| modal window: book details | Eldar | `js/book-modal.js` | catalog |
| stats counter animation | Kamilla | `ab.js` | about us |
| countdown timer to a date | Kamilla | `ab.js` | about us |
| back-to-top arrow | Kamilla | `js/scroll-top.js` | every page |

R3 loads its data with `fetch` from `data/items.json` (with a "Loading…" message and an
error message). If the page is opened as `file://`, where the browser blocks `fetch`,
the same books are taken from `js/data.js`, so the catalog still works.

## Design tokens

| Token | Value | Used for |
| ----- | ----- | -------- |
| Accent | `amber-600` / `amber-700` on hover | buttons, prices, links, logo tile |
| Page background | `stone-50` | every page body |
| Surface | `white` + `border-stone-200` + `shadow-sm` | all cards, header, panels |
| Text | `stone-800` body, `slate-900` headings, `stone-500` muted | typography |
| Dark band | `slate-900` | "why us" section, footer |
| Headings | `font-serif` (Palatino / Georgia stack) | display and section titles |

## No JavaScript

Nothing on this site needs scripts:

* the mobile menu is a checkbox + `peer-checked:flex`;
* the catalog filter is `:has()` via `group-has-[#filter-classic:checked]:flex`;
* the basket quantities and totals are static text.

JavaScript (cart logic, filtering, form validation) is the next assignment.

## Images

| Folder | Contents | Used by |
| ------ | -------- | ------- |
| `covers/` | 30 book covers, one per catalog title, named after the title slug | catalog, bestsellers, basket |
| `photos/` | 5 interior photos: bookshelves, coffee corner, children's department, media centre, reading area | home, about us |
| `library.jpg` | the reading hall photo | home, about us |
| `books_photos/` | the original 7 covers — no longer referenced | — |

Cover file names follow the book: `covers/the-hobbit.jpg`, `covers/1984.jpg`,
`covers/harry-potter-and-the-philosophers-stone.jpg`. When you add a title to the
catalog, drop its cover into `covers/` under the same slug.

Sources: book covers came from the Open Library covers API, the iTunes Store ebook
catalogue and Google Books; the interior photos came from Wikimedia Commons. They
are used here for a course project only.

## Notes

* `books_photos/` is superseded by `covers/` and can be deleted.
* The theme lives in `localStorage` under `flexus-theme` (`'dark'` / `'light'`),
  the cart under `flexus-cart` (a JSON array of `{ id, qty }`).
* The dark theme is a set of `body.dark …` rules at the end of `css/input.css`.
  They sit outside `@layer` on purpose, so they beat the Tailwind utilities.
