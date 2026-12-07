import { StyleSheet, Text, View } from "react-native";

import { color, spacing, typography } from "@/theme";

export default function SectionHeader({ title, hint }: { title: string; hint?: string }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.xs,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.heading,
    color: color.textPrimary,
  },
  hint: {
    ...typography.body,
    color: color.textSecondary,
  },
});
