export const STORAGE_KEY = "christmas-wonderland:v1";

export type TreeStyle = "classic" | "spruce" | "bubble" | "cone";
export type Topper = "star" | "heart" | "snowflake" | "none";
export type LightMode = "steady" | "twinkle" | "chase" | "rainbow";

export type Settings = {
  to: string;
  from: string;
  message: string;
  treeStyle: TreeStyle;
  treeColor: string;
  tiers: number;
  topper: Topper;
  ornaments: number;
  gifts: number;
  lightsOn: boolean;
  lightMode: LightMode;
  palette: string;
  custom: [string, string, string];
  lightCount: number;
  lightSize: number;
  glow: number;
  speed: number;
  bgTheme: string;
  bgC1: string;
  bgC2: string;
  bgAngle: number;
  snow: number;
  stars: boolean;
  ground: boolean;
  brightness: number;
  snowSpeed: number;
  treeScale: number;
  garland: boolean;
  motion: boolean;
  openedGifts: number[];
  village: boolean;
  canopy: boolean;
  frosted: boolean;
};

export const TREE_STYLES: { id: TreeStyle; label: string }[] = [
  { id: "classic", label: "Classic fir" },
  { id: "spruce", label: "Alpine spruce" },
  { id: "bubble", label: "Full fir" },
  { id: "cone", label: "Cone" },
];

export const TOPPERS: { id: Topper; label: string }[] = [
  { id: "star", label: "⭐ Star" },
  { id: "heart", label: "💖 Heart" },
  { id: "snowflake", label: "❄️ Flake" },
  { id: "none", label: "None" },
];

export const LIGHT_MODES: { id: LightMode; label: string }[] = [
  { id: "steady", label: "Steady" },
  { id: "twinkle", label: "Twinkle" },
  { id: "chase", label: "Chase" },
  { id: "rainbow", label: "Rainbow" },
];

export const PALETTES: Record<string, { label: string; colors: string[] }> = {
  festive: { label: "Christmas", colors: ["#ff5b62", "#ffe29a", "#83f7a4", "#fff5d6"] },
  party: { label: "Party", colors: ["#ff3b6b", "#ffd23f", "#3ec6ff", "#7cff6b", "#c77dff"] },
  warm: { label: "Warm", colors: ["#ffd166", "#ffb347", "#fff1a8"] },
  candy: { label: "Candy", colors: ["#ff8ad8", "#8ee3ff", "#ffe27a", "#b9a2ff"] },
  neon: { label: "Neon", colors: ["#00fff0", "#ff00e5", "#faff00", "#00ff6a"] },
  ice: { label: "Ice", colors: ["#e8fbff", "#8fd8ff", "#c9b8ff"] },
  custom: { label: "Custom", colors: [] },
};

export const THEMES: Record<string, { label: string; c1: string; c2: string; angle: number }> = {
  christmas: { label: "Christmas Eve", c1: "#06151c", c2: "#285452", angle: 165 },
  fireside: { label: "Fireside", c1: "#1a101f", c2: "#6a3439", angle: 150 },
  aurora: { label: "Aurora", c1: "#08172c", c2: "#316b68", angle: 160 },
  candy: { label: "Candy", c1: "#46233d", c2: "#9b627b", angle: 150 },
  sunrise: { label: "Sunrise", c1: "#392035", c2: "#9d6346", angle: 170 },
  midnight: { label: "Midnight", c1: "#080f29", c2: "#32466c", angle: 165 },
  forest: { label: "Forest", c1: "#061c1a", c2: "#34664b", angle: 160 },
  snowy: { label: "Snowy", c1: "#34465d", c2: "#8eaab7", angle: 180 },
  custom: { label: "Custom", c1: "#ff7a59", c2: "#6a3df0", angle: 160 },
};

export const TREE_COLORS = [
  "#1fa86a", "#0e8a5f", "#2bb673", "#12a3a0", "#ff6fae", "#ffffff", "#4aa3ff", "#9b6bff", "#f6c445",
];

export const DEFAULTS: Settings = {
  to: "",
  from: "",
  message: "May your home be warm, your heart be full, and every little moment shine a little brighter.",
  treeStyle: "classic",
  treeColor: "#246b49",
  tiers: 5,
  topper: "star",
  ornaments: 18,
  gifts: 4,
  lightsOn: true,
  lightMode: "twinkle",
  palette: "warm",
  custom: ["#ff3b6b", "#ffd23f", "#3ec6ff"],
  lightCount: 12,
  lightSize: 4,
  glow: 70,
  speed: 1,
  bgTheme: "christmas",
  bgC1: THEMES.custom.c1,
  bgC2: THEMES.custom.c2,
  bgAngle: 160,
  snow: 58,
  stars: true,
  ground: true,
  brightness: 100,
  snowSpeed: 1,
  treeScale: 100,
  garland: true,
  motion: true,
  openedGifts: [],
  village: true,
  canopy: true,
  frosted: true,
};

