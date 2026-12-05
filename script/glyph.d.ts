// Types of the `glyph` object Glyph gives plugin scripts (main.js), so
// editors like VS Code complete every function. Docs:
// https://docs.glyph.my/plugins/scripts and https://docs.glyph.my/plugins/api

declare namespace Glyph {
  interface Song {
    ref: string;
    title: string;
    artist: string;
    album?: string | null;
    duration_s?: number | null;
    explicit?: boolean;
    liked?: boolean;
    /** Saved on this device. (Glyph 0.15.5) */
    downloaded?: boolean;
    /** 0 to 1 while it downloads, null while the size is unknown; missing otherwise. */
    downloading?: number | null;
    cover?: string | null;
    source?: string | null;
    isrc?: string | null;
    link?: string | null;
  }

  /** A colour: #rgb, #rrggbb, #rrggbbaa or "accent". */
  type Color = string;

  /** A badge on a cover or a tag next to a title. */
  type Chip = string | {
    /** Badge: 12 characters at most. Tag: 24. */
    text?: string;
    /** A Glyph icon name (or one your look adds with look.icons). */
    icon?: string;
    color?: Color;
    background?: Color;
    /** Badges only. Default "top-right". */
    at?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  };

  /** How a song looks in lists (permission "songs"). */
  interface SongDeco {
    badge?: Chip;
    tag?: Chip;
    /** Shown instead of the title / the artist line (200 characters at most). */
    title?: string;
    subtitle?: string;
    dim?: boolean;
    /** Leaves the song out of lists. */
    hide?: boolean;
    /** A thin line on the left of the row. */
    tint?: Color;
    /** Up to 10 CSS class names for your style sheet. */
    class?: string;
    /** Small pieces of HTML (4000 characters each; safe tags only, see the API reference). */
    html?: { cover?: string; row?: string; title?: string };
  }

  /** All parts you give must fit. Lists are compared without upper / lower case. */
  interface SongWhen {
    downloaded?: boolean;
    liked?: boolean;
    explicit?: boolean;
    playing?: boolean;
    artists?: string[];
    words?: string[];
    albums?: string[];
    refs?: string[];
    /** Seconds. */
    min_s?: number;
    max_s?: number;
  }

  interface SongRule {
    when: SongWhen;
    deco: SongDeco;
  }

  interface PlayerState {
    song: Song | null;
    playing: boolean;
    loading: boolean;
    position_s: number;
    duration_s: number;
    /** 0-100 */
    volume: number;
    shuffle: boolean;
    repeat: "off" | "all" | "one";
    queue_length: number;
    playing_from: string | null;
  }

  interface SkipRules {
    /** Artist names (any of a song's artists). */
    artists?: string[];
    /** Words or phrases in the title, like "live" or "remix". */
    words?: string[];
    /** Songs by their ref. */
    refs?: string[];
    /** Skip songs shorter / longer than this many seconds. */
    min_s?: number;
    max_s?: number;
    /** Skip songs marked explicit. */
    explicit?: boolean;
  }

  interface PageRow {
    id?: string;
    title: string;
    subtitle?: string;
    value?: string;
    /** Up to 4 buttons; pressing one sends a `page` event. */
    actions?: { id: string; label: string }[];
  }

  interface Page {
    title?: string;
    text?: string;
    /** Shown when there are no rows. */
    empty?: string;
    /** 500 at most. */
    rows?: PageRow[];
    /**
     * Free content, 64 KB at most, rewritten into safe tags. Put data-action="id"
     * on any tag: a click sends a `page` event with that action.
     */
    html?: string;
  }

  /** What shows beside your title bar button (manifest page.topbar). */
  interface Status {
    /** 24 characters at most. */
    text?: string;
    icon?: string;
    color?: Color;
    /** Shown on hover, 200 characters at most. */
    tip?: string;
  }

  interface Events {
    ready: { settings: Record<string, unknown>; song?: Song | null; playing?: boolean; lang: string };
    track: { song: Song | null };
    track_end: { song: Song; reason: "finished" | "skipped"; played_s: number; duration_s: number | null };
    playback: { playing: boolean };
    queue: { total: number };
    like: { song: Song | { ref: string }; liked: boolean };
    skipped: { song: Song; rule: "artist" | "word" | "ref" | "length" | "explicit" };
    setting: { id: string; value: unknown };
    credential: { id: string; configured: boolean };
    action: { id: string };
    menu: MenuEvent;
    command: { id: string };
    /** action: "open", a button id, or the data-action of a tag in your page HTML. */
    page: { action: "open" | string; row?: string };
    /** A list shows songs (permission "songs"; 200 at most). */
    songs_shown: { songs: Song[] };
    timer: { id: string };
  }

  interface MenuEvent {
    id: string;
    menu: "song" | "playlist" | "artist" | "album";
    song: Song;
    playlist: { id: string; name: string };
    artist: { name: string };
    album: { title: string; artist: string };
  }

  type Event = { [K in keyof Events]: { type: K } & Events[K] }[keyof Events];

  /** A group of functions: glyph.player.pause() is glyph.call("player.pause"). */
  type Group = { [fn: string]: (first?: any, second?: any) => any };
}

