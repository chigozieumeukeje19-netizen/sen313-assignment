import { Platform, type TextStyle, type ViewStyle } from "react-native";

// Layer 1: raw palette. Private to this file. Names say what the color IS.
const palette = {
  white: "#FFFFFF",
  cloud50: "#F5F6F8",
  cloud200: "#E3E6EB",
  slate400: "#8A93A0",
  slate600: "#555E6B",
  ink900: "#14171C",
  indigo100: "#E4E6FF",
  indigo600: "#4C4FD9",
  indigo800: "#31338F",
  mint100: "#DDF5E8",
  mint700: "#1C7A4A",
  amber100: "#FCEFD2",
  amber700: "#946210",
  rose100: "#FBE1E1",
  rose700: "#B3262E",
  shadowInk: "#0B0D12",
} as const;

// Layer 2: semantic tokens. Exported. Names say what the color is FOR.
export const color = {
  background: palette.cloud50,
  surface: palette.white,
  border: palette.cloud200,
  textPrimary: palette.ink900,
  textSecondary: palette.slate600,
  textMuted: palette.slate400,
  accent: palette.indigo600,
  accentPressed: palette.indigo800,
  accentSoft: palette.indigo100,
  onAccent: palette.white,
  success: palette.mint700,
  successSoft: palette.mint100,
  warning: palette.amber700,
  warningSoft: palette.amber100,
  danger: palette.rose700,
  dangerSoft: palette.rose100,
  shadow: palette.shadowInk,
} as const;

// 4pt scale: every step is a multiple of 4.
export const spacing = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  pill: 999,
} as const;

export const typography = {
  title: { fontSize: 24, lineHeight: 30, fontWeight: "700" },
  heading: { fontSize: 18, lineHeight: 24, fontWeight: "600" },
  body: { fontSize: 15, lineHeight: 21, fontWeight: "400" },
  label: { fontSize: 14, lineHeight: 18, fontWeight: "600" },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: "500" },
} as const satisfies Record<string, TextStyle>;

// Task 3 lives here. The platform branching for shadows is written once,
// so no component ever calls Platform.select for a shadow itself.
//   iOS:        shadowColor + shadowOffset + shadowOpacity + shadowRadius (offset, opacity, radius are iOS only)
//   Android 9+: elevation, plus shadowColor which Android only honours from API 28
//   Android <9: elevation alone
//   Web:        boxShadow string
function platformShadow(level: number): ViewStyle {
  if (level === 0) return {};
  return (
    Platform.select<ViewStyle>({
      ios: {
        shadowColor: color.shadow,
        shadowOffset: { width: 0, height: Math.ceil(level / 2) },
        shadowOpacity: 0.08 + level * 0.02,
        shadowRadius: level * 1.5,
      },
      android:
        Number(Platform.Version) >= 28
          ? { elevation: level, shadowColor: color.shadow }
          : { elevation: level },
      default: {
        boxShadow: `0px ${Math.ceil(level / 2)}px ${level * 3}px rgba(11, 13, 18, ${0.08 + level * 0.02})`,
      },
    }) ?? {}
  );
}

export const elevation = {
  flat: platformShadow(0),
  card: platformShadow(3),
  raised: platformShadow(8),
} as const;

// Which shadow branch is running on this device, for the Task 3 screen.
export function activeShadowBranch(): string {
  if (Platform.OS === "ios") return "iOS branch: shadowColor, shadowOffset, shadowOpacity, shadowRadius";
  if (Platform.OS === "android") {
    return Number(Platform.Version) >= 28
      ? `Android API ${Platform.Version} branch: elevation + shadowColor`
      : `Android API ${Platform.Version} branch: elevation only (shadowColor needs API 28+)`;
  }
  return `${Platform.OS} branch: boxShadow`;
}

export const theme = { color, spacing, radius, typography, elevation } as const;

export type ColorToken = keyof typeof color;
export type SpacingToken = keyof typeof spacing;
export type RadiusToken = keyof typeof radius;
export type TypographyToken = keyof typeof typography;
export type ElevationToken = keyof typeof elevation;
