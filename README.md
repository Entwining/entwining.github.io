# Entwining

The directory introduces Agent Guard, Maskey, Rexume and Sessidx through short guides. Link to the product repositories for full setup instructions and version requirements.

Each guide in `src/guides/` is one Markdown file, and `src/demos.ts` holds its interactive example. A build turns both into the page and a Markdown copy for agents, such as `/rexume.md`, and lists the copies in `/llms.txt`. Quote real output or recordings in an example. If you have to make one up, as for Maskey, follow documented behavior and say on the page that it’s made up.

To work on the site locally, use Node.js 22.23.4 or later. Install dependencies with `npm ci`, then run `npm run refresh` to download repository names, descriptions and star counts from GitHub. The homepage uses this local copy in `src/repositories.json` to list and rank tools. You can work offline until you want to refresh the list again.

Start the development server with `npm run dev`. To check the site before publishing, run `npm test`, `npm run build` and `npm run preview`.

A repository with a matching `src/guides/<repo>.md` appears under Projects. Other public repositories appear under Add-ons. The directory skips forks, archived repositories, the organization profile and this site. Each group shows its four most starred tools first. Write the first sentence of each GitHub description to stand alone. Search covers the full descriptions of all tools.

Select GitHub Actions under Settings → Pages. The workflow refreshes the directory daily at 02:17 UTC, on pushes to main and on manual runs from main. It publishes only when the built files change.

The site expects the root of an origin. For a public build, pass the chosen HTTPS origin to Astro with `npm run build -- --site <origin>`. Only that build includes canonical URLs and links to the 1200 × 630 share images on GitHub. Each guide shares its product’s image.

Keep the [Entwining mark’s colors, proportions and spacing](https://github.com/Entwining/.github/blob/e6adef197b7adec1768cba6a707fcef67595b1d9/brand/README.md). DM Sans and JetBrains Mono ship with their [SIL Open Font License](public/font-license.txt).
