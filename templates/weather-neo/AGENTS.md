# AGENTS.md (weather-neo)

Weather (neomorphism): one surface whose tint follows the weather, an elevated `now` card, notched wells and one elevated forecast card (five days where the format holds them).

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
| `land`, `port`, `sq` | landscape, portrait, square |
| `wide` | 1920x480 and similar |
| `a` / `b` | horizontal bars: under 70 px tall / taller (1920x56 and 1920x52 / 1920x81, 1920x120, 1920x240) |
| `v` / `vt` | vertical bars: 130 px wide and more / thinner (56, 81, 120 px): icon, temperature and the five maxima |

## Where things are

- `src/util/stage.js`: the format of the window (`land`, `port`, `sq`, `wide`, `a`, `b`, `v`, `vt`) and the rem scale.
- `src/util/units.js`: temperatures (`tempText`, `tempShort`, `unitOf`), `readDisplay`, wind.
- `src/util/weather.js`, `condition.js`: codes, day/night, icon recolor. `src/util/theme.js`: the neomorphic tokens and shadows.
- `src/components/`: `now`, `forecast`, `details`, `bar` (horizontal), `vbar` (200 px vertical), `vthin` (56 to 130 px vertical), `company` (logo), `unavailable`.
- `scripts/check-layout.mjs`, `check-icons.mjs`: headless measurements (the dev server must be running).

## Notes

The horizontal bar scales by its height (12 rem) but never wider than 192 rem, so a 1920x240 bar is centered at the 1920x120 size.

## Commands

`npm start` (port 5185), `npm run linter`, `npm test`, `npm run zip` (build + `template.zip`). From the repository root: `npm run check-versions && npm run test:repo`.
