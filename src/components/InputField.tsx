import { StyleSheet, Text, TextInput, View } from "react-native";
import { color, font, radius, space } from "../tokens";

export type InputFieldProps = {
  label?: string;
  description?: string;
  errorMessage?: string;
  defaultValue?: string;
  placeholder?: string;
  isDisabled?: boolean;
  onChangeText?: (text: string) => void;
};

export function InputField({
  label,
  description,
  errorMessage,
  defaultValue,
  placeholder,
  isDisabled = false,
  onChangeText,
}: InputFieldProps) {
  const hasError = Boolean(errorMessage);
  return (
    <View style={styles.field}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      {description ? <Text style={styles.description}>{description}</Text> : null}
      <TextInput
        accessibilityLabel={label}
        editable={!isDisabled}
        defaultValue={defaultValue}
        placeholder={placeholder}
        placeholderTextColor={color.disabled}
        onChangeText={onChangeText}
        style={[
          styles.input,
          hasError && { borderColor: color.danger },
          isDisabled && { backgroundColor: color.neutral, color: color.disabled },
        ]}
      />
      {hasError ? <Text style={styles.error}>{errorMessage}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: space[200] },
  label: { fontSize: font.body, color: color.text },
  description: { fontSize: font.small, color: color.textSecondary },
  input: {
    borderWidth: 1,
    borderColor: color.border,
    borderRadius: radius[200],
    paddingHorizontal: space[400],
    paddingVertical: space[300],
    fontSize: font.body,
    color: color.text,
    backgroundColor: color.surface,
  },
  error: { fontSize: font.small, color: color.danger },
});