declare const glyph: {
  /** Any function from the API reference: glyph.call("queue.add", { query, next: true }). Throws on errors. */
  call(fn: string, args?: Record<string, unknown>): any;

  on<K extends keyof Glyph.Events>(type: K, f: (e: { type: K } & Glyph.Events[K]) => void | Promise<void>): typeof glyph;
  on(type: "*", f: (e: Glyph.Event) => void | Promise<void>): typeof glyph;
  onAction(id: string, f: (e: Glyph.Events["action"]) => void): typeof glyph;
  onSetting(id: string, f: (e: Glyph.Events["setting"]) => void): typeof glyph;
  onMenu(id: string, f: (e: Glyph.MenuEvent) => void): typeof glyph;
  onCommand(id: string, f: (e: Glyph.Events["command"]) => void): typeof glyph;
  onPage(f: (e: Glyph.Events["page"]) => void): typeof glyph;
  /** Permission "songs". */
  onSongs(f: (e: Glyph.Events["songs_shown"]) => void): typeof glyph;

  /** Runs f once after ms; returns an id for glyph.cancel. */
  after(ms: number, f: () => void): string;
  /** Runs f every ms (at least 250); returns an id for glyph.cancel. */
  every(ms: number, f: () => void): string;
  cancel(id: string): void;

  toast(text: string, error?: boolean): void;
  search(query: string, limit?: number): { songs: Glyph.Song[] };
  fetch(url: string, opts?: { method?: string; headers?: Record<string, string>; body?: string }): { status: number; headers: Record<string, string>; body: string };
  /** One of your strings (or Glyph's) in the user's language. */
  text(key: string): string;
  log(...a: unknown[]): void;

  app: Glyph.Group & {
    info(): { version: string; platform: string; lang: string; theme: string; plugin: { id: string; version: string } };
    now(): number;
  };
  ui: Glyph.Group & {
    get(id: string): unknown;
    values(): Record<string, any>;
    set(id: string, value: unknown): void;
    update(id: string, patch: { label?: string; desc?: string; status?: string; hidden?: boolean; disabled?: boolean; value?: number; options?: { value: string; label: string }[] }): void;
    toast(text: string, error?: boolean): void;
    open(): void;
    search(query: string): void;
    open_artist(name: string): void;
    /** Glyph asks the user first. https only. */
    open_url(url: string): void;
    copy(text: string): void;
    /** Fills your own page (manifest `page`). */
    page(page: Glyph.Page): void;
    open_page(): void;
    /** Text or status beside your title bar button (needs page.topbar); null clears it. */
    status(status: string | Glyph.Status | null): void;
  };
  storage: Glyph.Group & {
    get(key: string): any;
    set(key: string, value: unknown): void;
    delete(key: string): void;
    keys(): string[];
    clear(): void;
  };
  player: Glyph.Group & {
    state(): Glyph.PlayerState;
    play(): void; pause(): void; toggle(): void; next(): void; previous(): void;
    seek(seconds: number): void;
    volume(volume: number): void;
    shuffle(on: boolean, opts?: { style?: "random" | "smart" }): void;
    repeat(mode: "off" | "all" | "one"): void;
    play_song(query: string | { ref: string }): { playing: Glyph.Song };
    play_artist(name: string, opts?: { shuffle?: boolean }): void;
    /** Songs Glyph skips by itself; null clears. */
    skip(rules: Glyph.SkipRules | null): void;
  };
  queue: Glyph.Group & {
    get(): { up_next: Glyph.Song[]; next_from: string | null; later: Glyph.Song[]; total: number };
    add(query: string | { ref: string }, opts?: { next?: boolean }): { queued: Glyph.Song; next: boolean };
    remove(index: number): void;
    move(args: { from: number; to: number }): void;
  };
  library: Glyph.Group & {
    playlists(): { playlists: { id: string; name: string; songs: number }[] };
    playlist(id: string): { id: string; name: string; songs: Glyph.Song[]; total: number };
    play_playlist(id: string, opts?: { shuffle?: boolean }): void;
    create_playlist(name: string, opts?: { refs?: string[] }): { id: string; name: string; songs: number };
    delete_playlist(id: string): void;
    add_to_playlist(args: { id: string; refs: string[] }): void;
    remove_from_playlist(args: { id: string; index?: number; indexes?: number[] }): { removed: number } | null;
    move_in_playlist(args: { id: string; from: number; to: number }): void;
    dedupe_playlist(id: string): { removed: number };
    /** Newest or longest first: glyph.call("library.sort_playlist", { id, by, desc: true }). */
    sort_playlist(id: string, by: "title" | "artist" | "album" | "duration" | "added"): void;
    like(ref?: string): { song: Glyph.Song; liked: boolean };
    unlike(ref?: string): { song: Glyph.Song; liked: boolean };
  };
  timer: Glyph.Group;
  net: Glyph.Group;
  lyrics: Glyph.Group;
  stats: Glyph.Group;
  settings: Glyph.Group;
  audio: Glyph.Group;
  /** Permission "songs" (Glyph 0.15.5). */
  songs: Glyph.Group & {
    /** One song (or null when Glyph does not know it), or many (500 at most). */
    info(ref: string): Glyph.Song | null;
    info(refs: string[]): { songs: (Glyph.Song | null)[] };
    /** The songs Glyph showed last. */
    shown(): { songs: Glyph.Song[] };
    /** Puts a decoration on songs (5000 at most per plugin); deco null takes it away. */
    mark(ref: string | string[], deco: Glyph.SongDeco | null): void;
    /** Marks every song that fits a rule, now and later (50 at most); null clears. */
    rules(rules: Glyph.SongRule[] | null): void;
    /** Removes all your marks and rules. */
    clear(): void;
  };
};