/* ---------- safe parsing of whatever is in localStorage ---------- */
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;
const hex = (v: unknown, d: string) => (typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) ? v : d);
const num = (v: unknown, d: number, min: number, max: number) =>
  typeof v === "number" && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : d;
const str = (v: unknown, d: string, max: number) => (typeof v === "string" ? v.slice(0, max) : d);
const bool = (v: unknown, d: boolean) => (typeof v === "boolean" ? v : d);
function pick<T extends string>(v: unknown, allowed: readonly T[], d: T): T {
  return typeof v === "string" && (allowed as readonly string[]).includes(v) ? (v as T) : d;
}

export function parseSettings(raw: string | null): Settings {
  if (!raw) return DEFAULTS;
  let o: unknown;
  try {
    o = JSON.parse(raw);
  } catch {
    return DEFAULTS;
  }
  if (!isObj(o)) return DEFAULTS;
  const c = Array.isArray(o.custom) ? o.custom : [];
  return {
    to: str(o.to, DEFAULTS.to, 30),
    from: str(o.from, DEFAULTS.from, 30),
    message: str(o.message, DEFAULTS.message, 140),
    treeStyle: pick(o.treeStyle, TREE_STYLES.map((t) => t.id), DEFAULTS.treeStyle),
    treeColor: hex(o.treeColor, DEFAULTS.treeColor),
    tiers: Math.round(num(o.tiers, DEFAULTS.tiers, 2, 6)),
    topper: pick(o.topper, TOPPERS.map((t) => t.id), DEFAULTS.topper),
    ornaments: Math.round(num(o.ornaments, DEFAULTS.ornaments, 0, 18)),
    gifts: Math.round(num(o.gifts, DEFAULTS.gifts, 0, 6)),
    lightsOn: bool(o.lightsOn, DEFAULTS.lightsOn),
    lightMode: pick(o.lightMode, LIGHT_MODES.map((m) => m.id), DEFAULTS.lightMode),
    palette: pick(o.palette, Object.keys(PALETTES), DEFAULTS.palette),
    custom: [hex(c[0], DEFAULTS.custom[0]), hex(c[1], DEFAULTS.custom[1]), hex(c[2], DEFAULTS.custom[2])],
    lightCount: Math.round(num(o.lightCount, DEFAULTS.lightCount, 4, 14)),
    lightSize: num(o.lightSize, DEFAULTS.lightSize, 3, 8),
    glow: Math.round(num(o.glow, DEFAULTS.glow, 0, 100)),
    speed: num(o.speed, DEFAULTS.speed, 0.4, 2.5),
    bgTheme: pick(o.bgTheme, Object.keys(THEMES), DEFAULTS.bgTheme),
    bgC1: hex(o.bgC1, DEFAULTS.bgC1),
    bgC2: hex(o.bgC2, DEFAULTS.bgC2),
    bgAngle: Math.round(num(o.bgAngle, DEFAULTS.bgAngle, 0, 360)),
    snow: Math.round(num(o.snow, DEFAULTS.snow, 0, 80)),
    stars: bool(o.stars, DEFAULTS.stars),
    ground: bool(o.ground, DEFAULTS.ground),
    brightness: Math.round(num(o.brightness, DEFAULTS.brightness, 55, 145)),
    snowSpeed: num(o.snowSpeed, DEFAULTS.snowSpeed, 0.5, 2),
    treeScale: Math.round(num(o.treeScale, DEFAULTS.treeScale, 65, 115)),
    garland: bool(o.garland, DEFAULTS.garland),
    motion: bool(o.motion, DEFAULTS.motion),
    village: bool(o.village, DEFAULTS.village),
    canopy: bool(o.canopy, DEFAULTS.canopy),
    frosted: bool(o.frosted, DEFAULTS.frosted),
    openedGifts: Array.isArray(o.openedGifts) ? [...new Set(o.openedGifts.filter((v): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < 6))] : [],
  };
}

/* ---------- tiny colour helpers ---------- */
function rgb(h: string): [number, number, number] {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const toHex = (r: number, g: number, b: number) =>
  "#" + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");

/** amt > 0 mixes toward white, amt < 0 toward black */
export function shade(h: string, amt: number): string {
  const [r, g, b] = rgb(h);
  const t = amt < 0 ? 0 : 255;
  const a = Math.abs(amt);
  return toHex(r + (t - r) * a, g + (t - g) * a, b + (t - b) * a);
}

export function luminance(h: string): number {
  const [r, g, b] = rgb(h);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

export function resolveColors(s: Settings): string[] {
  return s.palette === "custom" ? s.custom : PALETTES[s.palette]?.colors ?? PALETTES.party.colors;
}

export function resolveTheme(s: Settings) {
  return s.bgTheme === "custom"
    ? { c1: s.bgC1, c2: s.bgC2, angle: s.bgAngle }
    : THEMES[s.bgTheme] ?? THEMES.aurora;
}
