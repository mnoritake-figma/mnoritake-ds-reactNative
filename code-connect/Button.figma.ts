// url=https://www.figma.com/design/KvZojcUkOfHSSBIixVHjbg?node-id=3-129
// source=https://github.com/mnoritake-figma/mnoritake-ds-reactNative/blob/main/src/components/Button.tsx
// component=Button
import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;

function renderInstance(node: ReturnType<typeof figma.selectedInstance.getInstanceSwap>) {
  return node?.type === "INSTANCE" ? node.executeTemplate().example : undefined;
}

const label = instance.getString("Label");
const variant = instance.getEnum("Variant", { Primary: "primary", Neutral: "neutral", Subtle: "subtle" });
const size = instance.getEnum("Size", { Medium: "medium", Small: "small" });
// Hover is a runtime pressed state in React Native, so only Disabled reaches the props.
const isDisabled = instance.getEnum("State", { Default: false, Hover: false, Disabled: true });
const iconStart = instance.getBoolean("Has Icon Start", { true: renderInstance(instance.getInstanceSwap("Icon Start")) });
const iconEnd = instance.getBoolean("Has Icon End", { true: renderInstance(instance.getInstanceSwap("Icon End")) });

export default {
  id: "Button",
  imports: ['import { Button } from "mnoritake-ds-react-native";'],
  example: figma.code`<Button
      onPress={() => {}}
      ${rp("variant", variant)}
      ${rp("size", size)}
      ${rp("isDisabled", isDisabled)}
      ${rp("iconStart", iconStart)}
      ${rp("iconEnd", iconEnd)}
    >
      ${label}
    </Button>`,
  metadata: { nestable: true },
};
