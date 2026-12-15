import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { color, font, radius, space } from "../tokens";

import type { ButtonSize, ButtonVariant } from "./buttonTypes";

export type { ButtonSize, ButtonVariant };

export type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isDisabled?: boolean;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  onPress?: () => void;
};

const background: Record<ButtonVariant, string> = {
  primary: color.brand,
  neutral: color.neutral,
  subtle: "transparent",
};
const foreground: Record<ButtonVariant, string> = {
  primary: color.onBrand,
  neutral: color.onNeutral,
  subtle: color.text,
};

export function Button({
  children,
  variant = "primary",
  size = "medium",
  isDisabled = false,
  iconStart,
  iconEnd,
  onPress,
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        size === "small" ? styles.small : styles.medium,
        { backgroundColor: isDisabled ? color.neutral : background[variant] },
        variant === "subtle" && styles.subtle,
        pressed && styles.pressed,
      ]}
    >
      {iconStart ? <View>{iconStart}</View> : null}
      <Text style={[styles.label, { color: isDisabled ? color.disabled : foreground[variant] }]}>
        {children}
      </Text>
      {iconEnd ? <View>{iconEnd}</View> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: space[200],
    borderRadius: radius[200],
  },
  medium: { paddingHorizontal: space[300], paddingVertical: space[300] },
  small: { paddingHorizontal: space[200], paddingVertical: space[200] },
  subtle: { borderWidth: 1, borderColor: color.border },
  pressed: { opacity: 0.8 },
  label: { fontSize: font.body },
});
