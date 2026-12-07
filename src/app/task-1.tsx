import { memo, useCallback, useState } from "react";
import { FlatList, ScrollView, StyleSheet, Text, View, type ListRenderItem } from "react-native";

import AppButton from "@/components/app-button";
import Badge from "@/components/badge";
import ListRow, { ITEMS, ROW_HEIGHT, type Item } from "@/components/list-row";
import { useMountTimer, type MountReading } from "@/components/use-mount-timer";
import { color, radius, spacing, typography } from "@/theme";

type Mode = "scroll" | "flat";

// Declared once, outside any component, so their identity never changes
// between renders and React.memo on ListRow can skip unchanged rows.
const renderItem: ListRenderItem<Item> = ({ item }) => <ListRow item={item} />;
const keyExtractor = (item: Item) => item.id;
const getItemLayout = (_: ArrayLike<Item> | null | undefined, index: number) => ({
  length: ROW_HEIGHT,
  offset: ROW_HEIGHT * index,
  index,
});

const ScrollViewList = memo(function ScrollViewList({ onMounted }: { onMounted: (reading: MountReading) => void }) {
  useMountTimer(onMounted);
  return (
    <ScrollView style={styles.list}>
      {ITEMS.map((item) => (
        <ListRow key={item.id} item={item} />
      ))}
    </ScrollView>
  );
});

const FlatListList = memo(function FlatListList({ onMounted }: { onMounted: (reading: MountReading) => void }) {
  useMountTimer(onMounted);
  return (
    <FlatList
      style={styles.list}
      data={ITEMS}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      getItemLayout={getItemLayout}
    />
  );
});

export default function TaskOne() {
  const [mode, setMode] = useState<Mode>("scroll");
  const [run, setRun] = useState(0);
  const [times, setTimes] = useState<Partial<Record<Mode, MountReading>>>({});

  // Stable callbacks, so saving a reading does not re-render the 1,000 row list.
  const saveScroll = useCallback((r: MountReading) => setTimes((t) => ({ ...t, scroll: r })), []);
  const saveFlat = useCallback((r: MountReading) => setTimes((t) => ({ ...t, flat: r })), []);

  return (
    <View style={styles.screen}>
      <View style={styles.panel}>
        <View style={styles.toggle}>
          <View style={styles.flex1}>
            <AppButton
              label="ScrollView"
              variant={mode === "scroll" ? "primary" : "secondary"}
              onPress={() => setMode("scroll")}
            />
          </View>
          <View style={styles.flex1}>
            <AppButton
              label="FlatList"
              variant={mode === "flat" ? "primary" : "secondary"}
              onPress={() => setMode("flat")}
            />
          </View>
        </View>
        <View style={styles.readings}>
          <Reading label="ScrollView" reading={times.scroll} live={mode === "scroll"} />
          <Reading label="FlatList" reading={times.flat} live={mode === "flat"} />
        </View>
        <View style={styles.row}>
          <Text style={styles.note}>Perf Monitor: Dev Menu, then Show Perf Monitor. Fling the list fast.</Text>
          <AppButton label="Remount" variant="secondary" onPress={() => setRun((r) => r + 1)} />
        </View>
      </View>

      {mode === "scroll" ? (
        <ScrollViewList key={`scroll-${run}`} onMounted={saveScroll} />
      ) : (
        <FlatListList key={`flat-${run}`} onMounted={saveFlat} />
      )}
    </View>
  );
}

function Reading({ label, reading, live }: { label: string; reading?: MountReading; live: boolean }) {
  return (
    <View style={styles.reading}>
      <Text style={styles.readingLabel}>{label} first frame</Text>
      <Text style={styles.readingValue}>{reading ? `${reading.firstFrame} ms` : "not run"}</Text>
      <Text style={styles.readingLabel}>{reading ? `JS idle at ${reading.idle} ms` : " "}</Text>
      {live ? <Badge text="on screen" tone="success" /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  panel: {
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: color.surface,
    borderBottomWidth: 1,
    borderBottomColor: color.border,
  },
  toggle: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  flex1: {
    flex: 1,
  },
  readings: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  reading: {
    flex: 1,
    gap: spacing.xs,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: color.background,
  },
  readingLabel: {
    ...typography.caption,
    color: color.textSecondary,
  },
  readingValue: {
    ...typography.title,
    color: color.textPrimary,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  note: {
    ...typography.caption,
    color: color.textMuted,
    flex: 1,
  },
  list: {
    flex: 1,
  },
});
