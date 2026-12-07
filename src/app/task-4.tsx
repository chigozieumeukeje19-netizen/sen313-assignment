import { ScrollView, StyleSheet, Text, View } from "react-native";

import AppButton from "@/components/app-button";
import Badge from "@/components/badge";
import SectionHeader from "@/components/section-header";
import {
  color,
  elevation,
  radius,
  spacing,
  typography,
  type ColorToken,
  type ElevationToken,
  type SpacingToken,
  type TypographyToken,
} from "@/theme";

const SWATCHES: ColorToken[] = ["textPrimary", "textSecondary", "surface", "accent", "success", "warning", "danger"];
const STEPS: SpacingToken[] = ["xs", "sm", "md", "lg", "xl", "xxl"];
const TYPE: TypographyToken[] = ["title", "heading", "body", "label", "caption"];
const LIFTS: ElevationToken[] = ["flat", "card", "raised"];

export default function TaskFour() {
  return (
    <ScrollView contentContainerStyle={styles.body}>
      <SectionHeader title="Refactored components" hint="AppButton, Badge and SectionHeader read only semantic tokens." />
      <View style={styles.rowGap}>
        <AppButton label="Primary button" onPress={() => {}} />
        <AppButton label="Secondary button" variant="secondary" onPress={() => {}} />
      </View>
      <View style={styles.wrap}>
        <Badge text="accent" />
        <Badge text="success" tone="success" />
        <Badge text="warning" tone="warning" />
        <Badge text="danger" tone="danger" />
      </View>

      <SectionHeader title="Color" hint="Semantic names only. The raw palette stays private." />
      {SWATCHES.map((name) => (
        <View key={name} style={styles.swatchRow}>
          <View style={[styles.swatch, { backgroundColor: color[name] }]} />
          <Text style={styles.tokenName}>{name}</Text>
          <Text style={styles.tokenValue}>{color[name]}</Text>
        </View>
      ))}

      <SectionHeader title="Spacing" hint="4 point scale." />
      {STEPS.map((name) => (
        <View key={name} style={styles.swatchRow}>
          <View style={[styles.bar, { width: spacing[name] * 4 }]} />
          <Text style={styles.tokenName}>{name}</Text>
          <Text style={styles.tokenValue}>{spacing[name]}</Text>
        </View>
      ))}

      <SectionHeader title="Typography" />
      {TYPE.map((name) => (
        <Text key={name} style={[typography[name], styles.typeSample]}>
          {name} {typography[name].fontSize}/{typography[name].lineHeight}
        </Text>
      ))}

      <SectionHeader title="Elevation" hint="Platform branching lives inside the token." />
      <View style={styles.lifts}>
        {LIFTS.map((name) => (
          <View key={name} style={[styles.lift, elevation[name]]}>
            <Text style={styles.tokenName}>{name}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  rowGap: {
    gap: spacing.sm,
  },
  wrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  swatchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: spacing.xs,
  },
  swatch: {
    width: 28,
    height: 28,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: color.border,
  },
  bar: {
    height: 12,
    borderRadius: radius.sm,
    backgroundColor: color.accent,
  },
  tokenName: {
    ...typography.label,
    color: color.textPrimary,
  },
  tokenValue: {
    ...typography.caption,
    color: color.textMuted,
  },
  typeSample: {
    color: color.textPrimary,
    paddingVertical: spacing.xs,
  },
  lifts: {
    flexDirection: "row",
    gap: spacing.md,
  },
  lift: {
    flex: 1,
    height: 72,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.md,
    backgroundColor: color.surface,
  },
});
