# R.K Aqua Solutions website

The marketing site for R.K Aqua Solutions, Hyderabad, built with **React 19** and **Vite**.

## Run it

```bash
npm install      # first time only
npm run dev      # local dev server at http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build locally
```

## Deploy

`npm run build` produces a static site in `dist/`. Upload the **contents** of `dist/` to any static host:
Netlify, Vercel, GitHub Pages, Cloudflare Pages, or the `public_html` folder on cPanel hosting.
Asset paths are relative, so the site also works from a sub-folder.

On Netlify, connect the GitHub repository and it builds on every push to `main`. The build command
(`npm run build`) and publish folder (`dist`) are set in `netlify.toml`. Never publish the repository
root: its `index.html` is the source template, and on its own it shows a blank page.

## Editing content

You rarely need to touch components. Content lives in `src/data/`:

| File | What it controls |
| --- | --- |
| `src/data/site.js` | Business name, phone and WhatsApp numbers, opening hours, rating, GSTIN, service radius, and the two branches (address lines and the Google Maps search for "Get directions") |
| `src/data/products.js` | Purifier catalogue: each model with its colours, prices, photos, description and features |
| `src/data/content.js` | Brand strip, "Why us" highlights, purification stages, solutions, installation photos, spare parts, reviews, FAQs, enquiry topics |

Some search details (address, hours, GSTIN) are also repeated in the structured data block in `index.html`.
Update them there too if they change.

### Products and colours

Each product in `products.js` is one model, and `variants` lists its colours. A variant has:

- `name` and `swatch` (a CSS colour, or a gradient for two-tone finishes)
- `price` (the starting price for that colour, or `null` to show "Ask for today's price")
- `image` (a photo of that colour; only list colours and products you have a photo of)
- `note` (optional, shown in the details dialog)

The colour dots on the cards, the details dialog, the hero and the enquiry form all read from this list.

### Adding or replacing a photo

1. Save the photo in the right folder under `src/assets/images/`:
   - `products/`: purifier photos, as **960 × 960 WebP** on a plain light background
   - `work/`: installation photos, as a large version plus a smaller `-sm` copy for the grid
   - `store/`: shop photos
   - `parts/`: spare-part photos, as **4:3**
2. Import it at the top of the data file, e.g.
   `import rivaahSilver from '../assets/images/products/rivaah-metallic-silver.webp';`
3. Use it, e.g. `image: rivaahSilver` on that colour in `products.js`.

The products grid adjusts to the number of purifiers: the "Not sure which one suits your water?" card
widens to fill the last row.

In the installations grid (`installations` in `content.js`), portrait photos fill one column.
Set `wide: true` on landscape photos so they span two.

## Fonts

Headings use **Fraunces** (a serif) and body text uses **Outfit** (a geometric sans). Both are free fonts,
installed through npm (`@fontsource-variable/...`) and bundled with the site, so no Google Fonts request is
made. The pairing follows the CRED app's style: a high-contrast serif for headings over a clean sans.
CRED's own fonts (Cirka and Gilroy) are commercial and need a paid licence.

## How enquiries work

The contact form has no server. It validates the name and mobile number, then opens WhatsApp with the
enquiry pre-filled, including the purifier and colour if one was picked. The message goes to the number in
`site.js`, and the visitor taps **Send**. Every "Enquire" button on the site pre-fills the form first.

## Mobile

The site is built for phones from 320 px wide up, in portrait and landscape. When you change a layout, keep to these rules:

- Use `minmax(0, 1fr)` for grid columns, not `1fr`, so a long word or button can't push the page wider than the screen.
- Keep anything people tap at least 44 px tall on touch screens. The `@media (pointer: coarse)` blocks enlarge links, small buttons and colour dots on phones only.
- Keep text at 12 px (0.75rem) or larger, and form fields at 16 px so iPhones don't zoom in on them.
- Put hover-only effects inside `@media (hover: hover)`.

The photo viewer supports swiping left and right to move between photos and swiping down to close.
The home-screen icon and app name come from `public/site.webmanifest` and `public/apple-touch-icon.png`.

## Project structure

```
src/
  App.jsx                 page order and shared state (product dialog, enquiry pre-fill)
  components/
    layout/               TopBar, Navbar, Footer, floating WhatsApp / mobile action bar
    sections/             Hero, BrandStrip, Products, ColourRange, Inside, WhyUs, Solutions,
                          Work, Process, SpareParts, Reviews, Faq, Contact
    product/              ProductCard, ProductModal, ProductMedia
    ui/                   Logo, SwatchPicker, Lightbox, Reveal (scroll animation), SectionHeader, icons
  assets/images/          products/, work/, store/, parts/
  data/                   all editable content (see above)
  styles/global.css       design tokens (colours, fonts, spacing), buttons, colour swatches, base styles
public/                   favicon, home-screen icons, web manifest
legacy/                   the original HTML/CSS/JS site, kept for reference
```
