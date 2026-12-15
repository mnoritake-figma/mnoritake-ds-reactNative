# PULSE / mnoritake DS — React Native

[PULSE（Figma）](https://www.figma.com/design/KvZojcUkOfHSSBIixVHjbg) の React Native 版です。Code Connect と、Figma とのずれの検知（ds-sync）の検証用に、5 部品だけ実装しています。

| Figma | コード | テンプレート |
|---|---|---|
| Button（3:129） | `src/components/Button.tsx` | `code-connect/Button.figma.ts` |
| Icon Button（5:133） | `src/components/IconButton.tsx` | `code-connect/IconButton.figma.ts` |
| Input Field（6:327） | `src/components/InputField.tsx` | `code-connect/InputField.figma.ts` |
| Switch Field（6:508） | `src/components/SwitchField.tsx` | `code-connect/SwitchField.figma.ts` |
| Tag（7:654） | `src/components/Tag.tsx` | `code-connect/Tag.figma.ts` |

残りの部品は「未対応」として、Notion の同期状態の表に出ます。

```bash
npm ci
npm run typecheck
npm run codeconnect:validate                      # parse と、ds-sync の parse-check（横に mnoritake-ds-react を clone しておく）。トークン不要
FIGMA_ACCESS_TOKEN=... npm run codeconnect:publish
```

- テンプレートのラベルは `React Native`。
- 意図して出さない Figma のプロパティは `ds-sync.allow.json` に理由と一緒に書く（例：Tag の State。Hover は実行時の状態）。
- PR ではテンプレートが Figma のスナップショットと突き合わされ、main より不一致が増えると落ちます。仕組みは [mnoritake-ds-react の sync/](https://github.com/mnoritake-figma/mnoritake-ds-react/tree/main/sync) を参照。
- 色などのトークンは SDS の初期値を手で写したもの（`src/tokens.ts`）。PULSE のテーマとの同期は対象外です。
