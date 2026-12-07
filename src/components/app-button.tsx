import { Pressable, StyleSheet, Text } from "react-native";

import { color, radius, spacing, typography } from "@/theme";

type Props = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
};

export default function AppButton({ label, onPress, variant = "primary" }: Props) {
  const primary = variant === "primary";
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        primary ? styles.primary : styles.secondary,
        pressed && (primary ? styles.primaryPressed : styles.secondaryPressed),
      ]}
    >
      <Text style={[styles.label, { color: primary ? color.onAccent : color.accent }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  primary: {
    backgroundColor: color.accent,
  },
  primaryPressed: {
    backgroundColor: color.accentPressed,
  },
  secondary: {
    backgroundColor: color.surface,
    borderWidth: 1,
    borderColor: color.border,
  },
  secondaryPressed: {
    backgroundColor: color.accentSoft,
  },
  label: {
    ...typography.label,
  },
});
