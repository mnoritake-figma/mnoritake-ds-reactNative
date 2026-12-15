// 値の定義を別ファイルに分けても、ds-sync は型チェッカー経由で読める
export const TAG_SCHEMES = ["brand", "neutral", "positive", "danger", "warning"] as const;
export type TagScheme = (typeof TAG_SCHEMES)[number];
