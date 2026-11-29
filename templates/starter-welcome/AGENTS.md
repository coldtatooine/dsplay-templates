# AGENTS.md

Guidance for AI agents (and humans) working in this repository.

## What this project is

The DSPLAY **Starter – Welcome** template — a [React](https://reactjs.org/) app built with [Vite](https://vitejs.dev/): a full-screen welcome slide (logo slot, kicker, title, subtitle). It is the onboarding **System template**: the shared System media of every new account's starter playlist use it (prod media 628712, "Boas-vindas – Sua empresa aqui" in pt, and 628713, "Welcome – Your company here" in en), listed in `starterMediaIds` in `dsplay-web-apps` (`apps/api/src/services/starter-content.ts`). Prod System media can't be edited, so a copy change (kicker, title, subtitle) needs new media, not a change here. Its layout is vertical-first and responsive (one media serves both orientations). Replacing the live zip of the welcome template is a manual step in the CMS (DSP-1617), never part of a code change here. Requires Node.js 22.22.2+, 24.15.0+, or 26+ (see the repository's `.nvmrc`). See README.md for the template's variables.

## Directory structure

```
index.html                 <-- Vite entry point
vite.config.js             <-- includes @dsplay/template-manifest's Vite plugin (see below)
public/
  dsplay-data.js            <-- mock DSPLAY data (also the CMS preview/thumbnail example data)
  test-assets/              <-- dev-only assets, excluded from the release build
src/
  index.jsx                 <-- React entry point
  fonts.js                  <-- self-hosted Inter 400-700 (@fontsource/inter)
  i18n.js                   <-- react-i18next resources (the "YOUR LOGO" placeholder)
  style.sass                <-- page background and font
  hooks/use-language.js     <-- language from the `locale` variable, else dsplay_config.locale
  util/asset-value.js       <-- the image URL, or '' for an unset variable (unit-tested)
  components/
    app/                    <-- Loader in reveal mode (lists the Inter weights and the logo), i18n language
    slide/                  <-- the layout (rings, copy); owns the landscape re-flow and the entrance
    logo/                   <-- uploaded logo, or the dashed "YOUR LOGO" slot
docs/screenshots/           <-- README screenshots (1080x1920 and 1920x1080, pt_BR and en_US, no logo)
scripts/
  pack.mjs                  <-- zips the Vite build output into template.zip
```

## File and folder naming

- **kebab-case everywhere** in `src/` (and anywhere else in this repo we author ourselves) — folders, JS/JSX files, Sass files, test files. Doesn't apply to files whose name is a fixed convention from tooling (`package.json`, `vite.config.js`, etc.) or to vendored/third-party assets we don't control the naming of.
- **Author styles as `.sass` (indented syntax), never `.css`** — this applies to our own hand-authored stylesheets specifically; it does not apply to vendored or tool-generated CSS we don't hand-edit (a self-hosted Google Fonts `@font-face` file, a Flaticon/IcoMoon icon-font export, a vendored library like Bootstrap) — those stay `.css` since they'd be regenerated/replaced wholesale, not edited by hand. `.sass`'s indented syntax has no braces or semicolons — converting a `.css` file means rewriting it to the indented syntax, not just renaming it.
- **Every component gets its own folder with an `index.jsx`.** For a simple component, `index.jsx` *is* the component. For one that grows into several files, `index.jsx` becomes a barrel re-exporting the folder's public API.
- **Always import a component by its folder, never by reaching into `index`** — `import Main from '../main'`, never `.../main/index`.
- Non-component helpers (e.g. `src/hooks/use-language.js`) live outside `components/` and don't need the folder+`index.jsx` treatment — plain kebab-case files are fine.
- Enforced automatically by ESLint's `unicorn/filename-case` rule for the naming half of this; the folder+`index.jsx`+import-by-folder structure is not machine-checked, just convention.

## Package identity

`package.json`'s `"name"` must identify this template, not the template it was scaffolded from (`dsplay-template-react-boilerplate`). This template's is `dsplay-template-starter-welcome`.

## Runtime model

- `public/dsplay-data.js` defines `dsplay_config`/`dsplay_media`/`dsplay_template` mock globals used in **development**. `scripts/pack.mjs` blanks its content in the production build — the DSPLAY Android app injects the real `window.DSPLAY.getData()` before any script runs. It still reaches the CMS preview and the auto-generated template thumbnail indirectly: `@dsplay/template-manifest` captures it into `template-example-data.json`. `os` is deliberately `'web-preview'`.
- **Always read template data through `@dsplay/react-template-utils`'s hooks** (`useTemplateVal`/`useConfig()`/…), called inside the function component that uses the value — never `@dsplay/template-utils`'s vanilla `tval`/`config` directly, and never at module scope.
- **New `dsplay_template` variable keys use `snake_case`** — the DSPLAY CMS auto-generates each variable's label from its key name.
- **Layout is vertical-first and responsive.** Styles are written for a 1080×1920 portrait screen, and one `@media (orientation: landscape)` block re-flows the same markup to 1920×1080. The player's viewport follows the device rotation or the terminal's forced rotation, so one media serves both orientations — never fork the markup per orientation. Every size is in `vmin` (both design artboards have a 1080px short side, so 1vmin = 10.8px of the spec). No `clamp()`/`min()`/`max()`: Android 6 WebViews don't support them.
- **Entrance:** follows `docs/entrance-style.md` of the monorepo. `Loader` is `reveal` (no loader screen, no `Intro`), lists every Inter weight drawn (400-700) and preloads the `logo` image. The logo fades in, then the kicker, title and subtitle rise 2.5vmin one after the other (80 ms apart, about 640 ms in total) from `.dsplay-ready`, with opacity and transform only, `-webkit-` prefixes and a `prefers-reduced-motion` block. The rings and the dot are static. No CSS variables, flex `gap`, grid or `clamp()` (Android 4.4).
- Behavior to keep: `util/asset-value.js` treats the player's stand-in for an unset image variable (`<var>/null`, or a URL ending in `/`) as empty, so the dashed "YOUR LOGO" slot shows instead of a broken image. A title longer than 28 characters steps down a size (`.title-long`) so it fits a portrait screen. An empty `kicker` or `subtitle` falls back to its default, because `useTemplateVal` (`template-utils` `val`) treats any falsy value as unset; hiding a line on empty would change the prod slide.
- Fonts are self-hosted via `@fontsource/inter` (latin + latin-ext), so the template renders offline. `internetRequired` is off for these media.
- Layout spec: the DSPlay Onboarding Prototypes canvas (artboards `*-V` = vertical, 1080x1920; the others 1920x1080).

## Internationalization (i18n)

- The only static UI text is the logo placeholder (`YOUR LOGO`), translated through `react-i18next`'s `t()`. Keys are the English text (`keySeparator: false`); the `en` resource maps every key to itself; `en`, `pt`, `es`, `it`, `de`, `nl` are all required. `src/components/app/index.test.jsx` asserts this.
- The language comes from the `locale` template variable first (the starter media set it by country, which can differ from the device), then `dsplay_config.locale`. Both `pt-BR` and `pt_BR` forms work.
- `i18next` and `react-i18next` are pinned to the versions `templates/document` uses.

## Browser/WebView compatibility (Android SDK 23 minimum)

DSPLAY's Android app supports devices back to Android 6.0 (API 23). On locked-down signage hardware that never receives WebView updates via Play Store, the actual JS engine can be stuck around the Chrome ~40-51 era that shipped with that OS generation — not a modern evergreen browser. `@vitejs/plugin-legacy` exists specifically to cover this: it builds a modern ES-module bundle plus a transpiled+polyfilled "legacy" nomodule bundle for anything the `browserslist` target in `package.json` doesn't natively support.

Two things must never regress, or the legacy bundle silently stops protecting old devices while still *looking* correctly configured:

- **`package.json`'s `browserslist` must keep `Chrome >= 45` and `Android >= 4.4`** (alongside the generic `>0.2%`/`not dead`/etc. entries) — dropping these two narrows the resolved target list to whatever's "current" (verify with `npx browserslist`), which silently stops emitting transpiled code for anything old, even though `@vitejs/plugin-legacy` stays nominally wired up.
- **`vite.config.js`'s `build.minify` must stay `'terser'`, not the default `oxc`** — `oxc`'s minifier has a known bug where it reintroduces `?.`/`??` into the legacy chunk after Babel already expanded them away, silently breaking the one guarantee the legacy build exists to provide.

After touching either of these, verify by actually running `npm run build` and grepping the emitted `build/assets/index-legacy-*.js` for untranspiled arrow functions (`=>`) or real `?.`/`??` usage — a config that looks right can still emit a broken legacy bundle if a dependency version bump reintroduces one of these, so don't assume correctness from the config file alone.

## Template variable manifest

`vite.config.js` registers `@dsplay/template-manifest`'s Vite plugin, which on every build statically scans `src/` for `tval`/`useTemplateVal`-style reads and captures `public/dsplay-data.js` as example data, writing `template-variables.json` + `template-example-data.json` into the build output — and therefore into `template.zip` (`npm run zip` runs `scripts/pack.mjs`, which zips the whole build output). The DSPLAY CMS reads these two files to auto-detect a template's variables and seed default preview values, instead of requiring manual registration. See [@dsplay/template-manifest](https://www.npmjs.com/package/@dsplay/template-manifest) for exactly what it detects.

## Commands

Run from the repository root, with `--filter=dsplay-template-starter-welcome` (or `cd templates/starter-welcome` for the plain scripts):

- `npm start -- --filter=dsplay-template-starter-welcome` - dev server (Vite).
- `npm run build` - lints, then builds for production. `npm test` / `npm run test:watch` - Vitest. `npm run linter` / `npm run linter:fix` - ESLint on `src`.
- `npm run zip -- --filter=./templates/starter-welcome` - builds, then runs `scripts/pack.mjs` to produce `template.zip`. `build/` and `template.zip` are gitignored.

`build`/`zip` chain their steps with `&&` in the script rather than `prebuild`/`prezip` hooks, because the root `.npmrc` sets `ignore-scripts=true`, which also skips `pre*`/`post*` hooks. Keep new multi-step scripts explicit.

## Supply chain hardening

The root owns the install config: one `package-lock.json`, `.npmrc` (`ignore-scripts=true`, `min-release-age=3`, `save-exact=true`) and `.github/dependabot.yml`; `npm run test:repo` guards them. This template has none of its own.

- **Dependencies must ALWAYS be pinned to an exact version** - never `^`, `~`, `>=`, `latest` or any other range. `src/sanity.test.js` enforces it, plus the legacy-WebView invariants above.
- `@dsplay/*` versions must match the workspace: run `npm run check-versions` (`-- --fix`) at the root.

## Commit messages

Every commit title starts with an emoji and a short, imperative summary, e.g. `✨ feat(starter-welcome): ...`. See the repository's AGENTS.md.
