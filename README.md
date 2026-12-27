# Entwining

The site introduces Rexume and Sessidx through two tasks you can try. Keep installation instructions and version-specific behavior in the product repositories.

Use Node.js 22.23.4 or later and npm. Run `npm ci` and `npm run dev` to work locally. To check the static output in `dist/`, run `npm run build` followed by `npm run preview`.

The site expects the root of an origin. For a public build, pass the chosen HTTPS origin to Astro with `npm run build -- --site <origin>`. Only that build includes canonical URLs and absolute links to the 1200 × 630 share images in `public/`. Each guide shares its product’s image.

Keep the [Entwining mark’s colors, proportions and spacing](https://github.com/Entwining/.github/blob/e6adef197b7adec1768cba6a707fcef67595b1d9/brand/README.md). Newsreader ships with its [SIL Open Font License](public/newsreader-license.txt).
