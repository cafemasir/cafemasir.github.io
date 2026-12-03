# Café Masir · GitHub Pages production build

The Persian website reads its public catalog from the same GitHub Pages origin.
It includes the original design, navigation, and public café information. The
source has no cloud database dependency, checkout, or contact submission form.
It ships with an empty catalog. CafePOS supplies all active products.

## Build and inspect locally

Extract the production development ZIP, open PowerShell in that folder, and use
Node.js 22 or later.

```powershell
npm ci
npm run build
npm run preview
```

The built site assumes the root URL `https://cafemasir.github.io/`. Local
preview displays the original site with an empty menu until a catalog is
provided. The folder `dist` includes `.nojekyll` and `catalog/menu.json`.

## First deployment after GitHub Support confirms use

These are future activation steps. Use only the final repository
`cafemasir/cafemasir.github.io`. Keep the preview repository independent.

1. Check that the final repository has no existing `production-pages` branch.
   Run these commands once from the extracted website source folder after
   building. A normal push safely fails if a conflicting branch already exists.

   ```powershell
   git -C dist init -b production-pages
   git -C dist add .
   git -C dist commit -m "Prepare Cafe Masir public menu"
   git -C dist push https://github.com/cafemasir/cafemasir.github.io.git production-pages
   ```

2. Sign in as the repository owner. In **Settings → Pages**, choose **Deploy
   from a branch**, then **production-pages** and **/(root)**. Save. Wait for
   the site to deploy and open the root URL from a phone. An empty menu is
   expected at this stage.
3. Follow the production CafePOS README to configure the repository-scoped
   GitHub token and explicitly turn on publishing. Confirm the populated
   menu on desktop and mobile before printing the QR.
4. For future design releases, check out the current `production-pages` branch
   in a separate build checkout. Overlay the rebuilt site files while preserving
   that branch's entire live `catalog/` directory. Commit and push normally.
   Never replace the live catalog with the source build's empty seed.

To roll back a design deployment, revert its design commit on the publishing
branch while preserving the current catalog. To stop public access, use the
repository's GitHub Pages settings. The CafePOS opt-in file controls catalog
updates independently.

## Public content catalog

The website reads its business text and images from the same revision of `catalog/menu.json` as its menu items. Schema 1 catalogs can optionally include `content.fields`, `content.images` and per-product `description`. Older catalogs use the bundled Café Masir defaults. The React app renders text without HTML and allows HTTPS map and social links. Image references are content hashes for same-origin WebP files.

Deploy the matching static build once. Subsequent content edits from CafePOS need no rebuild. Keep the existing live catalog and images when overlaying a new site build.

## CafePOS 1.1.2 categories

The schema 1 catalog optionally contains ordered category records and stable product category IDs. The site uses the new fields when present and still accepts earlier catalogs. Categories need at least one visible product to show publicly.

When approved for production, retain the deployed `catalog/menu.json` and every file in `catalog/photos/`. Add the built `catalog/categories-v1.txt` alongside them. CafePOS 1.1.2 checks that marker before it writes to a publishing branch. Keep synchronization disabled until the compatible Pages deployment has been verified.
