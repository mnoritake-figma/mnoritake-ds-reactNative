import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { color, font, radius, space } from "../tokens";

export type TagScheme = "brand" | "neutral" | "positive" | "danger" | "warning";
export type TagVariant = "primary" | "secondary";

export type TagProps = {
  children: ReactNode;
  tone?: TagScheme;
  variant?: TagVariant;
  onRemove?: () => void;
};

const strong: Record<TagScheme, string> = {
  brand: color.brand,
  neutral: color.onNeutral,
  positive: color.positive,
  danger: color.danger,
  warning: color.warning,
};
const soft: Record<TagScheme, string> = {
  brand: color.brandSoft,
  neutral: color.neutral,
  positive: color.positiveSoft,
  danger: color.dangerSoft,
  warning: color.warningSoft,
};

export function Tag({ children, tone: scheme = "brand", variant = "primary", onRemove }: TagProps) {
  const filled = variant === "primary";
  const textColor = filled ? color.onBrand : strong[scheme];
  return (
    <View style={[styles.tag, { backgroundColor: filled ? strong[scheme] : soft[scheme] }]}>
      <Text style={[styles.label, { color: textColor }]}>{children}</Text>
      {onRemove ? (
        <Pressable accessibilityRole="button" accessibilityLabel="Remove" onPress={onRemove}>
          <Text style={[styles.label, { color: textColor }]}>×</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: space[100],
    paddingHorizontal: space[200],
    paddingVertical: space[100],
    borderRadius: radius.full,
  },
  label: { fontSize: font.small },
});
