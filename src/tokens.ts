// Minimal token set for the React Native port. Values follow the SDS baseline used by the
// React repository (src/theme.css). Theme synchronisation with PULSE is out of scope here.
export const color = {
  brand: "#2C2C2C",
  onBrand: "#F5F5F5",
  neutral: "#E3E3E3",
  onNeutral: "#1E1E1E",
  text: "#1E1E1E",
  textSecondary: "#757575",
  border: "#D9D9D9",
  danger: "#C00F0C",
  dangerSoft: "#FDE9E9",
  positive: "#14AE5C",
  positiveSoft: "#EBFFEE",
  warning: "#BF6A02",
  warningSoft: "#FFF1C2",
  brandSoft: "#F5F5F5",
  disabled: "#B3B3B3",
  surface: "#FFFFFF",
} as const;

export const space = { 100: 4, 200: 8, 300: 12, 400: 16 } as const;
export const radius = { 200: 8, full: 9999 } as const;
export const font = { small: 14, body: 16 } as const;
