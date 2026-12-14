// url=https://www.figma.com/design/KvZojcUkOfHSSBIixVHjbg?node-id=6-508
// source=https://github.com/mnoritake-figma/mnoritake-ds-reactNative/blob/main/src/components/SwitchField.tsx
// component=SwitchField
import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;

const label = instance.getBoolean("Has Label", { true: instance.getString("Label"), false: undefined });
const description = instance.getBoolean("Has Description", { true: instance.getString("Description"), false: undefined });
const defaultSelected = instance.getEnum("Value Type", { Unchecked: false, Checked: true });
const isDisabled = instance.getEnum("State", { Disabled: true, Default: false });

export default {
  id: "SwitchField",
  imports: ['import { SwitchField } from "mnoritake-ds-react-native";'],
  example: figma.code`<SwitchField
      ${rp("label", label)}
      ${rp("description", description)}
      ${rp("defaultSelected", defaultSelected)}
      ${rp("isDisabled", isDisabled)}
    />`,
  metadata: { nestable: true },
};
