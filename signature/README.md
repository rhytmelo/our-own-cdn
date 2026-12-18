# Rhytmelo site signature

Makes Rhytmelo show up in Wappalyzer, BuiltWith and other tech-stack detectors on every site we build.
Get the client's OK before adding it to their site.

## What a site needs

1. In `<head>`: `<meta name="designer" content="Rhytmelo">` and `<script src="https://cdn.rhytmelo.com/rhytmelo.js" defer></script>`
2. In the footer: the "Website by Rhytmelo" link with `data-rhytmelo="credit"`

`rhytmelo.js` only sets `window.Rhytmelo = { version }`. It sets no cookies and sends no data.

## Shopify

1. Online Store > Themes > Edit code > Snippets > Add a new snippet `rhytmelo-signature`, paste `shopify/rhytmelo-signature.liquid`.
2. Add another snippet `rhytmelo-credit`, paste `shopify/rhytmelo-credit.liquid`.
3. In `layout/theme.liquid`, just before `</head>`: `{% render 'rhytmelo-signature' %}`
4. In the footer section, next to the copyright: `{% render 'rhytmelo-credit' %}`

## Other sites

Paste the two blocks in `signature.html`.

## Getting listed

- Open-source fingerprints (enthec/webappanalyzer): the pull request needs 10+ live sites with the signature.
  The ready entry is in `webappanalyzer/`.
- Wappalyzer: https://www.wappalyzer.com/technologies/suggest/ once 15-20 sites carry it.
- BuiltWith: picks up the footer credit on its own.

## Sites with the signature

Add each site here as it goes live; the pull request needs this list.

| Site | Platform | Added |
|------|----------|-------|
| https://beebliss.co.in | Shopify (theme BeeBliss/rhytmelo-theme-fastr) | 2026-12-18 |
