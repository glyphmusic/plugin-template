# Glyph theme template

Start a theme for [Glyph](https://glyph.my) here. Click **Use this template** → **Create a new repository**, then:

1. **Edit `glyph-plugin.json`.** Give it its own `id` (lowercase, dashes: `midnight-coral`), a `name`, your `author` name and your colours. Every field is explained in the [manifest reference](https://docs.glyph.my/plugins/manifest).
2. **Try it in Glyph before you publish.** Copy `glyph-plugin.json` into `<Glyph data folder>/plugins/<your id>/`, then press **Settings › Plugins › Plugins folder › Reload**. See [Test your plugin](https://docs.glyph.my/plugins/testing).
3. **Publish it.** Add the topic `glyph-plugin` to this repository (the gear next to **About** on the repo page). Within the hour your theme shows up under **Community** in Glyph and on [glyph.my/plugins](https://glyph.my/plugins).
4. **Optional: get listed.** Open a pull request on [glyphmusic/plugins](https://github.com/glyphmusic/plugins) so your theme appears under **Listed**. See [Publish](https://docs.glyph.my/plugins/publishing).

The **Validate** workflow checks `glyph-plugin.json` on every push with the same rules Glyph uses. If it fails, its log names the problem.

## Your own icons

The template brings its own app icon (`app-icon.png`) and like buttons (`icons/heart.svg`, `icons/heart-fill.svg`). Replace the files with yours, or remove the `look` block to keep Glyph's. The app icon is a square PNG, 64 to 1024 pixels. Icons are 24 × 24 SVGs drawn in the text colour. A look can do much more: fonts, corners, background pictures, the order of the home page and sidebar, and the startup animation. See [Looks](https://docs.glyph.my/plugins/looks).

## Give your plugin its own picture

Any plugin can have an `"icon"` (needs `"schema": 3` and `"min_app": "0.15.5"`): a square PNG (32 to 1024 pixels), a WebP or an SVG without a script, at most 256 KB, as a path in the repository. Glyph shows it in the store, the plugin list, the sidebar and on the title bar button. `app-icon.png` here is made for the app icon, but it is a square PNG, so you can point `"icon"` at it too. See [`icon`](https://docs.glyph.my/plugins/manifest#icon).

## Ship an update

Change the colours, raise `version` (`1.0.0` → `1.1.0`) and push. Glyph installs the new version for everyone who has your theme, unless they turned automatic updates off.

Add a short `"changes"` text (what is new, up to 300 characters) so people see it with the update. If a later Glyph breaks your theme, set `"max_app"` (like `"0.14"`) to pause it there until you ship a fix. See [Versions](https://github.com/glyphmusic/plugins#versions).

## Share it

Link to `https://glyph.my/plugins/<your id>`. That page shows your theme with its colours and has an **Install in Glyph** button.

## More than colours

This template makes a theme. To rename texts, hide settings or run code (your own settings page and sidebar page, menu entries, commands with shortcuts, control over playback, library and settings, web requests), make it an **extension**.

The easiest way is a **script**: plain JavaScript, no build step. The `script` folder is a starter. Move its three files to the top of the repository (they replace `glyph-plugin.json`; delete `app-icon.png` and `icons` if you don't want a look), give it its own `id`, and edit `main.js`. `glyph.d.ts` lets your editor complete every function. Read [Scripts](https://docs.glyph.my/plugins/scripts) and the [API reference](https://docs.glyph.my/plugins/api), or copy [Rules](https://github.com/glyphmusic/plugins/tree/main/extensions/glyph-rules), a full script by the Glyph team.

With `"kind": "plugin"` and `"schema": 3` (Glyph 0.15.5) one manifest can hold colours, a look, code, settings and an icon together, and `"kind": "bundle"` installs several plugins at once. Scripts can also read song details and put badges, tags and text on songs (permission `songs`), set spacing everywhere (`look.spacing`) and add a title bar button with its own page (`page.topbar`). `glyph.d.ts` has the types for all of it. See [Manifest reference](https://docs.glyph.my/plugins/manifest#kind) and the [Scripts](https://docs.glyph.my/plugins/scripts#mark-songs) examples.

For Rust or another compiled language, start from [the example extension](https://github.com/glyphmusic/plugins/tree/main/examples/now-playing) and read [Extensions](https://docs.glyph.my/plugins/extensions). The Validate workflow checks extensions too, including the `main.js` or `.wasm` your `main` points to.

## More

- [How plugins work](https://docs.glyph.my/plugins/how-it-works): what Glyph does from the GitHub topic to the colours on screen
- [Designing a theme](https://docs.glyph.my/plugins/themes): where each colour shows up, and what makes a theme readable
- [Troubleshooting](https://docs.glyph.my/plugins/troubleshooting): my theme does not show up

Replace this README with your own once you are done. Keep a screenshot in it: people like to see a theme before they install it.

## License

The template is MIT. Pick any license you like for your theme and put it in `license` and `LICENSE`.
