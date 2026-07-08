# Marcus Hale — Opportunistic Investor Website

A bold, editorial personal website for a young, opportunistic investor in
**commercial real estate** and **small business acquisitions** — a
Sam Zell / early-Trump style contrarian dealmaker who buys distressed assets,
value-add projects, and owner-operator businesses.

> The name **Marcus Hale** and **Hale Capital Partners** are placeholders.
> Swap in your own name, firm, numbers, deals, and contact details.

## Design

- **Dark, luxe aesthetic** — deep charcoal palette with gold accents to signal
  capital, gravitas, and exclusivity.
- **Editorial typography** — Playfair Display (serif) for headlines, Inter for body.
- **Motion** — animated count-up statistics, scroll-reveal sections, sticky
  glass navbar, and hover micro-interactions.
- **Fully responsive** — mobile drawer navigation and adaptive grids.
- **No frameworks** — hand-written HTML, CSS, and vanilla JavaScript.

## Sections

1. **Hero** — positioning statement + headline metrics (transaction volume,
   doors owned, businesses acquired, average IRR).
2. **The Thesis** — the contrarian, opportunistic investment philosophy.
3. **What I Buy** — three verticals: opportunistic CRE, small business
   acquisitions, and special situations.
4. **Track Record** — a career timeline from first duplex to platform founder.
5. **Selected Deals** — a scoreboard of representative closed transactions.
6. **Operating Principles** — how the investor thinks about risk.
7. **Contact** — a "Bring Me a Deal" inquiry form.

## Files

```
index.html     # Main site (links styles.css + script.js)
styles.css     # All styling and responsive rules
script.js      # Nav, scroll reveal, count-up stats, form handling
preview.html   # Self-contained single-file build (CSS + JS inlined)
README.md      # This file
```

## Customize

1. **Identity** — replace `Marcus Hale` / `Hale Capital Partners` throughout
   `index.html`.
2. **Numbers & deals** — edit the hero stats (`data-count` drives the count-up
   animation), the timeline, and the deal cards.
3. **Contact** — update email, phone, location, and social links.
4. **Palette** — adjust the CSS variables in `:root` (e.g. `--gold`, `--bg`).
5. **Regenerate the preview** — after editing, rebuild the single-file version:

   ```bash
   python3 - <<'PY'
   html = open('index.html').read()
   css = open('styles.css').read()
   js = open('script.js').read()
   html = html.replace('    <link rel="stylesheet" href="styles.css">\n',
                       '    <style>\n' + css + '\n    </style>\n')
   html = html.replace('    <script src="script.js"></script>',
                       '    <script>\n' + js + '\n    </script>')
   open('preview.html','w').write(html)
   PY
   ```

## Run

Open `index.html` (or `preview.html`) directly in a browser, or serve locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

Static site — deploy anywhere: GitHub Pages, Netlify, Vercel, or any web host.

---

**Disclaimer:** Placeholder financials and deals are illustrative only. Nothing
on the site constitutes an offer to sell or a solicitation to buy any security.
