![DSPLAY - Digital Signage](https://developers.dsplay.tv/assets/images/dsplay-logo.png)

# DSPLAY - Starter Clock

A [React](https://reactjs.org/) [HTML-based template](https://developers.dsplay.tv/docs/html-templates) for the [DSPLAY - Digital Signage](https://dsplay.tv/) platform: a large digital clock with the weekday, the date and a minute-progress bar. It backs the shared starter System media that a new account's first screen plays.

> Built with [Vite](https://vitejs.dev/), requires Node.js 22.22.2+, 24.15.0+, or 26+ (see the repository's `.nvmrc`).

## Supported screen formats

One media serves both orientations. The layout is designed vertical-first (1080×1920) and re-flows to horizontal (1920×1080) through `@media (orientation: landscape)`, following the device rotation or the terminal's forced rotation. All sizes scale with the screen's short side (`vmin`).

| Portrait, 24h, `pt_BR` | Landscape, 24h, `pt_BR` | Portrait, 12h, `en_US` | Landscape, 12h, `en_US` |
|---|---|---|---|
| ![Portrait 24h](docs/screenshots/portrait-24h-pt_BR.png) | ![Landscape 24h](docs/screenshots/landscape-24h-pt_BR.png) | ![Portrait 12h](docs/screenshots/portrait-12h-en_US.png) | ![Landscape 12h](docs/screenshots/landscape-12h-en_US.png) |

## Template variables

| Key           | Type   | Default | Description                                                                               |
|---------------|--------|---------|-------------------------------------------------------------------------------------------|
| `city`        | string |         | Label shown top-left. Empty hides it.                                                     |
| `hour_format` | string | `24h`   | `24h` (`14:35`) or `12h` (`2:35 PM`).                                                     |
| `locale`      | string |         | Weekday/date language (`pt-BR`, `en-US`, …). Empty uses the player's locale.              |
| `timezone`    | string |         | IANA zone (`America/Sao_Paulo`). Empty, or an unknown zone, shows the device's local time. |

> Remember to also register these as Template Vars (same name and type) when configuring this template in the DSPLAY CMS. The template editor suggests them from `template-variables.json`. `hour_format` can be a `selection` with options `24h`/`12h`; none required.

## Local development

This template lives in the [dsplay-templates monorepo](https://github.com/dsplay/dsplay-templates/blob/main/README.md): install and run it from the **repository root**.

```sh
npm install                                        # once
npm start -- --filter=dsplay-template-starter-clock
```

`public/dsplay-data.js` defines `dsplay_config`/`dsplay_media`/`dsplay_template` mock globals used only when the template isn't running inside the actual DSPLAY app. Resize the browser window between portrait and landscape to check both layouts.

## For developers

- Entrance animation: `src/components/clock/style.sass` (bottom block). It follows the monorepo's [`docs/entrance-style.md`](../../docs/entrance-style.md): `Loader` runs in reveal mode (`src/components/app/index.jsx` lists the Inter weights), and the animation starts from `.dsplay-ready` using opacity and transform only.
- Time and date formatting: `src/util/wall-clock.js` (unit-tested).
- Colors and sizes: `src/components/clock/style.sass`.

## Test assets

To use test assets (images, videos, etc) during development, put them in the `public/test-assets` folder and reference them in `dsplay-data.js` using their relative path. `public/test-assets` is automatically excluded from the release build.

## Maintaining dependencies

Dependencies are pinned to exact versions and installed from the repository root, which owns the lockfile, `.npmrc` and Dependabot config. See [AGENTS.md](AGENTS.md).

## More

To see more about DSPLAY HTML Templates, visit: https://developers.dsplay.tv/docs/html-templates
