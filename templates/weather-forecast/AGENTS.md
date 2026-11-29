# AGENTS.md (weather-forecast)

The system template of the Weather Forecast media (id 1074 in production, used by thousands of medias): a gradient by weather family, the details and five days. A change here reaches every media that uses it and the players that already cached it, so it keeps the shape of the answer the players read.

## Rules of this template

- **Data contract.** `weather.display` (`unit`, converted `current.temp/min/max`, local `current.sunrise/sunset`, up to five `forecast` days) is laid over the plain Celsius `current`/`forecast` by `readDisplay` (`src/util/weather.js`). No `unit` variable, no conversion in the template; a missing `display` is Celsius and three days.
- **Day and night** use the UTC `current.sunrise`/`sunset` of the answer against the UTC clock (`isDayUtc`), not the local sun times that `display` carries for the Sun card.
- **No loader screen.** `Loader` runs in `reveal` mode; the entrance (`src/entrance.css`) starts from `dsplay-ready`; the weather icons move on their own (`src/util/icon-motion.js`, SMIL inside the SVG). See [`docs/entrance-style.md`](../../docs/entrance-style.md).
- **Old Android WebView (Chrome 45 / Android 4.4):** keep the `browserslist`; no `gap`, grid, CSS variables or `clamp()`; flex with margins, prefixed animations.
- The validation sizes (1920x81 and 1920x56 included) are in the repository's root [`AGENTS.md`](../../AGENTS.md#validation-sizes-every-template-every-time).

## Where things are

- `src/util/stage.js`: the format of the window (`landscape`, `portrait`, `square`, `wide`, `bar-h`, `bar-v`, `bar-vt`) and the rem scale (1 rem = 10 px on the design screen).
- `src/util/weather.js`: codes, gradients, icons, day/night, weekday names, `readWeather`.
- `src/components/`: `now` (gradient block), `details` (humidity, wind, sun), `days`, `bar-h`, `bar-v`, `bar-vt`, `unavailable`, `weather-icon`.

## Commands

`npm start`, `npm run linter`, `npm test`, `npm run zip`. From the repository root: `npm run check-versions && npm run test:repo`.
