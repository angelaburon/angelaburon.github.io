# Ángela Burón · Portfolio

Static site (HTML + CSS + a little JS). No build step, no dependencies.

## Publish it on GitHub Pages

1. On GitHub, create a **public** repository called exactly `angelaburon.github.io`.
2. Upload everything in this folder (keep the folder structure, including the hidden `.nojekyll` file).
   From the web: *Add file → Upload files*, drag all the contents in, and *Commit changes*.
3. Go to *Settings → Pages* and under *Build and deployment* pick **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. In 1–2 minutes the site will be live at **https://angelaburon.github.io**.

> If you use a different repository name, the site will live at `angelaburon.github.io/<name>/`.
> Everything works except the 404 page, which assumes the site lives at the root.

## Things to finish

Every button is already in place, so these links don't work yet:

- **CV**: save it as `assets/cv/angela-buron-cv.pdf` and every "Download CV" button will work.
- **SOOOL (work/soool.html)**: the "Get it on Google Play" and "Download on the App Store" buttons point to `#`.
- **Images**: the images in `assets/img/` were cropped from the mockups. If you have the originals, replace them
  with the same file name (WebP, about 1400 px wide at most).

## Accessibility (what's built in)

- "Skip to content" link, landmarks (`header`, `nav`, `main`, `footer`) and ordered headings on every page.
- A rounded keyboard focus ring that follows each element's shape, 44 px minimum touch targets, AA contrast (checked with axe-core on every page).
- Mobile menu with `aria-expanded` that closes with Escape. Filters with `aria-pressed` that announce how many projects are shown.
- Spam-proof email: the real address is in no HTML file and not in the page after it loads. main.js builds it from encoded character codes only when someone presses "Copy email" or copies the text by hand, and announces the result to screen readers.
- Alt text on every image, `prefers-reduced-motion` respected, self-hosted Nunito font, preloaded with `font-display: block` so no other font flashes first. Arrows are SVG icons because Nunito doesn't include them.
