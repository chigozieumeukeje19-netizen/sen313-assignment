import { memo } from "react";
import { StyleSheet, Text, View } from "react-native";

import { color, spacing, typography } from "@/theme";

export type Item = { id: string; title: string; detail: string };

// Fixed height on purpose: getItemLayout in the FlatList depends on it.
export const ROW_HEIGHT = 64;

export const ITEMS: Item[] = Array.from({ length: 1000 }, (_, i) => ({
  id: String(i),
  title: `Row ${i + 1}`,
  detail: `Item number ${i + 1} of 1,000`,
}));

function ListRow({ item }: { item: Item }) {
  return (
    <View style={styles.row}>
      <View style={styles.dot} />
      <View style={styles.text}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.detail} numberOfLines={1}>
          {item.detail}
        </Text>
      </View>
    </View>
  );
}

export default memo(ListRow);

const styles = StyleSheet.create({
  row: {
    height: ROW_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: color.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: color.border,
  },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: color.accentSoft,
  },
  text: {
    flex: 1,
  },
  title: {
    ...typography.label,
    color: color.textPrimary,
  },
  detail: {
    ...typography.caption,
    color: color.textSecondary,
  },
});
