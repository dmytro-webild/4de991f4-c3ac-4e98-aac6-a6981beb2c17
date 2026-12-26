export type TextScale = "100" | "112" | "125" | "138" | "150";
export type ContrastMode =
  | "default"
  | "high-dark"
  | "high-light"
  | "grayscale"
  | "low-saturation"
  | "invert";
export type LeadingMode = "default" | "relaxed" | "spacious";
export type SpacingMode = "default" | "wide" | "extra";
export type CursorMode = "default" | "dark" | "light";

export type AccessibilitySettings = {
  textScale: TextScale;
  contrast: ContrastMode;
  leading: LeadingMode;
  spacing: SpacingMode;
  readableFont: boolean;
  highlightLinks: boolean;
  highlightHeadings: boolean;
  readingGuide: boolean;
  pauseAnimations: boolean;
  enhancedFocus: boolean;
  cursor: CursorMode;
};

export const A11Y_STORAGE_KEY = "nuvaluxe-a11y-settings-v1";

export const TEXT_SCALE_STEPS: TextScale[] = ["100", "112", "125", "138", "150"];

export const DEFAULT_A11Y_SETTINGS: AccessibilitySettings = {
  textScale: "100",
  contrast: "default",
  leading: "default",
  spacing: "default",
  readableFont: false,
  highlightLinks: false,
  highlightHeadings: false,
  readingGuide: false,
  pauseAnimations: false,
  enhancedFocus: false,
  cursor: "default",
};

export type AccessibilityProfile = {
  id: string;
  label: string;
  summary: string;
  patch: Partial<AccessibilitySettings>;
};

export const ACCESSIBILITY_PROFILES: AccessibilityProfile[] = [
  {
    id: "low-vision",
    label: "Low Vision",
    summary: "Larger text, clear focus, underlined links",
    patch: {
      textScale: "125",
      leading: "relaxed",
      highlightLinks: true,
      enhancedFocus: true,
      cursor: "dark",
    },
  },
  {
    id: "high-contrast",
    label: "High Contrast",
    summary: "AAA dark contrast & crisp link underlines",
    patch: {
      contrast: "high-dark",
      highlightLinks: true,
      enhancedFocus: true,
    },
  },
  {
    id: "dyslexia",
    label: "Readable Text",
    summary: "Friendly font, wider spacing & reading guide",
    patch: {
      readableFont: true,
      leading: "relaxed",
      spacing: "wide",
      readingGuide: true,
    },
  },
  {
    id: "keyboard-motion",
    label: "Motion & Focus",
    summary: "Pause motion, strong focus & heading outlines",
    patch: {
      pauseAnimations: true,
      enhancedFocus: true,
      highlightHeadings: true,
      highlightLinks: true,
    },
  },
];

export const CONTRAST_OPTIONS: { id: ContrastMode; label: string }[] = [
  { id: "default", label: "Default" },
  { id: "high-dark", label: "High Dark" },
  { id: "high-light", label: "High Light" },
  { id: "grayscale", label: "Grayscale" },
  { id: "low-saturation", label: "Soft Color" },
  { id: "invert", label: "Invert" },
];

export const LEADING_OPTIONS: { id: LeadingMode; label: string }[] = [
  { id: "default", label: "Normal" },
  { id: "relaxed", label: "Relaxed" },
  { id: "spacious", label: "Spacious" },
];

export const SPACING_OPTIONS: { id: SpacingMode; label: string }[] = [
  { id: "default", label: "Normal" },
  { id: "wide", label: "Wide" },
  { id: "extra", label: "Extra Wide" },
];

export const CURSOR_OPTIONS: { id: CursorMode; label: string }[] = [
  { id: "default", label: "Default" },
  { id: "dark", label: "Large Dark" },
  { id: "light", label: "Large Light" },
];

function isOneOf<T extends string>(value: unknown, allowed: readonly T[]): value is T {
  return typeof value === "string" && (allowed as readonly string[]).includes(value);
}

