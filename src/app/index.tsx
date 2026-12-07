import { router, type Href } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import Badge from "@/components/badge";
import SectionHeader from "@/components/section-header";
import { color, elevation, radius, spacing, typography } from "@/theme";

const TASKS: { href: Href; tag: string; title: string; about: string }[] = [
  {
    href: "/task-1",
    tag: "Task 1",
    title: "List performance",
    about: "1,000 rows in a ScrollView against a FlatList, same row, with a mount timer.",
  },
  {
    href: "/task-2",
    tag: "Task 2",
    title: "Flexbox layout",
    about: "Header, scrolling body and a fixed footer, built with flex only.",
  },
  {
    href: "/task-3",
    tag: "Task 3",
    title: "Platform shadows",
    about: "One card, the right shadow props for iOS and Android, and which branch is live.",
  },
  {
    href: "/task-4",
    tag: "Task 4",
    title: "Design tokens",
    about: "The theme file and the three components that now read from it.",
  },
];

export default function Index() {
  return (
    <ScrollView contentContainerStyle={styles.body}>
      <SectionHeader title="Pick a task" hint="Each task opens on its own screen." />
      {TASKS.map((t) => (
        <Pressable
          key={t.tag}
          accessibilityRole="button"
          onPress={() => router.push(t.href)}
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
        >
          <Badge text={t.tag} />
          <Text style={styles.title}>{t.title}</Text>
          <Text style={styles.about}>{t.about}</Text>
          <View style={styles.footer}>
            <Text style={styles.open}>Open</Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  card: {
    backgroundColor: color.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.sm,
    ...elevation.card,
  },
  cardPressed: {
    backgroundColor: color.accentSoft,
  },
  title: {
    ...typography.heading,
    color: color.textPrimary,
  },
  about: {
    ...typography.body,
    color: color.textSecondary,
  },
  footer: {
    alignItems: "flex-end",
  },
  open: {
    ...typography.label,
    color: color.accent,
  },
});
