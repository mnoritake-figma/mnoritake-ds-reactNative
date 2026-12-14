// url=https://www.figma.com/design/KvZojcUkOfHSSBIixVHjbg?node-id=7-654
// source=https://github.com/mnoritake-figma/mnoritake-ds-reactNative/blob/main/src/components/Tag.tsx
// component=Tag
import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;

const label = instance.getString("Label");
const scheme = instance.getEnum("Scheme", { Brand: "brand", Neutral: "neutral", Positive: "positive", Danger: "danger", Warning: "warning" });
const variant = instance.getEnum("Variant", { Primary: "primary", Secondary: "secondary" });
const onRemove = instance.getBoolean("Removable", { true: figma.helpers.react.function("() => {}"), false: undefined });

export default {
  id: "Tag",
  imports: ['import { Tag } from "mnoritake-ds-react-native";'],
  example: figma.code`<Tag
      ${rp("scheme", scheme)}
      ${rp("variant", variant)}
      ${rp("onRemove", onRemove)}
    >
      ${label}
    </Tag>`,
  metadata: { nestable: true },
};
