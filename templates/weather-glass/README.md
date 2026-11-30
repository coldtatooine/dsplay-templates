![DSPLAY - Digital Signage](https://developers.dsplay.tv/assets/images/dsplay-logo.png)

# DSPLAY - Weather (Glass)

A React [HTML-based template](https://developers.dsplay.tv/docs/html-templates) for the [DSPLAY - Digital Signage](https://dsplay.tv/) **Weather Forecast** media type: translucent glass panels over a color (by weather family and day/night) or a photo, with the current conditions, the details (humidity, wind, sun) and five forecast days. Light, dark and custom themes.

## Data

**Temperature unit and sun times:** not template variables. The media chooses the unit; the platform answers with `weather.display` (`unit` `C`/`F`, `current.temp/min/max` already converted, `current.sunrise/sunset` in the location's own clock, up to five forecast days). The template only writes them, with the unit letter (`23°C`, `73°F`). Without `weather.display` (an older answer) it falls back to the Celsius `weather.current` and `weather.forecast`.

## Formats

Landscape, portrait, square and wide (1920x480) screens, horizontal bars (1920x56, 1920x81, 1920x120, 1920x240) and vertical bars (200 px and wider with the full column; 56 to 130 px thin bars with the icon, the temperature and the five maxima). The validation sizes are listed in the repository's root `AGENTS.md`.

## Template variables

| Key | Type | Default | Description |
|---|---|---|---|
| `wind_unit` | `kmh` \| `ms` | `kmh` | Wind unit: km/h = m/s × 3.6 (integer); m/s with one decimal. Unidade do vento / Wind unit / Unidad del viento |
| `show_city`, `show_description`, `show_min_max`, `show_details` | boolean | `true` | What the `now` panel shows. Mostrar cidade, descrição, mínima e máxima, umidade/vento/sol |
| `theme` | `light` \| `dark` \| `custom` | `dark` | Color preset. Tema / Theme / Tema |
| `color_primary`, `color_text`, `background_color` | color | by theme | Only used with theme `custom` |
| `weather_background` | `auto` \| `solid` | `auto` | `auto`: the color follows the weather family and day/night; `solid`: `background_color` |
| `background_image`, `background_image_portrait` | image | empty | Optional photo behind the glass (the portrait one is used in portrait and square) |
| `background_overlay_opacity` | integer 0-100 | `45` | Darkening over the photo |
| `glass_effect` | `auto` \| `off` | `auto` | `off` draws plain panels (lighter for slow players) |
| `logo`, `logo_url`, `show_logo`, `color_logo_background` | image / text / bool / color | none | Company logo, optional: upload, else a public `http(s)` link. With neither (or `show_logo` off, or a logo that fails to load) there is no tile and the layout uses the room. Legacy `sponsor_logo` is read |
| `animation_enabled` | boolean | `true` | Entrance and idle motion, the moving weather icons included |
| `debug` | boolean | `false` | Advanced |

Remember to also register these as Template Vars (same name and type) when configuring this template in the DSPLAY CMS.

## Local development

`npm install && npm start` (port 5186). `public/dsplay-data.js` is the mock; the scenarios are URL parameters, listed at its top: `?code=500&night=1&days=3&unit=F&theme=custom&primary=%230F766E&bg=%230B2B2A&nologo=1&photo=1`. It uses example texts and public images.

## Packing

`npm run zip` builds and zips the output to `template.zip`.
