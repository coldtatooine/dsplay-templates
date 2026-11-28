# AGENTS.md

Guidance for AI agents (and humans) working in this repository.

## What this project is

The DSPLAY **Starter – Clock** template — a [React](https://reactjs.org/) app built with [Vite](https://vitejs.dev/): a large digital clock with weekday, date and a minute-progress bar. It is the onboarding **System template** (prod template 1463): the shared System media of every new account's starter playlist use it, listed in `starterMediaIds` in `dsplay-web-apps` (`apps/api/src/services/starter-content.ts`). Its layout is vertical-first and responsive (one media serves both orientations). Replacing the live zip of template 1463 is a manual step in the CMS, never part of a code change here. Requires Node.js 22.22.2+, 24.15.0+, or 26+ (see the repository's `.nvmrc`). See README.md for the template's variables.

## Directory structure

```
index.html                 <-- Vite entry point
vite.config.js             <-- includes @dsplay/template-manifest's Vite plugin (see below)
public/
  dsplay-data.js            <-- mock DSPLAY data (also the CMS preview/thumbnail example data)
  test-assets/              <-- dev-only assets, excluded from the release build
src/
  index.jsx                 <-- React entry point
  fonts.js                  <-- self-hosted Inter (@fontsource/inter)
  style.sass                <-- page background and font
  util/wall-clock.js        <-- pure time/date formatting (unit-tested)
  components/
    app/                    <-- Loader in reveal mode (lists the Inter weights)
    clock/                  <-- reads the variables, ticks every second, owns the landscape re-flow and the entrance
docs/screenshots/           <-- README screenshots (1080x1920 and 1920x1080, 24h pt_BR and 12h en_US)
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
- Non-component helpers live outside `components/` as plain kebab-case files.

## Package identity

`package.json`'s `"name"` must identify this template, not the template it was scaffolded from (`dsplay-template-react-boilerplate`). This template's is `dsplay-template-starter-clock`.

## Runtime model

- `public/dsplay-data.js` defines `dsplay_config`/`dsplay_media`/`dsplay_template` mock globals used in **development**. `scripts/pack.mjs` blanks its content in the production build — the DSPLAY Android app injects the real `window.DSPLAY.getData()` before any script runs. It still reaches the CMS preview and the auto-generated template thumbnail indirectly: `@dsplay/template-manifest` captures it into `template-example-data.json`. `os` is deliberately `'web-preview'`.
- **Always read template data through `@dsplay/react-template-utils`'s hooks** (`useTemplateVal`/`useConfig()`/…), called inside the function component that uses the value — never `@dsplay/template-utils`'s vanilla `tval`/`config` directly, and never at module scope.
- **New `dsplay_template` variable keys use `snake_case`** — the DSPLAY CMS auto-generates each variable's label from its key name.
- **Layout is vertical-first and responsive.** Styles are written for a 1080×1920 portrait screen, and one `@media (orientation: landscape)` block re-flows the same markup to 1920×1080. The player's viewport follows the device rotation or the terminal's forced rotation, so one media serves both orientations — never fork the markup per orientation. Every size is in `vmin` (both design artboards have a 1080px short side, so 1vmin = 10.8px of the spec). No `clamp()`/`min()`/`max()`: Android 6 WebViews don't support them.
- **Entrance:** follows `docs/entrance-style.md` of the monorepo. `Loader` is `reveal` (no loader screen, no `Intro`) and lists every Inter weight drawn (200-500). The city row, the reading and the minute track fade in (the reading also rises 2.5vmin) from `.dsplay-ready`, in about 600 ms in total, with opacity and transform only, `-webkit-` prefixes and a `prefers-reduced-motion` block. No CSS variables, flex `gap`, grid or `clamp()` (Android 4.4).
- Behavior to keep: `util/wall-clock.js` uses `toLocaleString('en-US', { timeZone })`, not `formatToParts` (SDK 23 WebViews), and the portrait 12h rule `.time.has-period` stays at 23.5vmin so `HH:MM PM` fits.
- Fonts are self-hosted via `@fontsource/inter` (latin + latin-ext), so the template renders offline. `internetRequired` is off for these media.
- Layout spec: the DSPlay Onboarding Prototypes canvas (artboards `*-V` = vertical, 1080x1920; the others 1920x1080).

## Time and locale

- `util/wall-clock.js` holds all formatting, with no React, and is unit-tested. It deliberately uses only `toLocaleString`/`toLocaleDateString` (no `Intl.DateTimeFormat#formatToParts`), which old WebViews support.
- An empty `timezone` means the **device's** local time. The starter System media leave it empty, because one shared media can't carry each project's timezone. An unknown zone also falls back to device time instead of crashing.
- **No i18n:** weekday, month and AM/PM come from `Intl` (`toLocaleString`/`toLocaleDateString`), so `react-i18next` was dropped and there is no resource file (as in `templates/notice-board`). Add it back, with the six required languages, only if a fixed string appears.
- An empty `city` hides the label but keeps its row, so the layout doesn't jump.

## Browser/WebView compatibility (Android SDK 23 minimum)

DSPLAY's Android app supports devices back to Android 6.0 (API 23). On locked-down signage hardware that never receives WebView updates via Play Store, the actual JS engine can be stuck around the Chrome ~40-51 era that shipped with that OS generation — not a modern evergreen browser. `@vitejs/plugin-legacy` exists specifically to cover this: it builds a modern ES-module bundle plus a transpiled+polyfilled "legacy" nomodule bundle for anything the `browserslist` target in `package.json` doesn't natively support.

Two things must never regress, or the legacy bundle silently stops protecting old devices while still *looking* correctly configured:

- **`package.json`'s `browserslist` must keep `Chrome >= 45` and `Android >= 4.4`** (alongside the generic `>0.2%`/`not dead`/etc. entries) — dropping these two narrows the resolved target list to whatever's "current" (verify with `npx browserslist`), which silently stops emitting transpiled code for anything old, even though `@vitejs/plugin-legacy` stays nominally wired up.
- **`vite.config.js`'s `build.minify` must stay `'terser'`, not the default `oxc`** — `oxc`'s minifier has a known bug where it reintroduces `?.`/`??` into the legacy chunk after Babel already expanded them away, silently breaking the one guarantee the legacy build exists to provide.

After touching either of these, verify by actually running `npm run build` and grepping the emitted `build/assets/index-legacy-*.js` for untranspiled arrow functions (`=>`) or real `?.`/`??` usage — a config that looks right can still emit a broken legacy bundle if a dependency version bump reintroduces one of these, so don't assume correctness from the config file alone.

## Template variable manifest

`vite.config.js` registers `@dsplay/template-manifest`'s Vite plugin, which on every build statically scans `src/` for `tval`/`useTemplateVal`-style reads and captures `public/dsplay-data.js` as example data, writing `template-variables.json` + `template-example-data.json` into the build output — and therefore into `template.zip` (`npm run zip` runs `scripts/pack.mjs`, which zips the whole build output). The DSPLAY CMS reads these two files to auto-detect a template's variables and seed default preview values, instead of requiring manual registration. See [@dsplay/template-manifest](https://www.npmjs.com/package/@dsplay/template-manifest) for exactly what it detects.

## Commands

Run from the repository root, with `--filter=dsplay-template-starter-clock` (or `cd templates/starter-clock` for the plain scripts):

- `npm start -- --filter=dsplay-template-starter-clock` - dev server (Vite).
- `npm run build` - lints, then builds for production. `npm test` / `npm run test:watch` - Vitest. `npm run linter` / `npm run linter:fix` - ESLint on `src`.
- `npm run zip -- --filter=./templates/starter-clock` - builds, then runs `scripts/pack.mjs` to produce `template.zip`. `build/` and `template.zip` are gitignored.

`build`/`zip` chain their steps with `&&` in the script rather than `prebuild`/`prezip` hooks, because the root `.npmrc` sets `ignore-scripts=true`, which also skips `pre*`/`post*` hooks. Keep new multi-step scripts explicit.

## Supply chain hardening

The root owns the install config: one `package-lock.json`, `.npmrc` (`ignore-scripts=true`, `min-release-age=3`, `save-exact=true`) and `.github/dependabot.yml`; `npm run test:repo` guards them. This template has none of its own.

- **Dependencies must ALWAYS be pinned to an exact version** - never `^`, `~`, `>=`, `latest` or any other range. `src/sanity.test.js` enforces it, plus the legacy-WebView invariants above.
- `@dsplay/*` versions must match the workspace: run `npm run check-versions` (`-- --fix`) at the root.

## Commit messages

Every commit title starts with an emoji and a short, imperative summary, e.g. `✨ feat(starter-clock): ...`. See the repository's AGENTS.md.
