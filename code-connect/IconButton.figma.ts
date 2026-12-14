// url=https://www.figma.com/design/KvZojcUkOfHSSBIixVHjbg?node-id=5-133
// source=https://github.com/mnoritake-figma/mnoritake-ds-reactNative/blob/main/src/components/IconButton.tsx
// component=IconButton
import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;

function renderInstance(node: ReturnType<typeof figma.selectedInstance.getInstanceSwap>) {
  return node?.type === "INSTANCE" ? node.executeTemplate().example : undefined;
}

const icon = renderInstance(instance.getInstanceSwap("Icon"));
const variant = instance.getEnum("Variant", { Primary: "primary", Neutral: "neutral", Subtle: "subtle" });
const size = instance.getEnum("Size", { Medium: "medium", Small: "small" });
const isDisabled = instance.getEnum("State", { Default: false, Hover: false, Disabled: true });

export default {
  id: "IconButton",
  imports: ['import { IconButton } from "mnoritake-ds-react-native";'],
  example: figma.code`<IconButton
      accessibilityLabel="Describe the action"
      onPress={() => {}}
      ${rp("variant", variant)}
      ${rp("size", size)}
      ${rp("isDisabled", isDisabled)}
    >
      ${icon}
    </IconButton>`,
  metadata: { nestable: true },
};
