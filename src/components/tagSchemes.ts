// Tag の scheme に使える値。型はこの配列から作る。
export const TAG_SCHEMES = ["brand", "neutral", "positive", "danger"] as const;
export type TagScheme = (typeof TAG_SCHEMES)[number];
