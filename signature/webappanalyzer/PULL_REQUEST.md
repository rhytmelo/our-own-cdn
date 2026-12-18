# Add Rhytmelo

**Do not open until 10+ live sites carry the signature** (listed in ../README.md). Their rules close PRs without them.

## How to submit
1. Fork https://github.com/enthec/webappanalyzer
2. Add the block from `rhytmelo-entry.json` to `src/technologies/r.json`
3. Copy `Rhytmelo.svg` to `src/images/icons/`
4. Run `python3 scripts/fix_order.py` and `python3 scripts/check.py`
5. Open the PR with the text below

---

**Technology:** Rhytmelo (https://rhytmelo.com), a digital agency that designs and builds websites and Shopify stores. Sites it builds carry a signature script, meta tag and footer credit.

**Category:** Miscellaneous (19)

**Patterns and where they were observed**
- `scriptSrc` `//cdn\.rhytmelo\.com/rhytmelo\.js`: script tag on every site below; file source at https://github.com/rhytmelo/our-own-cdn/blob/main/rhytmelo.js
- `js` `Rhytmelo.version`: global set by that script
- `meta` `designer: Rhytmelo`: in `<head>` of every site below
- `dom` `a[data-rhytmelo='credit']`: footer credit link on every site below

**Domain ownership:** `cdn.rhytmelo.com` is served by GitHub Pages from https://github.com/rhytmelo/our-own-cdn (CNAME file in the repo), owned by the Rhytmelo GitHub organisation.

**Sites using it**
1. https://beebliss.co.in
2.
3.
4.
5.
6.
7.
8.
9.
10.
