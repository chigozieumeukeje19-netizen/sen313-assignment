import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";

import Badge from "@/components/badge";
import { activeShadowBranch, color, elevation, radius, spacing, typography } from "@/theme";

export default function TaskThree() {
  return (
    <ScrollView contentContainerStyle={styles.body}>
      <View style={styles.note}>
        <Text style={styles.noteLabel}>Active branch on this device</Text>
        <Text style={styles.noteValue}>{activeShadowBranch()}</Text>
        <Text style={styles.noteMeta}>
          Platform.OS = {Platform.OS}, Platform.Version = {String(Platform.Version)}
        </Text>
      </View>

      <View style={[styles.card, elevation.card]}>
        <Badge text="Main answer" />
        <Text style={styles.cardTitle}>Platform.select card</Text>
        <Text style={styles.cardBody}>
          Shadow comes from elevation.card in theme.ts. iOS gets shadowOffset, shadowOpacity and shadowRadius.
          Android gets elevation, plus shadowColor from API 28.
        </Text>
      </View>

      {/*
        Alternative: boxShadow, a CSS style string that works on iOS and Android
        since React Native 0.76, New Architecture only. It is more capable
        (spread, inset, several layers). The docs still point to the platform
        shadow props for a plain shadow because those map straight to the
        native APIs, so this card is the documented alternative, not the default.
      */}
      <View style={[styles.card, styles.boxShadowCard]}>
        <Badge text="Alternative" tone="warning" />
        <Text style={styles.cardTitle}>boxShadow card</Text>
        <Text style={styles.cardBody}>
          Same look from one cross platform string. Needs the New Architecture.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: {
    padding: spacing.lg,
    gap: spacing.xl,
  },
  note: {
    gap: spacing.xs,
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: color.accentSoft,
  },
  noteLabel: {
    ...typography.caption,
    color: color.accent,
  },
  noteValue: {
    ...typography.label,
    color: color.textPrimary,
  },
  noteMeta: {
    ...typography.caption,
    color: color.textSecondary,
  },
  card: {
    gap: spacing.sm,
    padding: spacing.xl,
    borderRadius: radius.lg,
    backgroundColor: color.surface,
  },
  boxShadowCard: {
    boxShadow: "0px 2px 9px rgba(11, 13, 18, 0.14)",
  },
  cardTitle: {
    ...typography.heading,
    color: color.textPrimary,
  },
  cardBody: {
    ...typography.body,
    color: color.textSecondary,
  },
});
