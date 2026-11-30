# The Larkholt Group — fictional demo site

Static, mobile-first demo website for **The Larkholt Group**, an invented independent real estate practice in the fictional town of **Hollowmere**.

This is a portfolio sample for [Grok Sites](https://gs-groksites.pages.dev). It is **not** a real business, not a real listing service, and not affiliated with any brokerage, franchise or MLS. Every page is marked `noindex, nofollow` and carries a demo banner.

Live demo: https://gs-demo-realtor.pages.dev  
Cloudflare Pages project: `gs-demo-realtor`  
GitHub: https://github.com/brandlancaster/groksites-client-demo-realtor

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero, property-search bar, featured sample listings, buy/sell, fictional neighborhoods, map placeholder, sample quote |
| `listings.html` | Sample listing cards with filters for price, beds, type, and neighborhood/address |
| `listing.html` | Sample listing detail for **42 Willow Court** (gallery, facts, map placeholder, inquiry CTA) |
| `guides.html` | Buy and sell guides, plus a home-valuation request form (`#buy`, `#sell`, `#valuation`) |
| `about.html` | The practice, how we work, sample license number, service-area map placeholder |
| `contact.html` | Contact form (static sample confirmation), office details, map placeholder |
| `404.html` | Custom not-found page (Cloudflare Pages serves it automatically) |
| `styles.css` | All styles. Theme colors are CSS variables in `:root` |
| `script.js` | Mobile menu, listing filters, sample forms, footer year |
| `favicon.svg`, `og-image.jpg` | Icon and 1200×630 social preview |
| `images/*.webp` | Generated sample home photographs (optimized WebP) |

Preview locally: `python3 -m http.server 8984` then open http://127.0.0.1:8984/

## How to edit

- **Brand name, town, phone, email, address, sample license:** search across the `.html` files (and this README). The phone is `(555) 555-0148`, the email is `hello@larkholt.example.com`.
- **Colors and type:** change the CSS variables and font stacks at the top of `styles.css`. Current palette is warm ivory, forest green and brass — not the Grok Sites navy.
- **Sample listings:** the six cards are written in `listings.html` (and three are repeated on `index.html`). Each card uses `data-price`, `data-beds` and `data-type` for the filters. The detail page is `listing.html`.
- **Forms:** both the contact form and the valuation form use the `sample-form` class in `script.js`. They show a confirmation only and **send nothing**. Connect a form service before any real launch.
- **Map:** the illustrated map is a placeholder, not a live embed. Swap it for a real map only with a client’s permission and a real address.
- **Search visibility:** every HTML file has `<meta name="robots" content="noindex, nofollow">`. Remove that only if a real business is ready to be indexed.

## Placeholders (all fictional / sample)

- Business name, town (Hollowmere) and neighborhoods (Millbridge, The Sycamores, West Hollow, Ridge Walk, Riverbend)
- Phone `(555) 555-0148`, email `hello@larkholt.example.com`, address 18 Millbridge Lane
- Sample license # LH-1048
- All listing prices, specs and photographs
- The client quote on the home page (labeled “Sample”)
- Contact and valuation forms (no backend)
- Map and live listing / IDX feed (not connected)

## Imagery

Photographs in `images/` were generated for this demo. They are not photographs of real listed properties. Source files, if present, live in `images/src/` and are not deployed.

## Deploy (Cloudflare Pages)

Deploy only the site files (not `_preview/`, `.git`, `images/src/`, or this README if you prefer it off the live site):

```bash
tmp=$(mktemp -d)
cp *.html *.css *.js favicon.svg og-image.jpg "$tmp"
cp -R images "$tmp/images"
rm -rf "$tmp/images/src"
cd "$tmp" && mkdir -p node_modules/.cache
npx --yes wrangler@3 pages deploy . --project-name gs-demo-realtor --branch main --commit-dirty=true
```

Requires `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in the environment. Touch no other Pages project.
