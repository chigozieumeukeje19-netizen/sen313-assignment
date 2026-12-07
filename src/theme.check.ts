import { color, spacing, type ColorToken, type SpacingToken } from "@/theme";

// Proof that the token types catch mistakes. `npm run typecheck` passes only
// because every line marked @ts-expect-error really is a compile error.

const ok: ColorToken = "textSecondary";
const gap: SpacingToken = "lg";
const sixteen: 16 = spacing.lg;

// @ts-expect-error "textGrey" is not a semantic token
const wrongName: ColorToken = "textGrey";

// @ts-expect-error spacing.lg is the literal 16, not any number
const notTwenty: 20 = spacing.lg;

// @ts-expect-error the raw palette is private, components only see semantic names
const rawAccess = color.indigo600;

export const _typeChecks = [ok, gap, sixteen, wrongName, notTwenty, rawAccess];
