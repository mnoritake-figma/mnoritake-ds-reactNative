import type { ReactNode } from "react";
import { Pressable, StyleSheet } from "react-native";
import { color, radius, space } from "../tokens";
import type { ButtonSize, ButtonVariant } from "./Button";

export type IconButtonProps = {
  children: ReactNode;
  accessibilityLabel: string;
  variant?: Exclude<ButtonVariant, "subtle">;
  size?: ButtonSize;
  isDisabled?: boolean;
  onPress?: () => void;
};

const background: Record<ButtonVariant, string> = {
  primary: color.brand,
  neutral: color.neutral,
  subtle: "transparent",
};

export function IconButton({
  children,
  accessibilityLabel,
  variant = "primary",
  size = "medium",
  isDisabled = false,
  onPress,
}: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        size === "small" ? styles.small : styles.medium,
        { backgroundColor: isDisabled ? color.neutral : background[variant] },
        pressed && styles.pressed,
      ]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: "center", justifyContent: "center", borderRadius: radius[200] },
  medium: { padding: space[300] },
  small: { padding: space[200] },
  pressed: { opacity: 0.8 },
});
