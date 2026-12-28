# Entwining

The directory introduces Agent Guard, Maskey, Rexume and Sessidx through short guides. Link to the product repositories for full setup instructions and version requirements.

Each guide in `src/guides/` is one Markdown file, and `src/demos.ts` holds its interactive example. A build turns both into the page and a Markdown copy for agents, such as `/rexume.md`, and lists the copies in `/llms.txt`. Quote real output or recordings in an example. If you have to make one up, as for Maskey, follow documented behavior and say on the page that it’s made up.

Use Node.js 22.23.4 or later and npm. Run `npm ci` and `npm run dev` to work locally. To check the static output in `dist/`, run `npm run build` followed by `npm run preview`.

The site expects the root of an origin. For a public build, pass the chosen HTTPS origin to Astro with `npm run build -- --site <origin>`. Only that build includes canonical URLs and links to the 1200 × 630 share images on GitHub. Each guide shares its product’s image.

Keep the [Entwining mark’s colors, proportions and spacing](https://github.com/Entwining/.github/blob/e6adef197b7adec1768cba6a707fcef67595b1d9/brand/README.md). DM Sans and JetBrains Mono ship with their [SIL Open Font License](public/font-license.txt).
