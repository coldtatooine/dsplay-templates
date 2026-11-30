![DSPLAY - Digital Signage](https://developers.dsplay.tv/assets/images/dsplay-logo.png)

# DSPLAY - Weather Forecast

A React [HTML-based template](https://developers.dsplay.tv/docs/html-templates) for the [DSPLAY - Digital Signage](https://dsplay.tv/) **Weather Forecast** media type, and the system template of it (id 1074 in production). The current conditions on a gradient that follows the weather, the details (humidity, wind and the sun) and up to five forecast days.

## Data

**Temperature unit and sun times:** not template variables. The media chooses the unit; the platform answers with `weather.display` (`unit` `C`/`F`, `current.temp/min/max` already converted, `current.sunrise/sunset` in the location's own clock, up to five forecast days). The template only writes them, with the unit letter (`23°C`, `73°F`). Without `weather.display` (an older answer) it falls back to the Celsius `weather.current` and `weather.forecast` (three days) and hides what is missing. Day and night for the background come from the UTC `current.sunrise`/`sunset`.

## Template variables

None. Humidity, wind (km/h) and the sun are always shown when the answer has them.

## Formats

Landscape, portrait, square and wide (1920x480) screens; horizontal bars (1920x56, 1920x81, 1920x120, 1920x240: the details line only where the bar is wide enough); vertical bars (200 px and wider with the full column; 56 to 130 px thin bars with the icon, the temperature and the five maxima). The validation sizes are listed in the repository's root `AGENTS.md`.

## Local development

`npm install && npm start`. `public/dsplay-data.js` is the mock; the scenarios are URL parameters listed at its top: `?code=500&night=1&unit=F&days=3&locale=en_US&old=1`.

## Packing

`npm run zip` builds and zips the output to `template.zip`.
