import { useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import { color, font, space } from "../tokens";

export type SwitchFieldProps = {
  label?: string;
  description?: string;
  defaultSelected?: boolean;
  isDisabled?: boolean;
  onChange?: (value: boolean) => void;
};

export function SwitchField({
  label,
  description,
  defaultSelected = false,
  isDisabled = false,
  onChange,
}: SwitchFieldProps) {
  const [value, setValue] = useState(defaultSelected);
  return (
    <View style={styles.row}>
      <Switch
        accessibilityLabel={label}
        value={value}
        disabled={isDisabled}
        onValueChange={(next) => {
          setValue(next);
          onChange?.(next);
        }}
        trackColor={{ true: color.brand, false: color.neutral }}
      />
      <View style={styles.text}>
        {label ? <Text style={styles.label}>{label}</Text> : null}
        {description ? <Text style={styles.description}>{description}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "flex-start", gap: space[300] },
  text: { flex: 1, gap: space[100] },
  label: { fontSize: font.body, color: color.text },
  description: { fontSize: font.small, color: color.textSecondary },
});
