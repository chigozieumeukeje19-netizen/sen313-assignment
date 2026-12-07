import { StyleSheet, Text, View } from "react-native";

import { color, radius, spacing, typography, type ColorToken } from "@/theme";

type Tone = "accent" | "success" | "warning" | "danger";

const TONES: Record<Tone, { bg: ColorToken; fg: ColorToken }> = {
  accent: { bg: "accentSoft", fg: "accent" },
  success: { bg: "successSoft", fg: "success" },
  warning: { bg: "warningSoft", fg: "warning" },
  danger: { bg: "dangerSoft", fg: "danger" },
};

export default function Badge({ text, tone = "accent" }: { text: string; tone?: Tone }) {
  const t = TONES[tone];
  return (
    <View style={[styles.pill, { backgroundColor: color[t.bg] }]}>
      <Text style={[styles.text, { color: color[t.fg] }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: "flex-start",
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  text: {
    ...typography.caption,
  },
});
