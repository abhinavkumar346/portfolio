# Abhinav Kumar — portfolio

Static site (HTML, CSS, vanilla JS). No build step and no dependencies: open `index.html`, or deploy the folder to any static host (GitHub Pages, Netlify, Vercel).

## Where to edit
- `js/data.js` — every piece of content: education, skills, certifications, projects, artwork, lessons.
- `css/styles.css` — design tokens at the top (`:root`).
- `js/app.js` — components: `Modal`, `createWheel` (expandable square cards, used for skills, projects and certifications), education cards (with the school marks tables), gallery.

## Missing assets (placeholders are marked TODO in `js/data.js`)
| Asset | Status |
|---|---|
| Official KIIT logo | Low-resolution crop from your LinkedIn screenshot at `assets/logos/kiit-logo.png`. Replace with the official file. |
| Official Radiant International School logo | Same: `assets/logos/radiant-logo.png`. |
| Project thumbnails | None supplied. Cards use the lead technology logo. |
| Customer Purchase Predictor | The repo has no README or description. Add one, then update its entry in `data.js`. |

## Notes
- Certificate images are renders of your four Coursera PDFs (originals are linked from each viewer). Verification links come from `Certificates/links.txt`.
- Sketch order follows the order you attached them. To swap which sketch has which time, edit the `art` array in `data.js`.
- `web-sh.happybirthday` and `2025` repositories have no description or README, so they are not shown as projects.
- Not included: PyTorch (no evidence in your repos), the `sys` module, and MobileNetV2 / U-Net / Image Segmentation as skills.
