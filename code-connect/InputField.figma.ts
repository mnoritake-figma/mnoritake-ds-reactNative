// url=https://www.figma.com/design/KvZojcUkOfHSSBIixVHjbg?node-id=6-327
// source=https://github.com/mnoritake-figma/mnoritake-ds-reactNative/blob/main/src/components/InputField.tsx
// component=InputField
import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;

const label = instance.getBoolean("Has Label", { true: instance.getString("Label"), false: undefined });
const description = instance.getBoolean("Has Description", { true: instance.getString("Description"), false: undefined });
const isDisabled = instance.getEnum("State", { Disabled: true, Default: false, Error: false });
const errorMessage = instance.getBoolean("Has Error", {
  true: instance.getEnum("State", { Disabled: undefined, Default: undefined, Error: instance.getString("Error") }),
  false: undefined,
});
const defaultValue = instance.getEnum("Value Type", { Default: instance.getString("Value"), Placeholder: undefined });
const placeholder = instance.getEnum("Value Type", { Default: undefined, Placeholder: instance.getString("Value") });

export default {
  id: "InputField",
  imports: ['import { InputField } from "mnoritake-ds-react-native";'],
  example: figma.code`<InputField
      ${rp("label", label)}
      ${rp("description", description)}
      ${rp("errorMessage", errorMessage)}
      ${rp("defaultValue", defaultValue)}
      ${rp("placeholder", placeholder)}
      ${rp("isDisabled", isDisabled)}
    />`,
  metadata: { nestable: true },
};
