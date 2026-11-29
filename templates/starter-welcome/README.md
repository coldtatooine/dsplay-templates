![DSPLAY - Digital Signage](https://developers.dsplay.tv/assets/images/dsplay-logo.png)

# DSPLAY - Starter Welcome

A [React](https://reactjs.org/) [HTML-based template](https://developers.dsplay.tv/docs/html-templates) for the [DSPLAY - Digital Signage](https://dsplay.tv/) platform: a full-screen welcome slide with a logo slot, a kicker, a large title and a subtitle. It backs the shared starter System media that a new account's first screen plays.

> Built with [Vite](https://vitejs.dev/), requires Node.js 22.22.2+, 24.15.0+, or 26+ (see the repository's `.nvmrc`).

## Supported screen formats

One media serves both orientations. The layout is designed vertical-first (1080×1920) and re-flows to horizontal (1920×1080) through `@media (orientation: landscape)`, following the device rotation or the terminal's forced rotation. All sizes scale with the screen's short side (`vmin`), so 720p, 4K and odd signage panels keep the same proportions.

## Template variables

| Key        | Type   | Default                       | Description                                                                                      |
|------------|--------|-------------------------------|--------------------------------------------------------------------------------------------------|
| `logo`     | image  |                               | Logo shown top-left. Empty shows a dashed "YOUR LOGO" slot.                                       |
| `kicker`   | string | `Welcome`                     | Small line above the title. Empty falls back to the default.                                     |
| `title`    | string | `Your company here`           | Large title. Longer than 28 characters steps down a size.                                         |
| `subtitle` | string | `Upload your media in DSPlay` | Line below the title. Empty falls back to the default.                                           |
| `locale`   | string |                               | Language of the logo placeholder (`pt-BR`, `en-US`, …). Empty uses the player's locale.         |

> Remember to also register these as Template Vars (same name and type) when configuring this template in the DSPLAY CMS. The template editor suggests them from `template-variables.json`; set `logo` to type `image`, and none required.

## Local development

This template lives in the [dsplay-templates monorepo](https://github.com/dsplay/dsplay-templates/blob/main/README.md): install and run it from the **repository root**.

```sh
npm install                                          # once
npm start -- --filter=dsplay-template-starter-welcome
```

`public/dsplay-data.js` defines `dsplay_config`/`dsplay_media`/`dsplay_template` mock globals used only when the template isn't running inside the actual DSPLAY app. Resize the browser window between portrait and landscape to check both layouts.

## Packing (release build)

```sh
npm run zip -- --filter=./templates/starter-welcome
```

This builds the template with Vite, which also generates `template-variables.json` + `template-example-data.json` (via [@dsplay/template-manifest](https://www.npmjs.com/package/@dsplay/template-manifest)'s Vite plugin), then writes `template.zip`, ready to upload in the DSPLAY CMS Templates editor as a **System** template.

## For developers

- Entrance animation: `src/components/slide/style.sass` (bottom block). It follows the monorepo's [`docs/entrance-style.md`](../../docs/entrance-style.md): `Loader` runs in reveal mode (`src/components/app/index.jsx` lists the Inter weights and the logo), and the animation starts from `.dsplay-ready` using opacity and transform only.
- The logo, the "YOUR LOGO" slot and its translations: `src/components/logo/`, `src/i18n.js`.
- Colors and sizes: `src/components/slide/style.sass`.

## Test assets

To use test assets (images, videos, etc) during development, put them in the `public/test-assets` folder and reference them in `dsplay-data.js` using their relative path. `public/test-assets` is automatically excluded from the release build.

## Maintaining dependencies

Dependencies are pinned to exact versions and installed from the repository root, which owns the lockfile, `.npmrc` and Dependabot config. See [AGENTS.md](AGENTS.md).

## More

To see more about DSPLAY HTML Templates, visit: https://developers.dsplay.tv/docs/html-templates