export function loadAccessibilitySettings(): AccessibilitySettings {
  if (typeof window === "undefined") return DEFAULT_A11Y_SETTINGS;
  try {
    const raw = window.localStorage.getItem(A11Y_STORAGE_KEY);
    if (!raw) return DEFAULT_A11Y_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<Record<keyof AccessibilitySettings, unknown>>;
    return {
      textScale: isOneOf(parsed.textScale, TEXT_SCALE_STEPS)
        ? parsed.textScale
        : DEFAULT_A11Y_SETTINGS.textScale,
      contrast: isOneOf(
        parsed.contrast,
        CONTRAST_OPTIONS.map((o) => o.id),
      )
        ? parsed.contrast
        : DEFAULT_A11Y_SETTINGS.contrast,
      leading: isOneOf(
        parsed.leading,
        LEADING_OPTIONS.map((o) => o.id),
      )
        ? parsed.leading
        : DEFAULT_A11Y_SETTINGS.leading,
      spacing: isOneOf(
        parsed.spacing,
        SPACING_OPTIONS.map((o) => o.id),
      )
        ? parsed.spacing
        : DEFAULT_A11Y_SETTINGS.spacing,
      cursor: isOneOf(
        parsed.cursor,
        CURSOR_OPTIONS.map((o) => o.id),
      )
        ? parsed.cursor
        : DEFAULT_A11Y_SETTINGS.cursor,
      readableFont: Boolean(parsed.readableFont),
      highlightLinks: Boolean(parsed.highlightLinks),
      highlightHeadings: Boolean(parsed.highlightHeadings),
      readingGuide: Boolean(parsed.readingGuide),
      pauseAnimations: Boolean(parsed.pauseAnimations),
      enhancedFocus: Boolean(parsed.enhancedFocus),
    };
  } catch {
    return DEFAULT_A11Y_SETTINGS;
  }
}

export function saveAccessibilitySettings(settings: AccessibilitySettings): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function applyAccessibilitySettings(settings: AccessibilitySettings): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;

  const setAttr = (name: string, value: string | null) => {
    if (value) root.setAttribute(name, value);
    else root.removeAttribute(name);
  };

  setAttr("data-a11y-text", settings.textScale !== "100" ? settings.textScale : null);
  setAttr("data-a11y-contrast", settings.contrast !== "default" ? settings.contrast : null);
  setAttr("data-a11y-leading", settings.leading !== "default" ? settings.leading : null);
  setAttr("data-a11y-spacing", settings.spacing !== "default" ? settings.spacing : null);
  setAttr("data-a11y-cursor", settings.cursor !== "default" ? settings.cursor : null);
  setAttr("data-a11y-font", settings.readableFont ? "readable" : null);
  setAttr("data-a11y-links", settings.highlightLinks ? "highlight" : null);
  setAttr("data-a11y-headings", settings.highlightHeadings ? "highlight" : null);
  setAttr("data-a11y-focus", settings.enhancedFocus ? "enhanced" : null);
  setAttr("data-a11y-motion", settings.pauseAnimations ? "paused" : null);
}

export function countActiveSettings(settings: AccessibilitySettings): number {
  let count = 0;
  if (settings.textScale !== DEFAULT_A11Y_SETTINGS.textScale) count += 1;
  if (settings.contrast !== DEFAULT_A11Y_SETTINGS.contrast) count += 1;
  if (settings.leading !== DEFAULT_A11Y_SETTINGS.leading) count += 1;
  if (settings.spacing !== DEFAULT_A11Y_SETTINGS.spacing) count += 1;
  if (settings.cursor !== DEFAULT_A11Y_SETTINGS.cursor) count += 1;
  if (settings.readableFont) count += 1;
  if (settings.highlightLinks) count += 1;
  if (settings.highlightHeadings) count += 1;
  if (settings.readingGuide) count += 1;
  if (settings.pauseAnimations) count += 1;
  if (settings.enhancedFocus) count += 1;
  return count;
}

export function isProfileActive(
  settings: AccessibilitySettings,
  profile: AccessibilityProfile,
): boolean {
  const entries = Object.entries(profile.patch) as [
    keyof AccessibilitySettings,
    AccessibilitySettings[keyof AccessibilitySettings],
  ][];
  return entries.every(([key, value]) => settings[key] === value);
}
