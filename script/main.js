// @ts-check
/// <reference path="./glyph.d.ts" />
// A Glyph plugin as a plain script: no build step. Glyph runs this file as it
// is. Docs: https://docs.glyph.my/plugins/scripts

// A toast each time the song changes (if the setting is on).
glyph.on("track", (e) => {
  if (e.song && glyph.ui.get("toasts")) glyph.toast(e.song.title + " - " + e.song.artist);
});

// A command in the quick search (Ctrl+K), also on Ctrl+Alt+H.
glyph.onCommand("hello", () => {
  const s = glyph.player.state();
  glyph.toast(s.song ? "Hello! Now playing: " + s.song.title : "Hello! Nothing plays right now.");
});

// An entry in the song menu.
glyph.onMenu("copy", (e) => {
  glyph.ui.copy(e.song.title + " - " + e.song.artist);
});

console.log("started");
