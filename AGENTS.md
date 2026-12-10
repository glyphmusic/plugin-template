# Making a Glyph plugin (guide for AI agents)

This repository is a Glyph plugin: `glyph-plugin.json` plus the files it
names (a look, icons, `main.js` for code). Work in this loop and look at
the result yourself before you say it is done.

## 1. Get the tools (once)

```sh
mkdir -p .glyph && cd .glyph
for f in manifest.mjs validate.mjs api.mjs preview.mjs mcp.mjs; do
  curl -fsSLO https://raw.githubusercontent.com/glyphmusic/plugins/main/scripts/$f
done
cd ..
```

Node 22 or newer, plus Chrome, Edge or Chromium for screenshots. Nothing to
install. Keep `.glyph/` out of git (add it to `.gitignore`).

For screenshots you also need Glyph's demo app running (once per session):

```sh
git clone --depth 1 https://github.com/glyphmusic/apps .glyph/apps
npm --prefix .glyph/apps/glyph-ui ci
npm --prefix .glyph/apps/glyph-ui run dev -- --port 5173   # keep it running in the background
```

### Or as MCP tools

If Glyph itself is connected to you (Settings › Integrations › AI
assistants), you need none of the above: Glyph's own MCP server has
`plugin_api_search`, `check_own_plugin`, `install_own_plugin` and
`screenshot`. That is the real app, so plugin code runs there too:

- `plugin_api_search {"query": "spacing"}` for step 1,
- `check_own_plugin` then `install_own_plugin` for step 3,
- `screenshot {"page": "plugin", "id": "<plugin id>"}` (also
  `plugin_settings`, `plugin_options`, `home`, `library`, `now_playing`)
  for step 4. You get the picture back and look at it.

Without the app, `mcp.mjs` gives the same tools over MCP:
`search_plugin_api`, `validate_plugin` and `preview_plugin` (it sends the
screenshots back as images, so you can look at them right away). With
`--apps .glyph/apps` it starts the demo app by itself when it is not
running. `.mcp.json` in this folder already sets it up for Claude Code; for
other assistants add a server with the command
`node .glyph/mcp.mjs --apps .glyph/apps`, started in this folder:

```sh
claude mcp add glyph-plugin -- node .glyph/mcp.mjs --apps .glyph/apps
```

The loop below is the same with MCP: `search_plugin_api` for step 1,
`validate_plugin` for step 3, `preview_plugin` for step 4.

## 2. The loop

1. **Find what you can use.** Search before you guess a field, function,
   icon or text key:

   ```sh
   node .glyph/api.mjs spacing            # look fields and parts
   node .glyph/api.mjs toast              # script functions, events
   node .glyph/api.mjs heart --kind icon  # icon names for look.icons
   node .glyph/api.mjs "liked songs" --kind text   # Glyph's text keys for strings / hide
   node .glyph/api.mjs --kinds            # everything it knows
   ```

   Each hit shows what it is, its permission (for functions) and a docs link.
2. **Edit** `glyph-plugin.json` (and `main.js`, the style sheet, icons).
3. **Check it:** `node .glyph/validate.mjs` must print a check mark. Fix
   every problem it names (it also checks that `min_app` is high enough for
   what you use).
4. **Look at it:** `node .glyph/preview.mjs` serves this folder, opens it in
   the demo app and saves PNGs into `preview/`: `home`, `list`, `player`,
   `settings` (the plugin's detail page), `plugin-settings` (its own settings
   page), `settings-<page>` (Glyph pages it adds rows to), `page` (its own
   page) at computer size, and `home`, `player`, `page` at phone size. It prints
   each path and any problem the app hit (a missing file, a style sheet that
   failed). Open the PNGs and check:
   - colours are readable (light text on the dark base, accent visible),
   - nothing overlaps, is cut off or too small at phone size,
   - your texts, icons, spacing and corners show where you meant.
   For one screen: `node .glyph/preview.mjs --page player --size phone`.
   Other languages: `--lang de`.
5. **Fix and repeat** from step 2 until validate passes and the pictures
   look right. Put one picture in the README.

`preview/` holds output only; keep it out of git.

## What the preview can't show

- The plugin's code does not run there: settings rows show their default
  values, its own page stays empty and menus or commands do nothing. Test
  code in Glyph itself: install it with `install_own_plugin` (or copy the
  folder to `<Glyph data folder>/plugins/<id>/` and press
  **Settings › Plugins › Reload**) and look with `screenshot`
  ([testing](https://docs.glyph.my/plugins/testing)).
- The app icon and startup animation only show in the installed app.

## Rules

- `id` is lowercase with dashes and must be unique. Raise `version` for
  every release and say what changed in `changes`.
- Ask only for the permissions the code uses (`node .glyph/api.mjs <function>`
  shows which one it needs).
- Texts with keys starting `plugins.`, `account.` or `mcp.` are protected:
  plugins can neither replace nor hide them.
- Docs: [docs.glyph.my/plugins](https://docs.glyph.my/plugins), the
  [API reference](https://docs.glyph.my/plugins/api) and the
  [manifest reference](https://docs.glyph.my/plugins/manifest).
