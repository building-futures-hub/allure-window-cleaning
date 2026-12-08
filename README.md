# Allure Window Cleaning website

One-page site for Allure Window Cleaning, LLC (San Tan Valley, AZ), built by Building Futures AI.

- `public/` is the whole site: `index.html`, `privacy.html`, `terms.html`, `404.html` and `img/`.
- Deploys as a static-assets Cloudflare Worker (`wrangler.jsonc`). Pushing to `main` deploys once the repo is connected in Cloudflare Workers Builds.
- The solar calculator is embedded from `buildingfutures-tools.bfmarketing2010.workers.dev/solar/allure`.

## Before launch
- Remove the yellow draft banner and every `class="tbd"` highlight in `public/`.
- Remove `<meta name="robots" content="noindex">` from the three pages.
- Connect the quote form to the CRM (it only shows a preview message now).
- Swap in full-size photos and the original logo file.
- Set the launch date on the Privacy Policy and Terms.
