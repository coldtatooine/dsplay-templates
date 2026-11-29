# AGENTS.md (weather-flat)

Weather (flat) for old Android WebViews (Chrome 45): flat colors, no `box-shadow`, `text-shadow`, `filter` or `backdrop-filter`; `src/sanity.test.js` checks the authored sass and the final CSS.

## Rules of this template

- **Data contract.** The platform answers with `weather.display`: `unit` (`C`/`F`), `current.temp/min/max` already converted, `current.sunrise/sunset` in the location's clock and up to five forecast days. The template only writes them with the unit letter; it never converts and has no `unit` variable. Without `weather.display` it falls back to the Celsius `weather.current` / `weather.forecast`. Reader: `readDisplay` (see the util tests).
- **The logo is optional.** No bundled logo: the tile exists only when the operator gives an upload or a public link (and `show_logo` is on); without it the layout uses the room.
- **No loader screen.** `Loader` runs in `reveal` mode; the entrance starts from `dsplay-ready` and the template is never static: the weather icons move (`src/util/icon-motion.js`: SMIL inside the SVG, off with `animation_enabled=false` or reduced motion) on top of the CSS idle motion. Style: [`docs/entrance-style.md`](../../docs/entrance-style.md).
- **Old Android WebView (Chrome 45 / Android 4.4):** keep the `browserslist`; the legacy build is down-levelled to ES5 by the plugin in `vite.config.js`. Tailwind is not used here.
- The validation sizes (every template, every time) are in the repository's root [`AGENTS.md`](../../AGENTS.md#validation-sizes-every-template-every-time), the 1920x81 and 1920x56 bars included.
- Test data: `public/dsplay-data.js` (keys listed at its top) uses example texts and public images, never a local path. `?nologo=1` tests no logo.

## Formats

| Format | Window |
|---|---|
| `landscape`, `portrait`, `square`, `wide` | full screens |
| `bar-h` | horizontal bars (1920x56, 1920x81, 1920x120, 1920x240): scales by height, never wider than 192 rem |
| `bar-v` / `bar-vt` | vertical bars: 130 px wide and more / thinner (56, 81, 120 px) |

## Where things are

- `src/util/stage.js`: the format of the window (`landscape`, `portrait`, `square`, `wide`, `bar-h`, `bar-v`, `bar-vt`) and the rem scale.
- `src/util/layout.js`: layout rectangles (rem). `src/util/weather.js`: codes, day/night, `readDisplay`, wind, outdated data. `src/util/palette.js`: the flat palette and the icon recolor.
- `src/components/`: `now-card`, `pill`, `stat-card`, `full-screen`, `wide-screen`, `bar-h`, `bar-v`, `bar-vt` (thin vertical), `logo-tile`.
- Legacy keys are read by a computed key on purpose (see `src/hooks/use-settings.js`): they stay out of the manifest.

## Notes

The forecast is always five days (no variable); fewer days keep the size and are centered; zero days remove the group. The weather icons move through SMIL inside the SVG and the screen fades and rises in from `dsplay-ready` (`src/entrance.css`).

## Commands

`npm start` (port 5187), `npm run linter`, `npm test`, `npm run zip` (build + `template.zip`). From the repository root: `npm run check-versions && npm run test:repo`.
