# AGENTS.md (weather-glass)

Weather (glass): translucent panels over a color or photo background, light and dark themes, five forecast days.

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
| `bar-h` | horizontal bars (1920x56, 1920x81, 1920x120, 1920x240): scales by height, never wider than 192 rem; the city gives way first |
| `bar-v` / `bar-vt` | vertical bars: 130 px wide and more / thinner (56, 81, 120 px) |

## Where things are

- `src/util/stage.js`: the format of the window (`landscape`, `portrait`, `square`, `wide`, `bar-h`, `bar-v`, `bar-vt`) and the rem scale. `src/util/weather.js`: codes, day/night, `readDisplay`, `parseMedia`, wind.
- `src/util/backgrounds.js`: the background by weather family, theme and optional photo. `src/util/theme.js`: tokens and the glass film.
- `src/components/`: `now`, `days`, `stats`, `panel`, `background`, `screen-*`, `bar-h`, `bar-v`, `bar-vt` (thin vertical), `company-tile` (logo), `icon`.

## Notes

The photo background (`background_image`) is optional; `glass_effect=off` draws plain panels (a cheaper path for slow players).

## Commands

`npm start` (port 5186), `npm run linter`, `npm test`, `npm run zip` (build + `template.zip`). From the repository root: `npm run check-versions && npm run test:repo`.
